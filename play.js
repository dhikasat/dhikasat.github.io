/* Navigation and local mission state for Pulau Karya. Coordinates are in metres. */
window.IslandPlay = (() => {
  'use strict';
  const stations = {
    app: {
      name:'Dermaga Aplikasi', shard:{x:-8,z:7}, door:{x:-13,z:4.6},
      bounds:[-16.6,-9.4,-1.3,3.1], color:'jingga'
    },
    web: {
      name:'Bengkel Web', shard:{x:0,z:-2.8}, door:{x:1,z:-6.4},
      bounds:[-2.8,4.8,-12.6,-7.8], color:'ungu'
    },
    data: {
      name:'Observatorium Data', shard:{x:8,z:7}, door:{x:13,z:4.6},
      bounds:[10.1,15.9,-1.9,3.1], color:'pirus'
    }
  };
  const ids = Object.keys(stations);
  const blocks = ids.map(id => stations[id].bounds);
  // Small collision footprints follow the trunks and furniture in the Blender map.
  const trunks = [[-18,-5],[-18.7,6.6],[-15,11.3],[-10,-11.4],[-7,-13.4],[-5.4,13.9],[5.3,13.7],[18.6,6.1],[17.65,-5.15],[10.8,-12],[4,-14.6],[-19.6,-1.9],[-11.6,-11],[-5,-12.4],[8.3,-11.5],[18.1,-3.1],[16.55,8.9],[-17.3,9]];
  for(const [x,z] of trunks)blocks.push([x-.29,x+.29,z-.29,z+.29]);
  for(const [x,z] of [[-4.35,.57],[4.67,.52]])blocks.push([x-.78,x+.78,z-.42,z+.42]);
  const fenceEnds=[[-17.6,-3.2,-12.6,-4.2],[-10.7,-3.7,-9.25,-2.45],[10.1,-3.8,14.8,-4.46],[17.28,6.85,18.45,3.88],[-8.3,11.7,-5.4,12.2],[7.4,11.1,10.65,10.55]];
  for(const [x,z,u,v] of fenceEnds){
    const n=Math.ceil(Math.hypot(u-x,v-z)/.65);
    for(let i=0;i<n;i++){
      const ax=x+(u-x)*i/n,az=z+(v-z)*i/n,bx=x+(u-x)*(i+1)/n,bz=z+(v-z)*(i+1)/n;
      blocks.push([Math.min(ax,bx)-.08,Math.max(ax,bx)+.08,Math.min(az,bz)-.08,Math.max(az,bz)+.08]);
    }
  }
  blocks.push([-43.4,-40.6,-5.4,-2.6],[-38.15,-35.85,4.9,6.74],[-2.72,2.72,-38.5,-35.65],
    [35.45,38.55,-4.75,-3.36],[44.02,46.04,2.0,4.12]);
  const grove=[[-49,-1],[-47.6,-6.4],[-46.4,5.5],[-42.9,8],[-34.4,-6.3],[-31.5,-3.4],[-11,-38],[-8.3,-41],[6.6,-41.3],[10.7,-38.7],[19.85,-37.95],[-10.8,-31.1],[31,-3.9],[34.1,6.8],[38.5,8.1],[46.7,-6],[49.8,-2.1],[47.5,6.7]];
  for(const [x,z] of grove)blocks.push([x-.30,x+.30,z-.30,z+.30]);
  for(const [x,z] of [[-6.2,-38.9],[-4.75,-38.9],[4.75,-39.1],[6.2,-39.1]])blocks.push([x-.47,x+.47,z-1.9,z+1.9]);
  blocks.push([-39.63,-34.37,2.72,5.69]);
  const layout=globalThis.ISLAND_MAP;
  for(const [x,z] of Object.values(layout.samples.stands))blocks.push([x-.30,x+.30,z-.23,z+.23]);
  for(const [,x,z,size] of layout.bananas)blocks.push([x-.11*size,x+.11*size,z-.11*size,z+.11*size]);
  for(const [x,z,size] of layout.woods)blocks.push([x-.24*size,x+.24*size,z-.24*size,z+.24*size]);
  for(const side of [-1,1]){
    const x=side*1.48;blocks.push([x-.615,x+.615,10.205,11.395]);
    const pole=side*1.94;blocks.push([pole-.05,pole+.05,11.6,11.7]);
  }
  blocks.push([10.5,13.5,26.43,27.96]);
  blocks.push([-28.79,-28.20,2.04,3.36]); // Stone shoulders of the subak gate.
  blocks.push([-27.03,-26.35,4.23,4.87],[-26.91,-26.12,3.15,3.80]);
  const decks=[[-.78,.78,14.5,23.98],[-28.2,-19.4,-1.05,1.05],[19.4,28.2,-1.05,1.05],[-1.05,1.05,-26.4,-14.7]];
  const spawn = {x:0,z:8};
  const radius = .34;
  const reach = 1.85;
  const grid = .7;
  const directions = [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
  const finite = Number.isFinite;
  const distance = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
  function insideBox(x,z,box,padding=0) {
    return x > box[0]-padding && x < box[1]+padding &&
           z > box[2]-padding && z < box[3]+padding;
  }
  // Raster-free collision. The same outlines drive the Blender mesh and all
  // route queries. Local bins keep the usual steering step to a handful of edges.
  const cellSize=6, cell=n=>Math.floor(n/cellSize);
  const cellId=(cx,cz)=>cx+256*cz;
  const detail=new Map();
  function indexFeature(feature,x0,z0,x1,z1){
    for(let row=cell(z0);row<=cell(z1);row++)for(let col=cell(x0);col<=cell(x1);col++){
      const id=cellId(col,row);
      if(!detail.has(id))detail.set(id,[]);
      detail.get(id).push(feature);
    }
  }
  function indexRing(points){
    const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);
    const bounds=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)],rows=new Map();
    for(let i=0;i<points.length;i++){
      const [x,z]=points[i],[u,v]=points[(i+1)%points.length],edge={x,z,dx:u-x,dz:v-z};
      indexFeature(edge,Math.min(x,u),Math.min(z,v),Math.max(x,u),Math.max(z,v));
      for(let row=cell(Math.min(z,v));row<=cell(Math.max(z,v));row++){
        if(!rows.has(row))rows.set(row,[]);
        rows.get(row).push(edge);
      }
    }
    return {bounds,rows};
  }
  function contains(ring,x,z){
    if(!insideBox(x,z,ring.bounds))return false;
    let inside=false;
    for(const e of ring.rows.get(cell(z))||[]){
      if((e.z>z)!==(e.z+e.dz>z)&&x<e.x+(z-e.z)*e.dx/e.dz)inside=!inside;
    }
    return inside;
  }
  // Offset the outer walking edge inward to keep the explorer's feet on land.
  const mainland=indexRing(layout.coast.map(([x,z],i,points)=>{
    const a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length];
    const dx=b[0]-a[0],dz=b[1]-a[1],s=radius/Math.hypot(dx,dz);
    return [x-dz*s,z+dx*s];
  }));
  const waters=layout.rivers.map(({path,width})=>{
    const left=[],right=[];
    for(let i=0;i<path.length;i++){
      const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
      const dx=b[0]-a[0],dz=b[1]-a[1],s=(width+.15)/Math.hypot(dx,dz);
      const [x,z]=path[i];left.push([x-dz*s,z+dx*s]);right.push([x+dz*s,z-dx*s]);
    }
    return indexRing(left.concat(right.reverse()));
  });
  const [lakeX,lakeZ,lakeRX,lakeRZ]=layout.lake;
  waters.push(indexRing(Array.from({length:32},(_,i)=>{
    const t=Math.PI*2*i/32;
    return [lakeX+(lakeRX*1.03+.14)*Math.cos(t)*(1+.075*Math.sin(t*3+2)),
            lakeZ+(lakeRZ*1.03+.14)*Math.sin(t)*(1+.09*Math.cos(t*4+2))];
  })));
  for(const [x,u,z,v] of decks)indexRing([[x,z],[u,z],[u,v],[x,v]]);
  for(const b of blocks){
    const inflated=[b[0]-radius,b[1]+radius,b[2]-radius,b[3]+radius];
    indexFeature({box:inflated},inflated[0],inflated[2],inflated[1],inflated[3]);
  }
  // The round cairn and narrow mooring post leave room along the switchback and bank.
  for(const [x,z,propRadius] of [[30.85,-24.66,.45],[12.18,-33.72,.07]]){
    const r=propRadius+radius;
    indexFeature({x,z,radiusSquared:r*r},x-r,z-r,x+r,z+r);
  }
  function insideDisc(x,z,disc){
    return (x-disc.x)**2+(z-disc.z)**2<disc.radiusSquared;
  }
  function onLand(x,z){
    if(!finite(x)||!finite(z))return false;
    if(decks.some(([ax,bx,az,bz])=>x>=ax&&x<=bx&&z>=az&&z<=bz))return true;
    return contains(mainland,x,z)&&!waters.some(r=>contains(r,x,z));
  }
  function walkable(x,z){
    if(!onLand(x,z))return false;
    const local=detail.get(cellId(cell(x),cell(z)));
    return !local?.some(f=>f.box?insideBox(x,z,f.box):f.radiusSquared&&insideDisc(x,z,f));
  }
  function hitsBox(a,dx,dz,b){
    let lo=0,hi=1;
    if(Math.abs(dx)<1e-9){if(a.x<=b[0]||a.x>=b[1])return false;}
    else{
      const u=(b[0]-a.x)/dx,v=(b[1]-a.x)/dx;
      lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
    }
    if(Math.abs(dz)<1e-9){if(a.z<=b[2]||a.z>=b[3])return false;}
    else{
      const u=(b[2]-a.z)/dz,v=(b[3]-a.z)/dz;
      lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
    }
    return lo<hi;
  }
  function clearSegment(a,b){
    if(!walkable(b.x,b.z))return false;
    const dx=b.x-a.x,dz=b.z-a.z;
    const ax=cell(a.x),az=cell(a.z),bx=cell(b.x),bz=cell(b.z);
    let nearby;
    if(ax===bx&&az===bz)nearby=detail.get(cellId(ax,az));
    else{
      nearby=new Set();
      for(let z=Math.min(az,bz);z<=Math.max(az,bz);z++){
        for(let x=Math.min(ax,bx);x<=Math.max(ax,bx);x++){
          const bin=detail.get(cellId(x,z));
          if(bin)for(const f of bin)nearby.add(f);
        }
      }
    }
    if(!nearby)return true;
    // Split precisely where the path crosses a shore or a bridge edge, so a
    // shortcut cannot clip even a small inlet between two dry endpoints.
    const cuts=[];
    const lengthSquared=dx*dx+dz*dz;
    for(const f of nearby){
      if(f.box){if(hitsBox(a,dx,dz,f.box))return false;continue;}
      if(f.radiusSquared){
        const t=lengthSquared?Math.min(1,Math.max(0,((f.x-a.x)*dx+(f.z-a.z)*dz)/lengthSquared)):0;
        if(insideDisc(a.x+t*dx,a.z+t*dz,f))return false;
        continue;
      }
      const det=dx*f.dz-dz*f.dx;
      if(Math.abs(det)<1e-10)continue;
      const x=f.x-a.x,z=f.z-a.z;
      const t=(x*f.dz-z*f.dx)/det,u=(x*dz-z*dx)/det;
      if(t>0&&t<1&&u>=0&&u<=1)cuts.push(t);
    }
    if(!cuts.length)return true;
    cuts.push(1);cuts.sort((u,v)=>u-v);
    let prev=0;
    for(const t of cuts){
      if(t-prev<1e-9)continue;
      const middle=(prev+t)*.5;
      if(!onLand(a.x+dx*middle,a.z+dz*middle))return false;
      prev=t;
    }
    return true;
  }
  function nearestGrid(point) {
    const cx=Math.round(point.x/grid),cz=Math.round(point.z/grid);
    const candidates=[];
    for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
      const x=cx+dx,z=cz+dz,world={x:x*grid,z:z*grid};
      if(walkable(world.x,world.z)&&clearSegment(point,world))
        candidates.push({x,z,distance:distance(point,world)});
    }
    return candidates.sort((a,b)=>a.distance-b.distance)[0];
  }
  // The mesh and obstacles stay fixed. Reuse validated grid edges across
  // trips, while the visitor's exact start and destination remain continuous.
  const gridKey=(x,z)=>x+512*z;
  const testedEdges=new Map(),openEdges=new Map();
  function gridPass(x,z,k){
    const id=gridKey(x,z),mask=1<<k;
    if((testedEdges.get(id)||0)&mask)return Boolean((openEdges.get(id)||0)&mask);
    const [dx,dz]=directions[k],nx=x+dx,nz=z+dz;
    const pass=clearSegment({x:x*grid,z:z*grid},{x:nx*grid,z:nz*grid});
    testedEdges.set(id,(testedEdges.get(id)||0)|mask);
    if(pass)openEdges.set(id,(openEdges.get(id)||0)|mask);
    return pass;
  }
  function pathTo(start,goal) {
    if(clearSegment(start,goal))return [goal];
    const first=nearestGrid(start),last=nearestGrid(goal);
    if(!first||!last)return [];
    const key=gridKey;
    const scores=new Map(), parents=new Map();
    const estimate=(x,z)=>{
      const dx=Math.abs(x-last.x),dz=Math.abs(z-last.z);
      return Math.max(dx,dz)+(Math.SQRT2-1)*Math.min(dx,dz);
    };
    const queue=[{x:first.x,z:first.z,score:0,total:estimate(first.x,first.z)}];
    scores.set(key(first.x,first.z),0);
    while(queue.length) {
      let best=0;
      for(let i=1;i<queue.length;i++)if(queue[i].total<queue[best].total)best=i;
      const p=queue[best];
      queue[best]=queue[queue.length-1];queue.pop();
      const from=key(p.x,p.z);
      if(p.score>scores.get(from))continue;
      if(p.x===last.x&&p.z===last.z) {
        const points=[goal];
        let node=p;
        while(node) {
          points.push({x:node.x*grid,z:node.z*grid});
          node=parents.get(key(node.x,node.z));
        }
        points.reverse();
        const smooth=[];
        let current=start;
        for(let i=0;i<points.length;) {
          let far=i;
          while(far+1<points.length&&clearSegment(current,points[far+1]))far++;
          if(distance(current,points[far])>.001)smooth.push(points[far]);
          current=points[far];i=far+1;
        }
        return smooth;
      }
      for(let k=0;k<directions.length;k++) {
        const [dx,dz]=directions[k];
        const x=p.x+dx,z=p.z+dz,score=p.score+Math.hypot(dx,dz),id=key(x,z);
        if(score >= (scores.get(id)??Infinity))continue;
        if(!gridPass(p.x,p.z,k))continue;
        scores.set(id,score);parents.set(id,p);
        queue.push({x,z,score,total:score+estimate(x,z)});
      }
    }
    return [];
  }
  function turnToward(current,target,maxTurn) {
    const delta=Math.atan2(Math.sin(target-current),Math.cos(target-current));
    return current+Math.max(-maxTurn,Math.min(maxTurn,delta));
  }
  function roundCorners(start,route) {
    const result=[];
    let previous=start;
    for(let i=0;i<route.length-1;i++){
      const p=route[i],next=route[i+1],before=distance(previous,p),after=distance(p,next);
      if(before<.12||after<.12){result.push(p);previous=p;continue;}
      const cut=Math.min(.72,before*.36,after*.36);
      const a={x:p.x+(previous.x-p.x)*cut/before,z:p.z+(previous.z-p.z)*cut/before};
      const b={x:p.x+(next.x-p.x)*cut/after,z:p.z+(next.z-p.z)*cut/after};
      const curve=[a];
      for(const t of [.25,.5,.75,1]){
        const u=1-t;
        curve.push({x:u*u*a.x+2*u*t*p.x+t*t*b.x,z:u*u*a.z+2*u*t*p.z+t*t*b.z});
      }
      if(curve.every((k,j)=>clearSegment(j?curve[j-1]:previous,k))){result.push(...curve);previous=b;}
      else{result.push(p);previous=p;}
    }
    if(route.length)result.push(route[route.length-1]);
    return result;
  }
  function outdoorRoute(from,to) {
    if(!walkable(to.x,to.z))return [];
    return roundCorners(from,pathTo(from,to));
  }
  function groundSlope(x,z,ux,uz){
    let slope=0;
    for(const [cx,cz,rx,rz,peak] of layout.hills){
      const nx=(x-cx)/rx,nz=(z-cz)/rz,d2=nx*nx+nz*nz;
      if(d2<1)slope-=6*peak*(1-Math.sqrt(d2))*(nx*ux/rx+nz*uz/rz);
    }
    return slope;
  }
  // The path follower and the analog stick share the same pace, steering and stride.
  function motion(state,{pace=3.25,acceleration=10,braking=14,turnRate=7.7,stride=1.75,clear=clearSegment}={}) {
    let route=[],remainingDistance=0,vx=0,vz=0;
    Object.assign(state,{moving:false,speed:0,gait:0});
    function discardPath(){route=[];remainingDistance=0;}
    function halt(){
      discardPath();vx=vz=0;state.speed=0;state.moving=false;
    }
    function follow(points){
      route=[];remainingDistance=0;let previous=state;
      for(const point of points){
        const length=distance(previous,point);
        if(length>1e-7){route.push(point);remainingDistance+=length;previous=point;}
      }
      if(!route.length)halt();
    }
    function step(dt,dx=0,dz=0){
      if(!finite(dt)||dt<=0)return;
      if(!finite(dx)||!finite(dz)){dx=dz=0;}
      dt=Math.min(.12,dt);
      const magnitude=Math.hypot(dx,dz);
      if(magnitude>.035)discardPath();
      const count=Math.ceil(dt*60),slice=dt/count;
      let traveled=0;
      for(let i=0;i<count;i++){
        const lastX=state.x,lastZ=state.z;
        const ux=route.length?route[0].x-lastX:dx,uz=route.length?route[0].z-lastZ:dz;
        const headingLength=Math.hypot(ux,uz);
        const grade=clear===clearSegment&&headingLength>.001?groundSlope(lastX,lastZ,ux/headingLength,uz/headingLength):0;
        // Speed is measured along the surface. A climb shortens the horizontal
        // stride, and steep downhills ask for a little more care on the descent.
        const surfaceFactor=Math.hypot(1,grade);
        const localPace=pace/(surfaceFactor*(1+.36*Math.max(0,grade)+.17*Math.max(0,-grade-.32)));
        if(route.length){
          const targetSpeed=Math.min(localPace,Math.sqrt(2*braking*remainingDistance));
          const previousSpeed=Math.hypot(vx,vz);
          const speed=previousSpeed+Math.max(-braking*slice,Math.min(acceleration*slice,targetSpeed-previousSpeed));
          let budget=(speed+previousSpeed)*.5*slice;
          while(route.length&&budget>0){
            const next=route[0],length=distance(state,next);
            if(length<1e-7){route.shift();continue;}
            const stepLength=Math.min(length,budget),t=stepLength/length;
            vx=(next.x-state.x)/length*speed;vz=(next.z-state.z)/length*speed;
            state.x+=(next.x-state.x)*t;state.z+=(next.z-state.z)*t;
            budget-=stepLength;remainingDistance=Math.max(0,remainingDistance-stepLength);
            if(stepLength>=length){state.x=next.x;state.z=next.z;route.shift();}
          }
          if(!route.length){vx=vz=0;remainingDistance=0;}
        }else{
          const power=magnitude>.035?localPace/Math.max(1,magnitude):0;
          const changeX=dx*power-vx,changeZ=dz*power-vz;
          const dv=Math.hypot(changeX,changeZ),limit=(power?acceleration:braking)*slice;
          const t=dv?Math.min(1,limit/dv):0;
          const oldVX=vx,oldVZ=vz;vx+=changeX*t;vz+=changeZ*t;
          const x=state.x+(vx+oldVX)*.5*slice,z=state.z+(vz+oldVZ)*.5*slice;
          if(clear(state,{x,z})){state.x=x;state.z=z;}
          else{
            if(clear(state,{x,z:state.z}))state.x=x;else vx=0;
            if(clear(state,{x:state.x,z}))state.z=z;else vz=0;
          }
        }
        const sx=state.x-lastX,sz=state.z-lastZ,d=Math.hypot(sx,sz);
        if(d>1e-7){
          state.heading=turnToward(state.heading,Math.atan2(sx,sz),turnRate*slice);
          traveled+=d*surfaceFactor;
        }
      }
      state.gait=(state.gait+traveled*2*Math.PI/stride)%(Math.PI*2);
      state.speed=traveled/dt;state.moving=state.speed>.012;
    }
    return {step,follow,halt,hasRoute:()=>route.length>0,distanceLeft:()=>remainingDistance,routeAhead:()=>route.slice()};
  }
  function create({initial={},onChange=()=>{},onEvent=()=>{}}={}) {
    initial=initial||{};
    const done=ids.filter(id=>Array.isArray(initial.done)&&initial.done.includes(id));
    const savedPoint=walkable(initial.x,initial.z)?initial:spawn;
    const state={
      x:savedPoint.x,z:savedPoint.z,heading:finite(initial.heading)?initial.heading:Math.PI,
      moving:false,carried:ids.includes(initial.carried)&&!done.includes(initial.carried)?initial.carried:null,done
    };
    const motor=motion(state);
    function snapshot() {
      return {x:state.x,z:state.z,heading:state.heading,carried:state.carried,done:[...state.done]};
    }
    function cancelRoute(){motor.halt();}
    function restartTravel() {
      motor.halt();Object.assign(state,spawn,{heading:Math.PI,gait:0});
      onChange(snapshot());
    }
    function walkTo(x,z) {
      if(!onLand(x,z))return false;
      const building=ids.find(id=>insideBox(x,z,stations[id].bounds,radius));
      const goal=building?stations[building].door:{x,z};
      const found=outdoorRoute(state,goal);
      if(!found.length)return false;
      motor.follow(found);return true;
    }
    function move(dt,dx=0,dz=0) {
      const moving=state.moving;
      motor.step(dt,dx,dz);
      if(moving&&!state.moving)onChange(snapshot());
    }
    function target() {
      const nearby=[];
      function offer(type,id,point,label,message){
        const d=distance(state,point);
        if(d<=reach)nearby.push({type,id,x:point.x,z:point.z,label,message,d});
      }
      for(const id of ids) {
        const place=stations[id];
        if(!state.done.includes(id)&&state.carried!==id) {
          if(!state.carried)offer('collect',id,place.shard,'Ambil fragmen','Fragmen '+place.color+' ditemukan. Antar ke '+place.name+'.');
          else offer('hint',id,place.shard,'Periksa fragmen','Antarkan fragmen yang kamu bawa ke '+stations[state.carried].name+' dulu.');
        }
        if(state.carried===id)offer('deliver',id,place.door,'Serahkan fragmen','Stempel '+place.name+' masuk ke paspormu.');
        else if(state.done.includes(id))offer('inspect',id,place.door,'Lihat galeri','Koleksi '+place.name+' terbuka.');
        else offer('hint',id,place.door,'Periksa pintu',state.carried?'Fragmenmu perlu diantar ke '+stations[state.carried].name+'.':'Cari fragmen '+place.color+' untuk membuka stempel '+place.name+'.');
      }
      return nearby.sort((a,b)=>a.d-b.d)[0]||null;
    }
    function interact() {
      const item=target();
      if(item?.type==='collect')state.carried=item.id;
      if(item?.type==='deliver') {state.carried=null;state.done.push(item.id);}
      if(item?.type==='collect'||item?.type==='deliver')onChange(snapshot());
      const event=item?{type:item.type,id:item.id,message:item.message}:{type:'hint',id:null,message:'Dekati baki fragmen atau pintu bangunan.'};
      onEvent(event);
      return event;
    }
    return {state,snapshot,walkTo,move,cancelRoute,restartTravel,target,interact,distanceLeft:motor.distanceLeft,routeAhead:motor.routeAhead};
  }
  function groundHeight(x,z){
    if(decks.slice(1).some(([a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d))return .09;
    if(Math.abs(x)<1.1&&z>15.2&&z<=24.15)return -.04-Math.min(.48,Math.max(0,(z-15.8)*.13));
    for(const [cx,front] of [[-13,5.1],[1,-6.13],[13,5.0]]){
      const depth=front-z;
      if(Math.abs(x-cx)<1.18&&depth>0&&depth<1.27)return Math.min(.36,depth*.45);
    }
    let altitude=0;
    for(const [cx,cz,rx,rz,peak] of layout.hills){
      const d2=((x-cx)/rx)**2+((z-cz)/rz)**2;
      if(d2>=1)continue;
      const t=1-Math.sqrt(d2);
      altitude+=peak*t*t*(3-2*t);
    }
    return altitude;
  }
  return {stations,walkable,groundHeight,outdoorRoute,motion,turnToward,create};
})();
