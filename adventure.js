// Local coordinates use metres. The outdoor player remains at the door during a visit.
window.IslandAdventure = (() => {
  'use strict';
  const displays={app:[-4,0,4],web:[0],data:[0]};
  const stops=[
    {x:-5.6,z:8.5,title:'Di jalan dermaga',clue:'Jingga bermain di padang rumput antara titik awal dan fragmen jingga.'},
    {x:-7.5,z:-6,title:'Di belakang bengkel',clue:'Susuri sisi barat Bengkel Web. Cari mainan ikan di dekat kebun.'},
    {x:7.5,z:-5.4,title:'Di jalur observatorium',clue:'Dari Bengkel Web, ikuti jalan ke arah Observatorium Data. Jingga menunggu di rumput sebelah timur bengkel.'}
  ];
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  function create(saved={}){
    const album=Array.isArray(saved?.album)?Array.from(saved.album.slice(0,stops.length),p=>typeof p==='string'&&p.startsWith('data:image/jpeg;base64,')?p:''):[];
    const hunt={started:!!saved?.started||album.length>0,album};
    const state={room:null,focus:null,x:0,z:3,heading:Math.PI,moving:false,aiming:false};
    const nav=window.IslandPlay;
    const inside=(_from,p)=>p.x>=-5.42&&p.x<=5.42&&p.z>=-1.62&&p.z<=3.55;
    const walker=nav.motion(state,{pace:2.35,acceleration:8.6,braking:11.4,turnRate:7,stride:1.5,clear:inside});
    let approach=null;
    function enter(room){
      if(!Object.hasOwn(displays,room))return false;
      walker.halt();
      Object.assign(state,{room,focus:null,x:0,z:3,heading:Math.PI,gait:0,aiming:false});
      approach=null;return true;
    }
    function leave(){walker.halt();state.room=null;state.focus=null;approach=null;}
    function walk(x,z){
      if(!state.room||!Number.isFinite(x)||!Number.isFinite(z))return;
      walker.follow([{x:clamp(x,-5.42,5.42),z:clamp(z,-1.62,3.55)}]);approach=null;
    }
    function approachDisplay(index){
      const x=displays[state.room]?.[index];
      if(x===undefined)return;
      walk(x,-1.35);approach=index;
    }
    function closest(){
      if(!state.room)return null;
      const index=displays[state.room].findIndex(x=>Math.hypot(x-state.x,-1.45-state.z)<1.65);
      return index<0?null:index;
    }
    function move(dt,dx=0,dz=0){
      if(!state.room||state.focus!==null){walker.halt();return null;}
      if(Math.hypot(dx,dz)>.035)approach=null;
      walker.step(dt,dx,dz);
      if(approach!==null&&!walker.hasRoute()){
        walker.halt();
        state.heading=nav.turnToward(state.heading,Math.PI,Math.max(0,dt)*7);
        const alignment=Math.atan2(Math.sin(Math.PI-state.heading),Math.cos(Math.PI-state.heading));
        if(Math.abs(alignment)<.015){const found=approach;approach=null;return found;}
      }
      return null;
    }

    // One cat keeps its world position between portraits. It walks from meadow to meadow,
    // pauses to watch a visitor and follows a short scent trail when nobody is nearby.
    const stageIndex=()=>Math.min(album.length,stops.length-1);
    let site=stageIndex(),clock=null,restUntil=1.9,patrolStep=0,interested=false;
    const jingga={x:stops[site].x,z:stops[site].z,heading:.37,ready:true};
    const paws=nav.motion(jingga,{pace:1.60,acceleration:3.5,braking:5,turnRate:5.3,stride:.50});
    const scents=[[.71,.29],[-.36,.59],[-.64,-.35],[.29,-.62]];
    const fish=stops.map(spot=>({x:spot.x+.7,z:spot.z+.18,y:0,roll:0,yaw:0}));
    let rolling=null,playing=null,caught=false;
    function followCat(point){
      const path=nav.outdoorRoute(jingga,point);
      if(path.length)paws.follow(path);
      return path.length>0;
    }
    function toy(time,index=site){
      const item=fish[index];
      if(!rolling||rolling.site!==index)return {...item};
      const t=clamp((time-rolling.start)/.85,0,1),ease=1-(1-t)**2;
      return {...item,x:rolling.from.x+(item.x-rolling.from.x)*ease,z:rolling.from.z+(item.z-rolling.from.z)*ease,
        y:.065*Math.abs(Math.sin(t*2*Math.PI))*(1-t),roll:.55*Math.sin(t*4*Math.PI)*(1-t)};
    }
    function canRoll(visitor){
      return !!visitor&&!state.room&&!state.aiming&&jingga.ready&&!playing&&
        Math.hypot(visitor.x-fish[site].x,visitor.z-fish[site].z)<=1.6&&
        Math.hypot(jingga.x-fish[site].x,jingga.z-fish[site].z)<6;
    }
    function rollToy(visitor,time){
      if(!canRoll(visitor))return false;
      const from={...fish[site]},dx=from.x-visitor.x,dz=from.z-visitor.z;
      const direction=Math.hypot(dx,dz)>.1?Math.atan2(dx,dz):visitor.heading||0;
      // Check the whole roll, including the space for the cat to catch up.
      for(const turn of [0,.6,-.6,1.2,-1.2,Math.PI]){
        const angle=direction+turn,x=Math.sin(angle),z=Math.cos(angle);
        let reach=0;
        for(let step=1;step<=12;step++){
          const d=step*.18;
          if(!nav.walkable(from.x+d*x,from.z+d*z))break;
          if(Math.hypot(from.x+d*x-stops[site].x,from.z+d*z-stops[site].z)>4.4)break;
          reach=d;
        }
        if(reach<.9)continue;
        const end={x:from.x+x*reach,z:from.z+z*reach};
        const dist=Math.hypot(end.x-jingga.x,end.z-jingga.z);
        if(dist<.45)continue;
        const stand={x:end.x-(end.x-jingga.x)/dist*.21,z:end.z-(end.z-jingga.z)/dist*.21};
        if(!followCat(stand))continue;
        Object.assign(fish[site],end,{yaw:angle-Math.PI/2});
        rolling={site,from,start:time};playing='chase';interested=false;caught=false;
        return true;
      }
      return false;
    }
    function canCall(visitor){
      if(!visitor||state.room||state.aiming||!jingga.ready||playing)return false;
      const distance=Math.hypot(visitor.x-jingga.x,visitor.z-jingga.z);
      return distance>2.55&&distance<=6;
    }
    function callCat(visitor,time){
      if(!canCall(visitor))return false;
      const dx=visitor.x-jingga.x,dz=visitor.z-jingga.z,distance=Math.hypot(dx,dz);
      if(!followCat({x:visitor.x-dx/distance*.95,z:visitor.z-dz/distance*.95}))return false;
      playing='approach';restUntil=time+2;return true;
    }
    function takeCatch(){const result=caught;caught=false;return result}
    function cat(time,visitor){
      const dt=clock===null?0:clamp(time-clock,0,.12);
      clock=time;
      const wanted=stageIndex(),spot=stops[wanted];
      if(site!==wanted){
        site=wanted;jingga.ready=false;interested=false;restUntil=time+.55;
        playing=null;rolling=null;caught=false;jingga.nuzzle=0;
        paws.halt();
      }
      if(dt===0||state.aiming)return {...jingga};
      if(rolling&&time>=rolling.start+.85)rolling=null;
      if(playing){
        if(playing==='paw'){
          const t=clamp(1-(restUntil-time)/1.05,0,1);
          jingga.nuzzle=Math.sin(t*Math.PI);
          if(t>=1){playing=null;jingga.nuzzle=0;restUntil=time+2.5}
        }else{
          paws.step(dt);
          if(!paws.hasRoute()){
            if(playing==='chase'){
              const item=fish[site];jingga.heading=Math.atan2(item.x-jingga.x,item.z-jingga.z);
              playing='paw';restUntil=time+1.05;caught=true;
            }else{playing=null;interested=true;restUntil=time+2}
          }
        }
        return {...jingga};
      }
      if(!jingga.ready){
        if(time>=restUntil&&!paws.hasRoute())followCat(spot);
        paws.step(dt);
        if(!paws.hasRoute()&&Math.hypot(jingga.x-spot.x,jingga.z-spot.z)<.12){
          jingga.ready=true;restUntil=time+1.2;
        }
        return {...jingga};
      }
      const vx=(visitor?.x??Infinity)-jingga.x,vz=(visitor?.z??Infinity)-jingga.z;
      const near=Math.hypot(vx,vz);
      if(near<2.8&&!state.room){
        if(!interested){
          paws.halt();interested=true;
          const reach=Math.min(.65,Math.max(0,near-1.55));
          if(reach>.12){
            const towards={x:jingga.x+vx/near*reach,z:jingga.z+vz/near*reach};
            if(Math.hypot(towards.x-spot.x,towards.z-spot.z)<1.4)followCat(towards);
          }
        }
        paws.step(dt);
        if(!paws.hasRoute()&&near>.05)jingga.heading=nav.turnToward(jingga.heading,Math.atan2(vx,vz),dt*3.9);
        restUntil=time+1.8;
      }else{
        interested=false;
        if(!paws.hasRoute()&&time>=restUntil){
          const [x,z]=scents[patrolStep++%scents.length];
          followCat({x:spot.x+x,z:spot.z+z});restUntil=time+3.4+(patrolStep%3)*.55;
        }
        paws.step(dt);
      }
      return {...jingga};
    }
    function start(){hunt.started=true;}
    function beginPhoto(player,time){
      if(state.room||!hunt.started||album.length===stops.length)return false;
      const p=cat(time,player);if(!p.ready||site!==stageIndex()||Math.hypot(player.x-p.x,player.z-p.z)>2.6)return false;
      paws.halt();state.aiming=true;return true;
    }
    function meter(seconds,reduced=false){return reduced?.5:.5+.47*Math.sin(seconds*2.65);}
    function shoot(value,image){
      if(!state.aiming||!Number.isFinite(value)||value<.3||value>.7)return false;
      album.push(image||'');state.aiming=false;return true;
    }
    return {state,hunt,enter,leave,walk,approachDisplay,closest,move,cat,canCall,callCat,canRoll,rollToy,toy,takeCatch,start,beginPhoto,meter,shoot};
  }
  return {create,displays,stops};
})();
