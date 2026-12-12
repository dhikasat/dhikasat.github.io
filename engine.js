/* Small static glTF/WebGL renderer for Pulau Karya. Coordinates are Y-up, in metres. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const timeKey='dhikasat-pulau-karya-light';
  let nightMode=false;
  try{nightMode=globalThis.localStorage?.getItem(timeKey)==='night'}catch{}
  const timeButton=globalThis.document?.getElementById('time-toggle');
  function showTime(){
    if(!timeButton)return;
    document.documentElement.dataset.time=nightMode?'night':'day';
    timeButton.setAttribute('aria-pressed',String(nightMode));
    const label=timeButton.querySelector('[data-time-label]');
    const copy=nightMode?'Malam':'Siang';
    if(window.IslandI18n)window.IslandI18n.setText(label,copy);
    else label.textContent=copy;
  }
  if(timeButton){
    showTime();
    timeButton.addEventListener('click',()=>{
      nightMode=!nightMode;showTime();
      try{localStorage.setItem(timeKey,nightMode?'night':'day')}catch{}
    });
  }
  // Both the specular highlights on water and the shadows use this moon direction.
  const moonDirection=[.23,.39,-.89];
  const moonGLSL='normalize(vec3('+moonDirection.join(',')+'))';
  const V = {
    sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
    dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
    cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
    unit:a=>{const k=Math.hypot(...a)||1;return a.map(v=>v/k)}
  };
  const identity=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  function multiply(a,b){
    const m=new Float32Array(16);
    for(let col=0;col<4;col++)for(let row=0;row<4;row++){
      for(let k=0;k<4;k++)m[col*4+row]+=a[k*4+row]*b[col*4+k];
    }
    return m;
  }
  function transform(m,x,y,z,w){
    return [m[0]*x+m[4]*y+m[8]*z+m[12]*w, m[1]*x+m[5]*y+m[9]*z+m[13]*w,
      m[2]*x+m[6]*y+m[10]*z+m[14]*w,m[3]*x+m[7]*y+m[11]*z+m[15]*w];
  }
  function trs(t=[0,0,0],q=[0,0,0,1],s=[1,1,1]){
    const [x,y,z,w]=q, [a,b,c]=s;
    return new Float32Array([
      a*(1-2*y*y-2*z*z),a*(2*x*y+2*z*w),a*(2*x*z-2*y*w),0,
      b*(2*x*y-2*z*w),b*(1-2*x*x-2*z*z),b*(2*y*z+2*x*w),0,
      c*(2*x*z+2*y*w),c*(2*y*z-2*x*w),c*(1-2*x*x-2*y*y),0,
      ...t,1
    ]);
  }
  function rotation(axis,radians){
    const s=Math.sin(radians/2);return [axis[0]*s,axis[1]*s,axis[2]*s,Math.cos(radians/2)];
  }
  function lookAt(eye,target){
    const z=V.unit(V.sub(eye,target)),x=V.unit(V.cross([0,1,0],z)),y=V.cross(z,x);
    return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,eye),-V.dot(y,eye),-V.dot(z,eye),1]);
  }
  function perspective(tan,aspect,near,far){
    const f=1/tan,nf=1/(near-far);
    return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0]);
  }
  function ortho(w,h,n,f){return new Float32Array([2/w,0,0,0,0,2/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1])}
  function normalMatrix(m){
    const a=[m[0],m[1],m[2]],b=[m[4],m[5],m[6]],c=[m[8],m[9],m[10]];
    const u=V.cross(b,c),v=V.cross(c,a),w=V.cross(a,b),d=V.dot(a,u)||1;
    return new Float32Array([...u,...v,...w].map(x=>x/d));
  }
  function parseGLB(input,artworks,groups,separate){
    const bytes=input instanceof ArrayBuffer?new Uint8Array(input):new Uint8Array(input.buffer,input.byteOffset,input.byteLength);
    const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    if(data.getUint32(0,true)!==0x46546c67||data.getUint32(4,true)!==2)throw Error('Model GLB 2.0 tidak valid.');
    let json,bin;
    for(let offset=12;offset+8<=bytes.length;){
      const len=data.getUint32(offset,true),type=data.getUint32(offset+4,true),part=bytes.subarray(offset+8,offset+8+len);
      if(type===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(part).replace(/\0+$/,''));
      if(type===0x004E4942)bin=new DataView(part.buffer,part.byteOffset,part.byteLength);
      offset+=len+8;
    }
    if(!json||!bin)throw Error('Model pulau tidak lengkap.');
    const accessors=new Map(),sizes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},components={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
    function accessor(id){
      if(accessors.has(id))return accessors.get(id);
      const a=json.accessors[id],view=json.bufferViews[a.bufferView],n=components[a.type],type=a.componentType,component=sizes[type];
      if(!view||!n||!component||a.sparse)throw Error('Format atribut model belum didukung.');
      const start=(view.byteOffset||0)+(a.byteOffset||0),stride=view.byteStride||n*component;
      function read(i,k){
        const pos=start+i*stride+k*component;
        switch(type){
          case 5120:{const v=bin.getInt8(pos);return a.normalized?Math.max(-1,v/127):v}
          case 5121:{const v=bin.getUint8(pos);return a.normalized?v/255:v}
          case 5122:{const v=bin.getInt16(pos,true);return a.normalized?Math.max(-1,v/32767):v}
          case 5123:{const v=bin.getUint16(pos,true);return a.normalized?v/65535:v}
          case 5125:return bin.getUint32(pos,true);
          default:return bin.getFloat32(pos,true);
        }
      }
      const obj={count:a.count,read};accessors.set(id,obj);return obj;
    }
    const blocks=[];let floats=0;
    function traverse(nodeId,parent){
      const node=json.nodes[nodeId],m=multiply(parent,node.matrix||trs(node.translation,node.rotation,node.scale));
      if(node.mesh!==undefined){
        const normals=normalMatrix(m);
        for(const primitive of json.meshes[node.mesh].primitives){
          if((primitive.mode??4)!==4)continue;
          const at=primitive.attributes,position=accessor(at.POSITION),norm=at.NORMAL!==undefined?accessor(at.NORMAL):null;
          const col=at.COLOR_0!==undefined?accessor(at.COLOR_0):null,idx=primitive.indices!==undefined?accessor(primitive.indices):null;
          const count=idx?idx.count:position.count,vertices=new Float32Array(count*9);
          const material=json.materials?.[primitive.material]?.pbrMetallicRoughness;
          const factor=material?.baseColorFactor||[1,1,1,1];
          const texture=material?.baseColorTexture,source=json.images?.[json.textures?.[texture?.index]?.source];
          const uvIndex=at['TEXCOORD_'+(texture?.texCoord||0)];
          const uv=source?.bufferView!==undefined&&uvIndex!==undefined?accessor(uvIndex):null;
          const artVertices=uv?new Float32Array(count*5):null;
          for(let i=0;i<count;i++){
            const vertex=idx?idx.read(i,0):i,j=i*9,x=position.read(vertex,0),y=position.read(vertex,1),z=position.read(vertex,2);
            const p=transform(m,x,y,z,1);
            vertices[j]=p[0];vertices[j+1]=p[1];vertices[j+2]=p[2];
            if(uv)artVertices.set([p[0],p[1],p[2],uv.read(vertex,0),uv.read(vertex,1)],i*5);
            if(norm){
              const nx=norm.read(vertex,0),ny=norm.read(vertex,1),nz=norm.read(vertex,2);
              const n=V.unit([normals[0]*nx+normals[3]*ny+normals[6]*nz,normals[1]*nx+normals[4]*ny+normals[7]*nz,normals[2]*nx+normals[5]*ny+normals[8]*nz]);
              vertices.set(n,j+3);
            }
            for(let k=0;k<3;k++)vertices[j+6+k]=factor[k]*(col?col.read(vertex,k):1);
          }
          if(artVertices){
            const view=json.bufferViews[source.bufferView];
            const bytes=new Uint8Array(bin.buffer,bin.byteOffset+(view.byteOffset||0),view.byteLength);
            artworks.push({vertices:artVertices,blob:new Blob([bytes],{type:source.mimeType}),tint:factor.slice(0,3)});
          }
          if(!norm){
            for(let v=0;v+26<vertices.length;v+=27){
              const a=vertices.slice(v,v+3),b=vertices.slice(v+9,v+12),c=vertices.slice(v+18,v+21);
              const n=V.unit(V.cross(V.sub(b,a),V.sub(c,a)));for(const delta of [3,12,21])vertices.set(n,v+delta);
            }
          }
          if(groups){
            const name=node.name||json.meshes[node.mesh].name||'Body';
            (groups[name] ||= []).push(vertices);
          }
          if(!separate?.(node.name,json.materials?.[primitive.material]?.name,vertices)){
            floats+=vertices.length;blocks.push(vertices);
          }
        }
      }
      for(const child of node.children||[])traverse(child,m);
    }
    for(const node of json.scenes[json.scene||0].nodes)traverse(node,identity());
    const result=new Float32Array(floats);let offset=0;for(const block of blocks){result.set(block,offset);offset+=block.length}
    if(!result.length)throw Error('Model pulau tidak berisi segitiga.');return result;
  }
  const linear=hex=>[1,3,5].map(i=>{const c=parseInt(hex.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4});
  const WHITE=[1,1,1];
  function mesh(build){
    const out=[];
    function tri(a,b,c,color=WHITE){
      const n=V.unit(V.cross(V.sub(b,a),V.sub(c,a)));
      for(const p of [a,b,c])out.push(...p,...n,...color);
    }
    function quad(a,b,c,d,color=WHITE){tri(a,b,c,color);tri(a,c,d,color)}
    build(tri,quad);return new Float32Array(out);
  }
  // Compute the shallow-water shelf once on a low-resolution grid. The fragment
  // shader receives interpolated metres from the same coast the player walks.
  function seaMesh(){
    const coast=globalThis.ISLAND_MAP?.coast||[];
    const axis=(min,max)=>{
      const values=[-1300];
      for(let i=min;i<=max;i+=3)values.push(i);
      return [...values,1300];
    };
    const xs=axis(-111,111),zs=axis(-90,90);
    const row=zs.map(z=>xs.map(x=>{
      let best=80*80;
      for(let i=0;i<coast.length;i++){
        const [ax,az]=coast[i],[bx,bz]=coast[(i+1)%coast.length];
        const dx=bx-ax,dz=bz-az;
        const fraction=Math.min(1,Math.max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));
        const ex=x-ax-fraction*dx,ez=z-az-fraction*dz;
        best=Math.min(best,ex*ex+ez*ez);
      }
      return [x,-1.85,z,Math.sqrt(best)-2.25,0,0,1,1,1];
    }));
    const out=new Float32Array((xs.length-1)*(zs.length-1)*54);let k=0;
    for(let iz=0;iz<zs.length-1;iz++)for(let ix=0;ix<xs.length-1;ix++){
      const a=row[iz][ix],b=row[iz+1][ix],c=row[iz+1][ix+1],d=row[iz][ix+1];
      for(const v of [a,b,c,a,c,d]){out.set(v,k);k+=9}
    }
    return out;
  }
  function box(){
    return mesh((tri,quad)=>{
      const v=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
      [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]].forEach(ids=>quad(...ids.map(i=>v[i])));
    });
  }
  function lathe(rings,segments){
    return mesh((tri,quad)=>{
      function point(r,y,i){const a=i*TAU/segments;return [r*Math.cos(a),y,r*Math.sin(a)]}
      for(let j=0;j<rings.length-1;j++)for(let i=0;i<segments;i++){
        const [r,y]=rings[j],[s,h]=rings[j+1],a=point(r,y,i),b=point(r,y,i+1),c=point(s,h,i+1),d=point(s,h,i);
        if(r>.0001&&s>.0001)quad(b,a,d,c);else if(r>.0001)tri(b,a,d);else tri(b,d,c);
      }
    });
  }
  function annulus(){
    return mesh((tri,quad)=>{
      for(let i=0;i<32;i++){
        const a=i*TAU/32,b=(i+1)*TAU/32;
        const pt=(r,t)=>[r*Math.cos(t),0,r*Math.sin(t)];quad(pt(.85,a),pt(.85,b),pt(1,b),pt(1,a));
      }
    });
  }
  const MAIN_V=`
    attribute vec3 aPos,aNorm,aColor;uniform mat4 uVP,uModel,uLight;
    uniform mat3 uNormal;uniform vec3 uTint;
    varying vec3 vPos,vNorm,vColor,vShadow;
    void main(){vec4 p=uModel*vec4(aPos,1.);vPos=p.xyz;vNorm=normalize(uNormal*aNorm);
      vColor=aColor*uTint;vShadow=(uLight*p).xyz*.5+.5;gl_Position=uVP*p;}`;
  const MAIN_F=`
    precision highp float;varying vec3 vPos,vNorm,vColor,vShadow;
    uniform sampler2D uShadow;uniform vec3 uEye,uBoots,uPaws;
    float contact(vec3 base,vec2 spread){
      vec2 p=(vPos.xz-base.xz)/spread;
      return (1.-smoothstep(.02,1.,dot(p,p)))*(1.-smoothstep(.08,.30,abs(vPos.y-base.y)));
    }
    uniform float uHaveShadow,uEmissive,uIndoor,uNight,uFixture;
    uniform float uGroundDetail;
    float soilNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      vec4 h=fract(sin(dot(i,vec2(127.1,311.7))+vec4(0.,127.1,311.7,438.8))*4375.51);
      return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
    }
    float lamp(vec3 pos,vec3 n,float radius){
      vec3 delta=pos-vPos;
      float d2=dot(delta,delta);
      float reach=max(1.-d2/(radius*radius),0.);
      return reach*reach*(.28+.72*max(dot(n,delta*inversesqrt(max(d2,.015))),0.))/(1.+.32*d2);
    }
    float visibleAt(vec2 uv,float depth){vec4 pack=texture2D(uShadow,uv);return step(depth,dot(pack,vec4(1.,1./255.,1./65025.,1./16581375.)));}
    void main(){
      vec3 n=normalize(vNorm),sun=normalize(vec3(-.54,.89,.38));
      vec3 moon=${moonGLSL};
      float incidence=max(0.,dot(n,uNight<.5?sun:moon)),visibility=1.;
      if(uHaveShadow>.5 && all(greaterThan(vShadow,vec3(0.))) && all(lessThan(vShadow,vec3(1.)))){
        float depth=vShadow.z-max(.00165,.0028*(1.-incidence));
        vec2 px=vec2(1./1024.);
        visibility=.25*(visibleAt(vShadow.xy+px*vec2(-.8,-.8),depth)+visibleAt(vShadow.xy+px*vec2(.8,-.8),depth)+visibleAt(vShadow.xy+px*vec2(-.8,.8),depth)+visibleAt(vShadow.xy+px*vec2(.8,.8),depth));
      }
      vec3 ambient=mix(vec3(.40,.44,.49),vec3(.68,.74,.77),n.y*.5+.5);
      float shadowStrength=abs(2.*uNight-1.);
      visibility=mix(1.,visibility,shadowStrength);
      vec3 daylight=ambient+vec3(.48,.43,.34)*max(dot(n,sun),0.)*visibility+vec3(.045)*max(0.,-n.z);
      vec3 skylight=mix(vec3(.025,.037,.062),vec3(.073,.108,.164),n.y*.5+.5);
      vec3 moonlight=skylight+vec3(.15,.19,.25)*max(dot(n,moon),0.)*visibility;
      vec3 lit=vColor*mix(daylight,moonlight,uNight);
      if(uGroundDetail>.5 && vPos.y<.12 && n.y>.85){
        float d=distance(vPos,uEye);
        float hummock=(soilNoise(vPos.xz*2.2)-.5)*.11;
        float grains=(soilNoise(vPos.xz*58.)-.5)*.16*(1.-smoothstep(2.,8.,d));
        lit*=1.+(hummock+grains)*(1.-smoothstep(10.,30.,d));
      }
      vec3 galleryLight=vec3(.79,.76,.70)+vec3(.25,.22,.18)*max(dot(n,normalize(vec3(-.42,.68,.6))),0.);
      if(uIndoor>.5){
        vec3 roomLight=galleryLight;
        if(uNight>0.){
          float pendants=lamp(vec3(-4.,4.27,-2.72),n,6.5)+lamp(vec3(0.,4.27,-2.72),n,6.5)+lamp(vec3(4.,4.27,-2.72),n,6.5);
          roomLight=mix(galleryLight,vec3(.24,.20,.166)+vec3(3.0,2.05,1.14)*pendants,uNight);
        }
        lit=vColor*roomLight;
      }else if(uNight>0. && abs(vPos.x)<19. && abs(vPos.z)<15.){
        float porches=lamp(vec3(-13.95,1.65,3.22),n,5.4)+lamp(vec3(1.98,1.68,-7.52),n,5.4)+lamp(vec3(14.04,1.76,3.57),n,5.4);
        lit+=vColor*vec3(2.65,1.50,.61)*porches*uNight;
      }
      float footShade=max(contact(uBoots,vec2(.56,.44)),contact(uPaws,vec2(.17,.24)));
      lit*=1.-.32*footShade*smoothstep(.42,.92,n.y);
      lit=mix(lit,vColor*1.05,uEmissive);
      if(uFixture>0.)lit=mix(lit,vec3(1.,.66,.287)*(.36+.64*uFixture),uNight*.94);
      vec3 srgb=pow(max(lit,vec3(0.)),vec3(.45455));
      float fog=smoothstep(82.,220.,distance(vPos,uEye))*.095;
      gl_FragColor=vec4(mix(srgb,mix(vec3(.67,.85,.84),vec3(.14,.19,.28),uNight),fog),1.);
    }`;
  const SHADOW_V='attribute vec3 aPos;uniform mat4 uVP;void main(){gl_Position=uVP*vec4(aPos,1.);}';
  const ART_V='attribute vec3 aPos;attribute vec2 aUV;varying vec2 vUV;uniform mat4 uVP;void main(){vUV=aUV;gl_Position=uVP*vec4(aPos,1.);gl_Position.z-=.000003*gl_Position.w;}';
  const ART_F='precision mediump float;varying vec2 vUV;uniform sampler2D uImage;uniform vec3 uTint;void main(){gl_FragColor=vec4(texture2D(uImage,vUV).rgb*pow(uTint,vec3(.45455)),1.);}';
  const SHADOW_F='precision highp float;void main(){vec4 p=fract(gl_FragCoord.z*vec4(1.,255.,65025.,16581375.));p-=p.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=p;}';
  const SKY_V=`
    attribute vec3 aPos;uniform vec3 uForward,uRight,uUp;varying vec3 vRay;
    void main(){vRay=uForward+uRight*aPos.x+uUp*aPos.y;gl_Position=vec4(aPos.xy,1.,1.);}`;
  const SKY_F=`
    precision highp float;varying vec3 vRay;uniform float uTime,uNight,uPixelAngle;
    float hash(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);return fract((h.x+h.y)*h.z);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 ray=normalize(vRay),sun=normalize(vec3(-.54,.89,.38));
      float h=max(ray.y,0.),light=max(dot(sun,ray),0.);
      vec3 horizon=vec3(.84,.87,.84);
      vec3 sky=mix(horizon,vec3(.35,.63,.78),sqrt(h));
      vec2 p=ray.xz*2.7/(.27+h)+vec2(uTime*.002,0.);
      float vapor=noise(p)*.59+noise(p*2.04)*.29+noise(p*4.13)*.12;
      float cloud=smoothstep(.49,.73,vapor)*smoothstep(.015,.27,h);
      sky=mix(sky,mix(vec3(.85,.875,.85),vec3(.98,.96,.88),smoothstep(.54,.71,vapor)),cloud*.88);
      sky+=vec3(.13,.10,.055)*pow(light,16.)+vec3(.34,.29,.17)*smoothstep(.9994,.99994,light)*(1.-cloud);
      if(uNight>0.){
        vec3 moon=${moonGLSL};
        vec3 night=mix(vec3(.182,.234,.313),vec3(.037,.064,.127),sqrt(h));
        // Longitude wraps at 320 cells, keeping the star pattern fixed while looking around.
        vec2 chart=vec2((atan(ray.z,ray.x)/6.2831853+.5)*320.,(asin(clamp(ray.y,-1.,1.))/3.14159265+.5)*160.);
        vec2 cell=floor(chart),offset=fract(chart)-.5;
        float seed=hash(cell);
        vec2 jitter=vec2(hash(cell+31.),hash(cell+57.))-.5;
        float width=clamp(uPixelAngle*51.,.036,.24);
        float star=(1.-smoothstep(.014,.05+width,length(offset-jitter*.66)))*step(.938,seed)*smoothstep(.06,.38,h);
        night+=vec3(.67,.74,.80)*star*(.48+.45*hash(cell+73.));
        float sep=length(ray-moon),halo=exp(-sep*14.);
        night+=vec3(.12,.15,.19)*halo;
        night=mix(night,vec3(.24,.29,.37)+halo*.14,cloud*.43);
        float disc=1.-smoothstep(.010-uPixelAngle*.4,.010+uPixelAngle*.7,sep);
        night=mix(night,vec3(.94,.93,.84),disc*(1.-cloud*.69));
        sky=mix(sky,night,uNight);
      }
      gl_FragColor=vec4(sky,1.);
    }`;
  const WATER_V='attribute vec3 aPos,aNorm;uniform mat4 uVP;varying vec3 vPos;varying float vShore;void main(){vShore=aNorm.x;vPos=aPos;gl_Position=uVP*vec4(aPos,1.);}';
  const WATER_F=`
    precision highp float; varying vec3 vPos; uniform float uTime,uNight;uniform vec3 uEye;
    varying float vShore;
    void main(){
      vec2 p=vPos.xz;
      float shore=vShore;
      float depth=shore+1.1*sin(dot(p,vec2(.13,.09)))+.65*sin(dot(p,vec2(-.07,.29)));
      vec3 water=mix(vec3(.53,.79,.70),vec3(.28,.67,.66),smoothstep(-1.,8.,depth));
      water=mix(water,vec3(.23,.54,.62),smoothstep(5.,26.,depth));

      float t=uTime*.65;
      float swell=dot(p,vec2(.24,.51))-.72*t;
      float crossWind=dot(p,vec2(-.76,.42))-.93*t+.75*sin(swell);
      float ripples=dot(p,vec2(.43,1.92))-1.5*t+.88*sin(crossWind);
      vec2 slope=vec2(.045,.092)*cos(swell)+vec2(-.065,.036)*cos(crossWind)+vec2(.014,.065)*cos(ripples);
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      vec3 view=normalize(uEye-vPos),sun=normalize(vec3(-.54,.89,.38));
      float sky=pow(1.-max(dot(view,normal),0.),3.);
      float sparkle=pow(max(dot(normal,normalize(view+sun)),0.),56.);
      water+=vec3(.072,.081,.078)*(normal.y+dot(normal,sun)-1.82);
      water=mix(water,vec3(.69,.83,.84),.08+.40*sky);
      water+=vec3(.24,.21,.15)*sparkle;
      float fog=smoothstep(88.,255.,distance(vPos,uEye))*.34;
      vec3 daylight=mix(water,vec3(.67,.82,.83),fog);
      if(uNight>0.){
        vec3 moon=${moonGLSL};
        vec3 night=mix(vec3(.12,.25,.27),vec3(.057,.13,.194),smoothstep(0.,23.,depth));
        float glitter=pow(max(dot(normal,normalize(view+moon)),0.),115.);
        night=mix(night,vec3(.19,.24,.31),sky*.62)+vec3(.48,.50,.49)*glitter;
        daylight=mix(daylight,mix(night,vec3(.161,.215,.293),fog),uNight);
      }
      gl_FragColor=vec4(daylight,1.);
    }`;
  const LAKE_V=`
    attribute vec3 aPos,aColor;uniform mat4 uVP,uLight;
    varying vec3 vPos,vColor,vShadow;
    void main(){
      vPos=aPos;vColor=aColor;vec4 p=vec4(aPos,1.);
      vShadow=(uLight*p).xyz*.5+.5;gl_Position=uVP*p;
    }`;
  const LAKE_F=`
    precision highp float;varying vec3 vPos,vColor,vShadow;
    uniform vec3 uEye;uniform float uTime,uHaveShadow,uNight;uniform sampler2D uShadow;
    float lakeVisibility(vec2 uv,float reference){
      return step(reference,dot(texture2D(uShadow,uv),vec4(1.,1./255.,1./65025.,1./16581375.)));
    }
    void main(){
      vec2 p=vPos.xz;
      float a=dot(p,vec2(4.2,6.8))-.86*uTime;
      float b=dot(p,vec2(-8.1,4.9))+.62*uTime+.54*sin(a*.47);
      float c=dot(p,vec2(14.1,10.6))-1.18*uTime+.57*sin(b*.65);
      vec2 slope=vec2(.026,.052)*cos(a)+vec2(-.029,.022)*cos(b)+vec2(.021,.013)*cos(c);
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y)),view=normalize(uEye-vPos);
      vec3 reflected=reflect(-view,normal);
      float fresnel=.025+.975*pow(1.-max(dot(normal,view),0.),5.);
      vec3 sky=mix(vec3(.80,.85,.81),vec3(.34,.62,.76),smoothstep(.01,.86,reflected.y));
      vec3 pigment=pow(vColor,vec3(.45455));
      vec3 body=pigment*vec3(.79,.89,.89);
      float sheen=dot(slope,vec2(.7,.8))*(1.-smoothstep(18.,48.,distance(vPos,uEye)));
      vec3 color=mix(body,sky,.12+.79*fresnel)+sheen*vec3(.34,.42,.40);
      if(uNight>0.){
        vec3 darkSky=mix(vec3(.18,.23,.31),vec3(.057,.093,.157),smoothstep(.01,.9,reflected.y));
        vec3 night=mix(pigment*vec3(.17,.25,.30),darkSky,.20+.76*fresnel);
        float moonGlint=pow(max(dot(normal,normalize(view+${moonGLSL})),0.),160.);
        color=mix(color,night+sheen*.2+vec3(.47,.50,.5)*moonGlint,uNight);
      }
      if(uHaveShadow>.5){
        vec2 pixel=vShadow.xy*1024.-.5,uv=(floor(pixel)+.5)/1024.,f=fract(pixel);
        float ref=vShadow.z-.0022;
        vec2 texel=vec2(1./1024.,0.);
        float nearRow=mix(lakeVisibility(uv,ref),lakeVisibility(uv+texel.xy,ref),f.x);
        float farRow=mix(lakeVisibility(uv+texel.yx,ref),lakeVisibility(uv+texel.xx,ref),f.x);
        color*=mix(.86,1.,mix(nearRow,farRow,f.y));
      }
      gl_FragColor=vec4(color,1.);
    }`;
  function compile(gl,vShader,fShader,names,programs){
    const program=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,vShader],[gl.FRAGMENT_SHADER,fShader]]){
      const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh)||'Shader kompilasi gagal.');
      gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    gl.bindAttribLocation(program,0,'aPos');gl.bindAttribLocation(program,1,vShader===ART_V?'aUV':'aNorm');gl.bindAttribLocation(program,2,'aColor');
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Program WebGL gagal.');
    programs.push(program);
    return {program,...Object.fromEntries(names.split(' ').map(n=>[n,gl.getUniformLocation(program,n)]))};
  }
  const stops={app:[-13,4.6],web:[1,-6.4],data:[13,4.6]};
  const backdrops={app:[.85,.79,.67],web:[.75,.81,.79],data:[.76,.81,.82]};
  const palette={
    app:'#ffbd4f',web:'#cf95ff',data:'#5ae4cf',skin:'#bd7951',skinLight:'#d99264',hair:'#3d302e',
    pants:'#304454',boot:'#413a3b',jacket:'#f48d43',jacketLight:'#ffd180',hat:'#f3b15d',
    band:'#92553c',bag:'#3e7270',pocket:'#66a396',collar:'#f6e3b9',eye:'#272524',shadow:'#6c7c65'
  };
  const sortedColors=Object.fromEntries(Object.entries(palette).map(([key,hex])=>[key,linear(hex)]));
  function createContext(canvas){
    return canvas.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance',depth:true});
  }
  function mount(canvas,{asset,extras={},gl=createContext(canvas),onPick=()=>{},onOrbit=()=>{},onError=()=>{}}={}){
    if(!gl){const msg='WebGL tidak tersedia di browser ini.';onError(msg);throw Error(msg)}
    const artworks={world:[]};
    const mechanismNames={gate:'Mekanisme/Pintu subak',flow:'Mekanisme/Aliran subak',boat:'Mekanisme/Jukung danau'};
    const fixtures={};
    // Keep the actual Blender glass and lampshades. Mullions, door frames and the brass shades stay opaque.
    function takeFixture(id,name,material,block,destination=fixtures){
      const pigment=material?.match(/Pigmen · ([a-f0-9]{6})/i)?.[1];
      let type;
      if(name==='Street furniture/Glass lamp shades'&&pigment==='f3d89a')type='lamp';
      if(name==='Aktivitas/Suar · menara dan lensa'&&['f1c768','ffe9a3'].includes(pigment))type='lamp';
      if(name==='Furnishings/Pendant lamps'&&pigment==='fff1d2')type='lamp';
      if((name.startsWith('Aplikasi/')||name.startsWith('Website/'))&&pigment==='77a6a3')type='window';
      if(name.startsWith('Data/')&&pigment==='5a8082')type='window';
      if(!type)return false;
      (destination[id+':'+type] ||= []).push(block);
      return true;
    }
    const buildings={},lakeParts=[],mechanisms=new Set(Object.values(mechanismNames));
    const lakePigments=new Set(['Pigmen · 8eb4a1','Pigmen · 709e94']);
    const worldVertices=parseGLB(asset,artworks.world,buildings,(name,material,block)=>{
      if(name==='Pulau/Danau · tepi kaldera'&&lakePigments.has(material?.replace(/\.\d+$/,''))){
        lakeParts.push(block);return true;
      }
      return mechanisms.has(name)||takeFixture('world',name,material,block);
    }),basis=identity();
    // The central sandy paths sit several centimetres above the meadow.
    // Sample their actual top faces so small paws and toys land on the visible surface.
    const paths=new Map(),pathKey=(x,z)=>Math.floor(x/2)+128*Math.floor(z/2);
    for(const v of buildings['Landscape/Sand walking trails']||[])for(let i=0;i<v.length;i+=27){
      if(v[i+4]<.85)continue;
      const ax=v[i],az=v[i+2],bx=v[i+9],bz=v[i+11],cx=v[i+18],cz=v[i+20];
      const dx=bx-ax,dz=bz-az,ex=cx-ax,ez=cz-az,det=dx*ez-dz*ex;
      if(Math.abs(det)<1e-8)continue;
      const face={ax,az,dx,dz,ex,ez,det,y:v[i+1]};
      for(let z=Math.floor(Math.min(az,bz,cz)/2);z<=Math.floor(Math.max(az,bz,cz)/2);z++)
        for(let x=Math.floor(Math.min(ax,bx,cx)/2);x<=Math.floor(Math.max(ax,bx,cx)/2);x++){
          const key=x+128*z;if(!paths.has(key))paths.set(key,[]);paths.get(key).push(face);
        }
    }
    function footing(x,z){
      let y=window.IslandPlay?.groundHeight(x,z)||0;
      const local=paths.get(pathKey(x,z));
      if(local)for(const f of local){
        const px=x-f.ax,pz=z-f.az,u=(px*f.ez-pz*f.ex)/f.det,v=(f.dx*pz-f.dz*px)/f.det;
        if(u>=0&&v>=0&&u+v<=1)y=Math.max(y,f.y);
      }
      return y;
    }
    const selections={island:[],app:[],web:[],data:[]};
    for(const [prefix,id] of [['Aplikasi/','app'],['Website/','web'],['Data/','data']]){
      for(const [name,blocks] of Object.entries(buildings)){
        if(name.startsWith(prefix))selections.island.push({kind:'door',id,blocks});
      }
    }
    for(const [name,blocks] of Object.entries(buildings)){
      const activity=/^Aktivitas\/(Suar|Pancing|Seduh|Rute|Bintang|Koneksi)/i.exec(name);
      if(activity)selections.island.push({kind:'activity',id:activity[1].toLowerCase(),blocks});
      if(name==='Galeri/Meja spesimen dan baki')selections.island.push({kind:'sample',blocks});
      const landmark={
        'Subak/Saluran tanah dan pasangan batu':'subak',
        'Mekanisme/Pintu subak':'subak',
        'Mekanisme/Jukung danau':'danau',
        'Punggungan/Patok ukur dan penunjuk azimut':'punggung'
      }[name];
      if(landmark)selections.island.push({kind:'landmark',id:landmark,blocks});
    }
    const vertices={
      world:worldVertices,box:box(),ring:annulus(),
      round:lathe([[0,-.5],[.30,-.46],[.46,-.29],[.50,0],[.47,.28],[.33,.44],[0,.50]],12),
      barrel:lathe([[0,-.5],[.45,-.5],[.5,-.41],[.5,.38],[.43,.5],[0,.5]],12),
      gem:lathe([[0,-.55],[.42,-.04],[.37,.24],[0,.52]],6),
      sea:seaMesh(),sky:mesh(tri=>tri([-1,-1,0],[3,-1,0],[-1,3,0]))
    };
    function combine(parts){
      const result=new Float32Array(parts.reduce((n,p)=>n+p.length,0));
      let offset=0;
      for(const part of parts){result.set(part,offset);offset+=part.length}
      return result;
    }
    for(const name of mechanisms)if(buildings[name])vertices[name]=combine(buildings[name]);
    if(lakeParts.length)vertices.lake=combine(lakeParts);
    const rigs={};
    for(const [name,blocks] of Object.entries(fixtures))vertices[name]=combine(blocks);
    // Ground-level rays can meet a hillside above the horizon. Use the visible
    // Blender surface for the depth test, including trees in front of a building.
    const actionable=new Set(selections.island.map(s=>s.blocks));
    for(const blocks of Object.values(buildings)){
      if(!actionable.has(blocks))selections.island.push({kind:null,blocks});
    }
    function boundedBlocks(blocks){
      return blocks.map(vertices=>{
        const lower=[Infinity,Infinity,Infinity],upper=[-Infinity,-Infinity,-Infinity];
        for(let i=0;i<vertices.length;i+=9)for(let k=0;k<3;k++){
          lower[k]=Math.min(lower[k],vertices[i+k]);upper[k]=Math.max(upper[k],vertices[i+k]);
        }
        return {vertices,lower,upper};
      });
    }
    for(const candidate of selections.island)candidate.blocks=boundedBlocks(candidate.blocks);
    let buffers=new Map(),programs=[],main,art,shadow,water,sky,lake,shadowTex,shadowDepth,shadowFbo,haveShadow=false,lost=false,disposed=false;
    function hasModel(id){return Object.hasOwn(artworks,id)}
    function installModel(id,source){
      if(disposed||hasModel(id))return;
      const room=Object.hasOwn(selections,id),rigged=id==='cat'||id==='player';
      const groups=rigged||room?{}:null;
      const prints=[],lights={},meshes={};
      const combined=parseGLB(source,prints,groups,room?(name,mat,block)=>takeFixture(id,name,mat,block,lights):null);
      if(rigged){
        rigs[id]=Object.entries(groups).map(([name,blocks])=>{
          const meshName=id+':'+name;
          meshes[meshName]=combine(blocks);return {name,meshName};
        });
      }else meshes['model:'+id]=combined;
      if(room)for(const [name,blocks] of Object.entries(groups)){
        if(!/^(Exhibits|Artwork|Lettering)\//.test(name))continue;
        const item=id==='app'?['reloc','drippy','omniflow'].findIndex(n=>name.toLowerCase().includes(n)):0;
        if(item>=0)selections[id].push({kind:'exhibit',id:item,blocks:boundedBlocks(blocks)});
      }
      for(const [name,blocks] of Object.entries(lights))meshes[name]=combine(blocks);
      Object.assign(vertices,meshes);artworks[id]=prints;
      if(main&&!lost){
        for(const [name,verts] of Object.entries(meshes))buffers.set(name,makeBuffer(verts));
        prints.forEach(prepareArtwork);
      }
    }
    for(const [id,source] of Object.entries(extras))if(source)installModel(id,source);
    const dayMatrix=multiply(ortho(123,101,.1,220),lookAt([-52,90,36],[0,0,-9]));
    const moonEye=moonDirection.map(n=>n*109);moonEye[2]-=9;
    const nightMatrix=multiply(ortho(142,105,.1,220),lookAt(moonEye,[0,0,-9]));
    let lightMatrix=dayMatrix,shadowNight=null,night=nightMode?1:0;
    const state={x:0,y:0,z:8,heading:Math.PI,moving:false,carried:null,done:[],view:'map',orbit:0,
      room:null,focusExhibit:null,cat:null,toys:[],photoTarget:null,gait:0,speed:0,destination:null,greeting:0,sluiceOpen:false};
    let cw=1,ch=1,aspect=1,tangent=.42,eye=[0,34,42],target=[0,0,0],viewProjection=identity();
    let horizontal=[.99,0,-.14],forward=[-.14,-.65,-.74],up=[0,1,0],focusX=0,focusZ=0;
    let distance=null,previousTime=null,lastView=null,photoYaw=0,orbitYaw=.14,lastRoom=null;
    const calm=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
    let mapFit={aspect:0,yaw:NaN,distance:0};
    const zoomDistance={map:1,follow:1,walk:1};
    let walkYaw=0,walkPitch=-.065;
    let watchUntil=0;
    const walkingView=()=>state.view==='walk'&&!state.room&&!state.photoTarget;
    function watchCat(seconds=2.4){if(walkingView())watchUntil=(previousTime||0)+seconds}
    function look(deltaYaw,deltaPitch){
      if(!walkingView()||!Number.isFinite(deltaYaw)||!Number.isFinite(deltaPitch))return;
      watchUntil=0;
      walkYaw=(walkYaw+deltaYaw)%TAU;
      walkPitch=Math.max(-1.25,Math.min(1.20,walkPitch+deltaPitch));
    }
    function zoom(factor){
      if(state.room||state.photoTarget||!Number.isFinite(factor)||factor<=0)return;
      const key=state.view==='walk'?'walk':state.view==='map'?'map':'follow';
      zoomDistance[key]=Math.max(key==='map'?.56:.68,Math.min(1.35,zoomDistance[key]*factor));
    }
    // Local bounds fit the peninsula and bays without padding the view for empty sea.
    const cells=new Map();
    for(let i=0;i<worldVertices.length;i+=9){
      const x=worldVertices[i],y=worldVertices[i+1],z=worldVertices[i+2];
      const key=(Math.floor(x/9)+32)*128+Math.floor(z/9)+32;
      const box=cells.get(key);
      if(!box){cells.set(key,[x,x,y,y,z,z]);continue}
      box[0]=Math.min(box[0],x);box[1]=Math.max(box[1],x);
      box[2]=Math.min(box[2],y);box[3]=Math.max(box[3],y);
      box[4]=Math.min(box[4],z);box[5]=Math.max(box[5],z);
    }
    const bounds=[];
    for(const [x0,x1,y0,y1,z0,z1] of cells.values())
      for(const x of [x0,x1])for(const y of [y0,y1])for(const z of [z0,z1])bounds.push([x,y,z]);
    function mapDistanceFor(yaw,pitch){
      if(aspect===mapFit.aspect&&yaw===mapFit.yaw)return mapFit.distance;
      const sx=Math.sin(yaw),cx=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
      // Constrain each point against the four sides of the perspective frustum.
      // This keeps the pier and outlying rocks in frame for any orbit or viewport.
      const halfW=aspect*tangent*.92,halfH=tangent*.89;
      let fit=1;
      for(const [x,height,depthFromOrigin] of bounds){
        const y=height-.4,z=depthFromOrigin+3;
        const along=x*sx+z*cx,depth=along*cp+y*sp;
        const lateral=x*cx-z*sx,vertical=y*cp-along*sp;
        fit=Math.max(fit,depth+Math.abs(lateral)/halfW,depth+Math.abs(vertical)/halfH);
      }
      mapFit={aspect,yaw,distance:fit};return fit;
    }
    function makeBuffer(glVertices){
      const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,glVertices,gl.STATIC_DRAW);
      return {buffer:b,count:glVertices.length/9};
    }
    function useMesh(name,lit){
      const b=buffers.get(name);gl.bindBuffer(gl.ARRAY_BUFFER,b.buffer);
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);
      if(lit){gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,36,24)}
      else {gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2)}
      return b.count;
    }
    function prepareArtwork(print){
      print.texture=gl.createTexture();print.uploaded=false;
      print.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,print.buffer);
      gl.bufferData(gl.ARRAY_BUFFER,print.vertices,gl.STATIC_DRAW);
      if(print.image||print.loading)return;
      const image=new Image(),url=URL.createObjectURL(print.blob);
      print.loading=true;
      image.onload=()=>{URL.revokeObjectURL(url);print.loading=false;print.image=image;};
      image.onerror=()=>{URL.revokeObjectURL(url);print.loading=false;};
      image.src=url;
    }
    function drawArtwork(id){
      const prints=artworks[id];if(!prints?.length)return;
      gl.useProgram(art.program);gl.uniformMatrix4fv(art.uVP,false,viewProjection);
      gl.activeTexture(gl.TEXTURE0);gl.uniform1i(art.uImage,0);
      for(const print of prints){
        if(!print.image)continue;
        gl.bindTexture(gl.TEXTURE_2D,print.texture);
        if(!print.uploaded){
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,print.image);
          print.uploaded=true;
        }
        gl.uniform3fv(art.uTint,print.tint);gl.bindBuffer(gl.ARRAY_BUFFER,print.buffer);
        gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.disableVertexAttribArray(2);
        gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
        gl.drawArrays(gl.TRIANGLES,0,print.vertices.length/5);
      }
    }
    function init(){
      lost=false;buffers=new Map();programs=[];
      for(const [name,verts] of Object.entries(vertices))buffers.set(name,makeBuffer(verts));
      main=compile(gl,MAIN_V,MAIN_F,'uVP uModel uLight uNormal uTint uEye uBoots uPaws uShadow uHaveShadow uEmissive uIndoor uNight uFixture uGroundDetail',programs);
      art=compile(gl,ART_V,ART_F,'uVP uImage uTint',programs);
      Object.values(artworks).flat().forEach(prepareArtwork);
      shadow=compile(gl,SHADOW_V,SHADOW_F,'uVP',programs);
      sky=compile(gl,SKY_V,SKY_F,'uForward uRight uUp uTime uNight uPixelAngle',programs);
      water=compile(gl,WATER_V,WATER_F,'uVP uTime uEye uNight',programs);
      if(vertices.lake)lake=compile(gl,LAKE_V,LAKE_F,'uVP uLight uTime uEye uShadow uHaveShadow uNight',programs);
      shadowTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadowTex);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      shadowDepth=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,shadowDepth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,1024,1024);
      shadowFbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,shadowTex,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,shadowDepth);
      haveShadow=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
      gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);
      shadowNight=null;
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    // Static island shadows cost a single new depth pass when the chosen light changes.
    function updateShadows(){
      const useMoon=night>=.5;
      if(shadowNight===useMoon)return;
      shadowNight=useMoon;
      lightMatrix=useMoon?nightMatrix:dayMatrix;
      if(haveShadow){
        gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);
        gl.viewport(0,0,1024,1024);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.useProgram(shadow.program);gl.uniformMatrix4fv(shadow.uVP,false,lightMatrix);
        gl.drawArrays(gl.TRIANGLES,0,useMesh('world',false));
        if(buffers.has(mechanismNames.boat))gl.drawArrays(gl.TRIANGLES,0,useMesh(mechanismNames.boat,false));
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    function setState(newState){
      const wasWalking=walkingView();
      for(const key of Object.keys(state))if(key in newState)state[key]=newState[key];
      if(!wasWalking&&walkingView()){
        walkYaw=Math.PI-state.heading;walkPitch=-.065;
      }
    }
    function galleryCamera(){
      const focused=Number.isInteger(state.focusExhibit);
      const x=focused&&state.room==='app'?[-4,0,4][state.focusExhibit]||0:0;
      tangent=Math.tan((focused?41:49)*Math.PI/360);
      if(focused){
        const halfWidth=state.room==='app'?2.02:state.room==='web'?3.48:3.82;
        const distance=Math.max(5.1,halfWidth/(aspect*tangent));
        target=[x,2.50,-3.12];
        eye=[x,2.50+.085*distance,-3.12+distance];
      }else{
        // Frame the rear exhibition wall and keep the explorer in shot even at the side of the room.
        const tilt=.235,c=Math.cos(tilt),s=Math.sin(tilt);
        target=[0,1.48,-.35];
        let distance=7.4;
        for(const [px,py,pz] of [[6.55,5,-3.96],[6.55,0,-3.96],
          [Math.abs(state.x)+.42,0,state.z+.38],[Math.abs(state.x)+.42,2,state.z]]){
          const y=py-target[1],z=pz-target[2],depth=y*s+z*c;
          distance=Math.max(distance,depth+Math.abs(px)/(.94*aspect*tangent),depth+Math.abs(y*c-z*s)/(.88*tangent));
        }
        eye=[0,target[1]+s*distance,target[2]+c*distance];
      }
    }
    function portraitCamera(){
      if(lastView!=='portrait')photoYaw=(state.cat?.heading||0)+.67;
      const {x,z}=state.photoTarget;
      tangent=Math.tan(41*Math.PI/360);
      const ground=footing(x,z);
      const range=Math.max(.98,.37/(aspect*tangent));
      target=[x,ground+.18,z];
      eye=[x+Math.sin(photoYaw)*range,ground+.35,z+Math.cos(photoYaw)*range];
    }
    function walkCamera(time){
      const floor=footing(state.x,state.z);
      eye=[state.x,floor+1.55,state.z];
      if(time<watchUntil&&state.cat){
        const dx=state.cat.x-state.x,dz=state.cat.z-state.z;
        const yaw=Math.atan2(dx,-dz),pitch=Math.atan2(footing(state.cat.x,state.cat.z)+.23-eye[1],Math.hypot(dx,dz));
        const mix=calm?1:1-Math.exp(-Math.min(.1,Math.max(0,time-(previousTime||time)))*5);
        walkYaw+=Math.atan2(Math.sin(yaw-walkYaw),Math.cos(yaw-walkYaw))*mix;
        walkPitch+=(Math.max(-1.21,Math.min(.68,pitch))-walkPitch)*mix;
      }
      const c=Math.cos(walkPitch);
      target=[eye[0]+Math.sin(walkYaw)*c,eye[1]+Math.sin(walkPitch),eye[2]-Math.cos(walkYaw)*c];
      const base=aspect<.92?73:65;
      tangent=Math.tan(base*Math.PI/360)*zoomDistance.walk;
    }
    function camera(time){
      const rect=canvas.getBoundingClientRect();cw=Math.max(1,rect.width);ch=Math.max(1,rect.height);aspect=cw/ch;
      const dpr=Math.min(window.devicePixelRatio||1,aspect<1.05?1.6:1.8,Math.max(1,Math.sqrt(2600000/(cw*ch))));
      const w=Math.round(cw*dpr),h=Math.round(ch*dpr);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      const shot=state.room?'gallery':state.photoTarget?'portrait':state.view;
      const previousEye=eye,previousTarget=target,previousTangent=tangent;
      if(shot==='gallery')galleryCamera();
      else if(shot==='portrait')portraitCamera();
      else if(shot==='walk')walkCamera(time);
      else outsideCamera(time);
      if(shot==='gallery'&&lastView===shot&&lastRoom===state.room&&previousTime!==null&&!calm){
        const dt=Math.min(1,Math.max(0,time-previousTime)),k=1-Math.exp(-dt*10);
        // On a viewport resize fit the new aspect immediately; looking closer uses a dolly.
        if(camera.aspect===aspect){
          eye=eye.map((n,i)=>previousEye[i]+(n-previousEye[i])*k);
          target=target.map((n,i)=>previousTarget[i]+(n-previousTarget[i])*k);
          tangent=previousTangent+(tangent-previousTangent)*k;
        }
      }
      camera.aspect=aspect;lastRoom=state.room;
      forward=V.unit(V.sub(target,eye));horizontal=V.unit(V.cross(forward,[0,1,0]));up=V.cross(horizontal,forward);
      // At chart scale the camera is far offshore. A longer near plane keeps
      // the thin paths above the terrain even on 16-bit mobile depth buffers.
      const near=shot==='map'?Math.max(.22,Math.min(12,distance*.08)):shot==='walk'?.085:.2;
      viewProjection=multiply(perspective(tangent,aspect,near,shot==='walk'?450:1200),lookAt(eye,target));
      previousTime=time;lastView=shot;
    }
    function outsideCamera(time){
      const map=state.view==='map',wantYaw=.14+(Number(state.orbit)||0),pitch=map?(aspect<.95?.99:.82):.43;
      const delta=Math.atan2(Math.sin(wantYaw-orbitYaw),Math.cos(wantYaw-orbitYaw));
      const dt=previousTime===null?1:Math.min(.15,Math.max(0,time-previousTime));
      orbitYaw+=delta*(calm||lastView===null?1:1-Math.exp(-dt*13));
      if(Math.abs(delta)<.0005)orbitYaw=wantYaw;
      const yaw=orbitYaw;
      tangent=Math.tan((map?43:aspect<.9?58:52)*Math.PI/360);
      const goalDistance=map?mapDistanceFor(yaw,pitch)*zoomDistance.map:(aspect<.9?5.5:4.9)*zoomDistance.follow;
      const goalX=map?0:state.x,goalZ=map?-3:state.z;
      const previousOutside=lastView==='map'||lastView==='follow';
      const k=calm||!previousOutside?1:1-Math.exp(-dt*(map?11:9));
      focusX+=(goalX-focusX)*k;focusZ+=(goalZ-focusZ)*k;distance=distance===null?goalDistance:distance+(goalDistance-distance)*k;
      target=[focusX,map?.4:1.05+(state.y||0),focusZ];
      eye=[focusX+Math.sin(yaw)*Math.cos(pitch)*distance,target[1]+Math.sin(pitch)*distance,focusZ+Math.cos(yaw)*Math.cos(pitch)*distance];
      if(!map&&window.IslandPlay){
        const ground=window.IslandPlay.groundHeight;
        for(const t of [.20,.35,.50,.65,.80,1]){
          const x=target[0]+t*(eye[0]-target[0]),z=target[2]+t*(eye[2]-target[2]);
          eye[1]=Math.max(eye[1],target[1]+(ground(x,z)+.42-target[1])/t);
        }
      }
    }
    function project(x,y,z){
      const p=transform(viewProjection,x,y,z,1),w=p[3],nx=p[0]/w,ny=p[1]/w;
      return {x:nx*.5+.5,y:.5-ny*.5,visible:w>0&&Math.abs(nx)<=1&&Math.abs(ny)<=1&&p[2]/w<1};
    }
    function axes(){const f=V.unit([forward[0],0,forward[2]]);return {right:{x:horizontal[0],z:horizontal[2]},forward:{x:f[0],z:f[2]}}}
    function part(type,model,tint,emission=0,fixture=0){
      gl.uniform1f(main.uFixture,fixture);
      gl.uniformMatrix4fv(main.uModel,false,model);gl.uniformMatrix3fv(main.uNormal,false,normalMatrix(model));
      gl.uniform3fv(main.uTint,tint);gl.uniform1f(main.uEmissive,emission);gl.drawArrays(gl.TRIANGLES,0,useMesh(type,true));
    }
    function complete(key){
      const d=state.done;return d instanceof Set?d.has(key):Array.isArray(d)?d.includes(key):Boolean(d?.[key]);
    }
    function gemPart(id,model,emission=0){
      const name='model:gem-'+id;
      if(buffers.has(name))part(name,model,WHITE,emission);
      else part('gem',model,sortedColors[id],emission);
    }
    let gateLift=0,lastMechanismTime=null;
    function drawTrailProps(seconds){
      const {gate,flow,boat}=mechanismNames;
      const desired=state.sluiceOpen?1:0;
      const dt=lastMechanismTime===null?1:Math.min(.2,Math.max(0,seconds-lastMechanismTime));
      lastMechanismTime=seconds;
      gateLift+=Math.sign(desired-gateLift)*Math.min(Math.abs(desired-gateLift),calm?1:dt*1.9);
      if(buffers.has(gate))part(gate,trs([0,gateLift*.53,0]),WHITE);
      if(gateLift>.035&&buffers.has(flow))part(flow,trs([0,-.10*(1-gateLift),0]),WHITE);
      if(buffers.has(boat)){
        const float=calm?0:Math.sin(seconds*1.13)*.023;
        const heel=calm?0:Math.sin(seconds*.86)*.015;
        part(boat,joint(trs([0,float,0]),[14,.1,-35.6],Z,heel),WHITE);
      }
    }
    function outsideProps(seconds){
      for(const [id,[x,z]] of Object.entries(stops)){
        part('ring',trs([x,.052,z],undefined,[.88,1,.88]),sortedColors[id],.54);
      }
      const display=globalThis.ISLAND_MAP.samples;
      for(const [id,[x,z]] of Object.entries(display.stands)){
        if(complete(id)||state.carried===id||state.carried?.id===id)continue;
        gemPart(id,trs([x,display.shelf,z]));
      }
      if(state.cat&&rigs.cat)drawCat(seconds);
      if(buffers.has('model:toy'))for(const {x,z,y,yaw,roll} of state.toys){
        const base=trs([x,footing(x,z)+y,z],rotation(Y,yaw));
        part('model:toy',joint(base,[0,.03,0],X,roll),WHITE);
      }
    }
    function legacyAvatar(root,pace){
      const limb=(type,key,x,y,z,sx,sy,sz,rx=0)=>part(type,multiply(root,trs([x,y,z],rotation([1,0,0],rx),[sx,sy,sz])),sortedColors[key]);
      // Back pack, pockets, shoulder straps, hat and limbs are genuine solids in the same depth buffer as the island.
      for(const side of [-1,1]){
        limb('round','pants',side*.15,.38,side*pace*.1,.25,.55,.26,side*pace*.35);
        limb('barrel','boot',side*.15,.14,side*pace*.17+.035,.30,.20,.36,side*pace*.1);
      }
      limb('barrel','jacket',0,.88,0,.73,.70,.43);
      limb('barrel','jacketLight',0,.61,0,.68,.10,.45);
      limb('barrel','collar',0,1.19,0,.45,.15,.37);
      limb('round','bag',0,.89,-.25,.59,.61,.32);
      limb('box','pocket',0,.82,-.39,.37,.20,.09);
      for(const side of [-1,1]){
        limb('round','jacket',side*.37,.96,-side*pace*.13,.23,.38,.26,-side*pace*.6);
        limb('round','skinLight',side*.39,.73,-side*pace*.24,.17,.23,.18,-side*pace*.62);
        limb('box','bag',side*.21,1.0,.196,.075,.36,.06);
      }
      limb('round','skinLight',0,1.46,.01,.58,.56,.52);
      limb('round','hair',0,1.52,-.06,.59,.51,.43);
      for(const side of [-1,1])limb('round','eye',side*.11,1.47,.245,.05,.065,.035);
      limb('round','skin',0,1.39,.26,.085,.07,.06);
      limb('barrel','hat',0,1.71,.03,.77,.07,.66);
      limb('round','hat',0,1.77,-.01,.56,.33,.5);
      limb('barrel','band',0,1.74,-.01,.57,.065,.51);
    }
    function joint(root,pivot,axis,angle){
      return multiply(root,multiply(trs(pivot,rotation(axis,angle)),trs(pivot.map(n=>-n))));
    }
    const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
    function drawCat(seconds){
      const cat=state.cat,pace=Math.min(1,Math.max(0,cat.speed||0)/1.55);
      const phase=Number.isFinite(cat.gait)?cat.gait:0;
      const breathing=.007*Math.sin(seconds*2.6);
      const root=trs([cat.x,footing(cat.x,cat.z)+.001,cat.z],rotation(Y,cat.heading||0));
      for(const {name,meshName} of rigs.cat){
        let model=root;
        if(name.includes('/Leg.')){
          const foot=name.split('.')[1],front=foot[0]==='F',left=foot[1]==='L';
          const swing=Math.sin(phase+(left?0:Math.PI)+(front?0:Math.PI+.27))*pace;
          const shoulder=front?.052:.058;
          const paw=front&&!left?(cat.nuzzle||0)*.40:0;
          model=joint(root,[left?-shoulder:shoulder,front?.220:.204,front?.106:-.126],X,.63*swing-paw);
        }else if(name.includes('tail')){
          const sweep=.19*Math.sin(seconds*2.1)+.09*Math.sin(phase)*pace;
          model=joint(root,[0,.210,-.196],Y,sweep+state.greeting*.48);
        }else if(name.includes('Head')){
          model=joint(root,[0,.245,.132],X,breathing+pace*.045*Math.cos(phase*2)+(cat.nuzzle||0)*.31);
        }else{
          model=multiply(root,trs([0,0,0],undefined,[1,1+breathing,1]));
        }
        part(meshName,model,WHITE);
      }
    }
    function drawVisitor(seconds){
      const amount=Math.min(1,Math.max(0,state.speed||0)/2.25);
      const phase=state.gait||0,pace=Math.sin(phase)*amount;
      const root=trs([state.x,state.y+.001,state.z],rotation(Y,state.heading||0));
      const body=multiply(root,trs([0,.022*amount*(1-Math.cos(phase*2))+.004*Math.sin(seconds*2.2),0],rotation(Z,-.021*pace)));
      if(rigs.player){
        for(const {name,meshName} of rigs.player){
          const side=name.endsWith('.L')?-1:1;
          let model=body;
          if(name.includes('/Leg.'))model=joint(root,[side*.1606,.671,0],X,.76*pace*side);
          else if(name.includes('/Arm.'))model=joint(body,[side*.275,1.133,0],X,-.61*pace*side);
          if(name.endsWith('/Arm.R')&&state.greeting>0)
            model=joint(model,[side*.275,1.133,0],Z,state.greeting*(1.35+.18*Math.sin(seconds*10)));
          part(meshName,model,WHITE);
        }
      }else legacyAvatar(root,pace);
      const carried=typeof state.carried==='string'?state.carried:state.carried?.id;
      if(sortedColors[carried])gemPart(carried,multiply(body,trs([0,.946,-.385])));
    }
    function draw(time=0){
      if(disposed||lost)return;
      const seconds=Number.isFinite(time)?time:0;
      const goal=nightMode?1:0;
      const dt=previousTime===null?0:Math.min(.16,Math.max(0,seconds-previousTime));
      night=calm?goal:night+Math.sign(goal-night)*Math.min(Math.abs(goal-night),dt*1.45);
      updateShadows();
      camera(seconds);gl.viewport(0,0,canvas.width,canvas.height);
      const indoor=!!state.room,background=backdrops[state.room]||[.65,.84,.85];
      const afterDark=indoor?[.18,.15,.14]:[.15,.21,.29];
      gl.clearColor(...background.map((c,i)=>c+(afterDark[i]-c)*night),1);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      if(!indoor){
        if(forward[1]+tangent*up[1]>-.12){
          gl.useProgram(sky.program);gl.uniform1f(sky.uNight,night);gl.uniform1f(sky.uPixelAngle,2*tangent/canvas.height);gl.uniform3fv(sky.uForward,forward);
          gl.uniform3fv(sky.uRight,horizontal.map(n=>n*aspect*tangent));gl.uniform3fv(sky.uUp,up.map(n=>n*tangent));
          gl.uniform1f(sky.uTime,calm?0:seconds%6000);gl.drawArrays(gl.TRIANGLES,0,useMesh('sky',false));
        }
        gl.useProgram(water.program);gl.uniform1f(water.uNight,night);gl.uniformMatrix4fv(water.uVP,false,viewProjection);gl.uniform1f(water.uTime,calm?0:seconds%6000);gl.uniform3fv(water.uEye,eye);
        const count=useMesh('sea',false);
        gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);
        gl.drawArrays(gl.TRIANGLES,0,count);
        if(lake){
          gl.useProgram(lake.program);gl.uniform1f(lake.uNight,night);gl.uniformMatrix4fv(lake.uVP,false,viewProjection);
          gl.uniformMatrix4fv(lake.uLight,false,lightMatrix);gl.uniform3fv(lake.uEye,eye);
          gl.uniform1f(lake.uTime,calm?0:seconds%6000);
          gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
          gl.uniform1i(lake.uShadow,0);gl.uniform1f(lake.uHaveShadow,haveShadow?1:0);
          gl.drawArrays(gl.TRIANGLES,0,useMesh('lake',true));
        }
      }
      gl.useProgram(main.program);gl.uniform1f(main.uNight,night);gl.uniformMatrix4fv(main.uVP,false,viewProjection);
      gl.uniformMatrix4fv(main.uLight,false,lightMatrix);gl.uniform3fv(main.uEye,eye);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
      const absent=[0,-10,0],showPlayer=!walkingView()&&!state.photoTarget&&!(indoor&&Number.isInteger(state.focusExhibit));
      gl.uniform3fv(main.uBoots,showPlayer?[state.x,state.y,state.z]:absent);
      gl.uniform3fv(main.uPaws,!indoor&&state.cat?[state.cat.x,footing(state.cat.x,state.cat.z),state.cat.z]:absent);
      gl.uniform1i(main.uShadow,0);gl.uniform1f(main.uHaveShadow,!indoor&&haveShadow?1:0);gl.uniform1f(main.uIndoor,indoor?1:0);
      if(indoor){
        if(buffers.has('model:'+state.room))part('model:'+state.room,basis,WHITE);
      }else{
        gl.uniform1f(main.uGroundDetail,1);part('world',basis,WHITE);gl.uniform1f(main.uGroundDetail,0);
        drawTrailProps(seconds);outsideProps(seconds);
      }
      const scene=state.room||'world';
      if(buffers.has(scene+':window'))part(scene+':window',basis,WHITE,0,.34);
      if(buffers.has(scene+':lamp'))part(scene+':lamp',basis,WHITE,0,1);
      if(state.destination&&!state.photoTarget&&state.focusExhibit===null){
        const {x,z}=state.destination,cycle=calm?.5:(seconds*.95)%1,r=.27+.14*cycle;
        const y=state.room?0:(window.IslandPlay?.groundHeight(x,z)||0);
        part('ring',trs([x,y+.068,z],undefined,[r,1,r]),sortedColors.data,.65);
      }
      if(showPlayer)drawVisitor(seconds);
      if(indoor)drawArtwork(state.room);
    }
    // Only evaluate picking when the pointer is released, against the same Blender triangles shown onscreen.
    function hitBounds(ray,lower,upper,limit){
      let near=.085,far=limit;
      for(let k=0;k<3;k++){
        if(Math.abs(ray[k])<1e-8){
          if(eye[k]<lower[k]||eye[k]>upper[k])return false;
        }else{
          const a=(lower[k]-eye[k])/ray[k],b=(upper[k]-eye[k])/ray[k];
          near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b));
          if(far<near)return false;
        }
      }
      return true;
    }
    function pickGeometry(ray,limit){
      let nearest=limit,result=null;
      for(const candidate of selections[state.room||'island']){
        for(const {vertices,lower,upper} of candidate.blocks){
          if(!hitBounds(ray,lower,upper,nearest))continue;
          for(let i=0;i<vertices.length;i+=27){
            const a=vertices.subarray(i,i+3),b=vertices.subarray(i+9,i+12),c=vertices.subarray(i+18,i+21);
            const ab=V.sub(b,a),ac=V.sub(c,a),cross=V.cross(ray,ac),det=V.dot(ab,cross);
            if(Math.abs(det)<1e-7)continue;
            const offset=V.sub(eye,a),u=V.dot(offset,cross)/det;
            if(u<0||u>1)continue;
            const q=V.cross(offset,ab),v=V.dot(ray,q)/det;
            if(v<0||u+v>1)continue;
            const t=V.dot(ac,q)/det;
            if(t>.085&&t<nearest){nearest=t;result=candidate;}
          }
        }
      }
      return {distance:nearest,hit:result?.kind?{kind:result.kind,id:result.id}:null};
    }
    let tap=null,pinchDistance=0;
    const fingers=new Map();
    function span(){
      const [a,b]=fingers.values();
      return Math.max(4,Math.hypot(a.x-b.x,a.y-b.y));
    }
    const listeners=[];
    function listen(name,cb,options){canvas.addEventListener(name,cb,options);listeners.push(()=>canvas.removeEventListener(name,cb,options))}
    listen('pointerdown',e=>{
      if(e.button!==0||fingers.size>=2)return;
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(fingers.size===2){
        tap=null;pinchDistance=span();canvas.setPointerCapture?.(e.pointerId);return;
      }
      tap={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,id:e.pointerId,moved:false};
      canvas.setPointerCapture?.(e.pointerId);
    });
    listen('pointermove',e=>{
      if(!fingers.has(e.pointerId))return;
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(fingers.size===2){
        const next=span();zoom(pinchDistance/next);pinchDistance=next;return;
      }
      if(!tap||tap.id!==e.pointerId)return;
      if(Math.hypot(tap.x-e.clientX,tap.y-e.clientY)>8)tap.moved=true;
      if(tap.moved&&!state.room&&!state.photoTarget){
        const dx=e.clientX-tap.lastX,dy=e.clientY-tap.lastY;
        if(walkingView())look(dx*.0055,-dy*.0055);else onOrbit(-dx*.0085);
        tap.lastX=e.clientX;tap.lastY=e.clientY;
      }
    });
    function cancelTouch(e){
      fingers.delete(e.pointerId);
      if(tap?.id===e.pointerId)tap=null;
    }
    listen('pointercancel',cancelTouch);
    listen('lostpointercapture',cancelTouch);
    listen('wheel',e=>{
      if(document.activeElement!==canvas||state.room||state.photoTarget||e.ctrlKey||e.metaKey)return;
      e.preventDefault();
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?ch:1);
      zoom(Math.exp(Math.max(-.45,Math.min(.45,delta*.0015))));
    },{passive:false});
    listen('pointerup',e=>{
      fingers.delete(e.pointerId);
      if(!tap||tap.id!==e.pointerId)return;const moved=tap.moved||Math.hypot(tap.x-e.clientX,tap.y-e.clientY)>8;tap=null;
      if(moved)return;
      const r=canvas.getBoundingClientRect(),u=((e.clientX-r.left)/r.width*2-1)*aspect*tangent,v=(1-(e.clientY-r.top)/r.height*2)*tangent;
      const ray=V.unit(forward.map((f,i)=>f+u*horizontal[i]+v*up[i]));
      const planeY=state.room?0:-1.85;
      const floor=ray[1]<-.001?(planeY-eye[1])/ray[1]:Infinity;
      const {distance,hit}=pickGeometry(ray,floor);
      if(Number.isFinite(distance))onPick(eye[0]+distance*ray[0],eye[2]+distance*ray[2],hit);
    });
    listen('webglcontextlost',e=>{e.preventDefault();lost=true});
    listen('webglcontextrestored',()=>{if(!disposed)try{init();draw(previousTime||0)}catch(err){onError(err.message)}});
    function destroy(){
      disposed=true;listeners.forEach(remove=>remove());
      if(lost)return;
      for(const b of buffers.values())gl.deleteBuffer(b.buffer);
      for(const print of Object.values(artworks).flat()){gl.deleteTexture(print.texture);gl.deleteBuffer(print.buffer);}
      programs.forEach(p=>gl.deleteProgram(p));
      gl.deleteFramebuffer(shadowFbo);gl.deleteRenderbuffer(shadowDepth);gl.deleteTexture(shadowTex);
    }
    try{init();draw(0)}catch(error){onError(error.message);destroy();throw error}
    return {setState,project,footing,draw,axes,zoom,look,watchCat,installModel,hasModel,destroy};
  }
  window.IslandEngine={mount,createContext};
})();
