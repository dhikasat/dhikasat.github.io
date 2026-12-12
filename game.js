(() => {
  'use strict';
  const {setText:setWords,setAttribute:setLabel} = globalThis.IslandI18n || {
    setText(node, text){node.textContent=text},
    setAttribute(node, name, text){node.setAttribute(name,text)}
  };
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const places = window.IslandPlay.stations;
  const ids = Object.keys(places);
  const iconPaths = {
    mountain:'M2 18 9.5 5.5l4 6.5 2.8-4.1L22 18H2z M7.5 9l2 2.2 1.9-2',
    map:'M2.5 5.5 9 3l6 2.5L21.5 3v15.5L15 21l-6-2.5L2.5 21z M9 3v15.5 M15 5.5V21',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    passport:'M5 3h13a1 1 0 0 1 1 1v17H5z M8 17h7 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M9 10h6',
    play:'M7 3.8 19.5 12 7 20.2z',controller:'M8 7h8q3 .2 4 3.5l1.2 5.4q.6 4-2.5 2.5L15.5 16h-7l-3.2 2.4q-3.2 1.3-2.5-2.4l1.3-5.5Q5 7 8 7z M8 9.5v4 M6 11.5h4 M16 11h.5 M18 13h.5',
    person:'M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0z M4.5 21v-2a7.5 7.5 0 0 1 15 0v2',
    'rotate-left':'M3.5 8.5A8.3 8.3 0 1 1 5 18 M3.5 4v5h5','rotate-right':'M20.5 8.5A8.3 8.3 0 1 0 19 18 M20.5 4v5h-5',
    camera:'M3 7h4l2-3h6l2 3h4v13H3z M15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0z',
    north:'M12 2 20 21l-8-4.4L4 21z M12 2v14.6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M9 9a3 3 0 1 1 5.6 1.4c-.6 1.1-2.6 1.7-2.6 3.6 M12 17h.01',
    pin:'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0z M14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z',
    x:'M6 6l12 12 M18 6 6 18',app:'M6.5 2.5h11v19h-11z M10 5h4 M11 18.5h2',
    web:'M2 4h20v16H2z M2 8h20 M5 6h1 M8 6h1',data:'M3 3v18h18 M7 16v-5 M12 16V7 M17 16V4',
    gem:'M3 8 7 3h10l4 5-9 13z M3 8h18 M7 3l5 18 5-18',check:'m4 12 5 5L20 6',link:'M13 4h7v7 M20 4l-9 9 M10 6H5v13h13v-5'
  };
  function make(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)setWords(node,text);return node}
  function icon(name){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ui-icon');s.setAttribute('aria-hidden','true');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',iconPaths[name]);s.append(p);return s}
  $$('[data-icon]').forEach(n=>n.append(icon(n.dataset.icon)));
  function button(cls,label,fn){const n=make('button',cls,label);n.type='button';n.addEventListener('click',fn);return n}
  function external(label,url){const n=make('a','primary',label);n.href=url;n.target='_blank';n.rel='noopener noreferrer';n.append(icon('link'));return n}
  const collection=[
    {id:'reloc',room:'app',title:'Reloc',type:'Aplikasi · Lokasi',description:'Aku dan tim mengembangkan Reloc untuk membandingkan calon tempat tinggal lewat waktu perjalanan, fasilitas sekitar, dan risiko lokasi.',contribution:'Aku mengerjakan tampilan risiko di aplikasi iOS. Aku membatasi arsiran zona bahaya pada wilayah pilihan dan menulis pengujian untuk batas itu, sehingga pengguna bisa melihat bagian wilayah yang terdampak.',url:'https://apps.apple.com/id/app/reloc-find-your-home/id6831507075',label:'Buka App Store'},
    {id:'drippy',room:'app',title:'Drippy',type:'Aplikasi · Kopi',description:'Panduan menyeduh drip bag coffee. Timer tuang membantu pengguna mengikuti tahapan seduh dan mencatat konsumsi kafein.',url:'https://apps.apple.com/id/app/drippy-drip-bag-coffee/id6832218804',label:'Buka App Store'},
    {id:'omni',room:'app',title:'OmniFlow',type:'Aplikasi · Produktivitas',description:'Agenda, timer fokus, dan jurnal pribadi dalam satu aplikasi yang bisa dipakai secara offline.',url:'https://apps.apple.com/id/app/omniflow-planner-journal/id6832288270',label:'Buka App Store'},
    {id:'reloc-web',room:'web',title:'Website Reloc',type:'Website · Produk tim',description:'Situs tim memperkenalkan Reloc lewat cerita kehidupan sehari-hari, cuplikan aplikasi, dan eksplorasi kota yang bisa dicoba langsung.',url:'https://reloc.id/',label:'Kunjungi website'},
    {id:'salary',room:'data',title:'Global Data Science Salary Insight',type:'Business Intelligence · Proyek tim',description:'Proyek tim dalam program Studi Independen Kampus Merdeka di Dibimbing.id. Topiknya adalah gaji profesi data global untuk pencari kerja. Karya ini dapat dilihat dalam presentasi portofolio.',url:'https://www.canva.com/design/DAGwniw_ONo/R_bwPVLHgq_odO6gKWakIw/view',label:'Buka presentasi'}
  ];
  const storageKey='dhikasat-pulau-karya-v1';
  function restored(){try{return JSON.parse(localStorage.getItem(storageKey)||'null')||{}}catch{return {}}}
  const stored=restored();
  const adventure=window.IslandAdventure.create(stored.hunt);
  const indoor=adventure.state, hunt=adventure.hunt, stops=window.IslandAdventure.stops;
  const sites=window.IslandActivities.sites,activityHost=$('#activity-board');
  const journal=new Set((Array.isArray(stored.fieldNotes)?stored.fieldNotes:[]).filter(id=>Object.hasOwn(sites,id)));
  const trails=globalThis.ISLAND_MAP.trails||[];
  const trailById=new Map(trails.map(t=>[t.id,t]));
  // Earlier passports saved the lake and ridge under their original route IDs.
  const previousTrailIds=new Map([['batur','danau'],['agung','punggung']]);
  const restoreTrailId=id=>previousTrailIds.get(id)??id;
  const discoveries=new Set((Array.isArray(stored.discoveries)?stored.discoveries:[]).map(restoreTrailId).filter(id=>trailById.has(id)));
  let sluiceOpen=stored.sluiceOpen===true;
  let guide=trailById.get(restoreTrailId(stored.guide?.id))||null;
  const savedDestination=stored.destination;
  let destination=null;
  if(!guide){
    if(ids.includes(savedDestination)||Object.hasOwn(sites,savedDestination))destination=savedDestination;
    else if((savedDestination==='jingga'||savedDestination===undefined)&&hunt.started&&hunt.album.length<stops.length)destination='jingga';
  }
  let waypoint=guide?Math.min(guide.path.length-1,Math.max(0,Math.floor(Number(stored.guide?.waypoint)||0))):0;
  let approach=[],approachStep=0;
  let travelView='walk';
  const regions={
    tengah:{name:'Galeri Tengah',x:0,z:4,games:[]},
    barat:{name:'Pantai Barat',x:-40,z:0,games:['suar','pancing']},
    utara:{name:'Kebun Kopi',x:0,z:-35,games:['seduh']},
    timur:{name:'Tanjung Timur',x:40,z:0,games:['rute','bintang']},
    selatan:{name:'Studio Selatan',x:12,z:29,games:['koneksi']}
  };
  function regionAt(x,z){
    if(z>=20&&x>0&&x<24)return regions.selatan;
    if(x<-24)return regions.barat;
    if(x>24)return regions.timur;
    return z<-19?regions.utara:regions.tengah;
  }
  const regionPins={},galleryPins=[];let routeReadout='',lastChart=0;
  function isPaused(){return panel.open||activityHost.open}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let simTime=0, cameraOpened=0, portrait=null, intent=null;
  let doorGrace=0,greetUntil=0;
  function passage(){
    if(reduced.matches)return;
    $('#doorway').animate([{opacity:.6},{opacity:0}],{duration:290,easing:'ease-out'});
  }
  let resetPending=false;
  let active=false,view='map',orbit=0,tracked=ids.includes(stored.tracked)?stored.tracked:'app',engine=null,timer=0,lastTrigger=null,filter='all';
  let anim=0,previous=0,painted=0,lastAction='',joyX=0,joyZ=0,joyId=null,failed=false;
  const keys=new Set(),rows={},panel=$('#panel'),canvas=$('#map-canvas');
  function save(state){if(resetPending)return;try{localStorage.setItem(storageKey,JSON.stringify({player:state,tracked,hunt,destination,fieldNotes:[...journal],discoveries:[...discoveries],sluiceOpen,guide:guide?{id:guide.id,waypoint}:null}))}catch{}}
  const play=window.IslandPlay.create({initial:stored.player,onChange:save,onEvent:gameEvent});
  const finished=id=>play.state.done.includes(id);
  const next=()=>ids.find(id=>!finished(id))||ids[0];
  if(finished(tracked))tracked=next();
  function notify(text){const t=$('#toast');clearTimeout(timer);setWords(t,text);t.hidden=false;timer=setTimeout(()=>{t.hidden=true},2800)}
  function pauseInput(){keys.clear();joyX=joyZ=0;joyId=null;$('#joystick .joystick-knob').style.transform='';}
  function positionGoal(){
    if(destination==='jingga'){
      const cat=adventure.cat(simTime,play.state);
      const point=cat.ready===false?stops[Math.min(hunt.album.length,stops.length-1)]:cat;
      return {kind:'cat',id:destination,name:'Jingga',x:point.x,z:point.z};
    }
    if(Object.hasOwn(sites,destination)){
      const site=sites[destination];
      return {kind:'activity',id:destination,name:site.name,...site.position};
    }
    if(ids.includes(destination))return {kind:'door',id:destination,name:places[destination].name,...places[destination].door};
    const id=play.state.carried||tracked;
    if(play.state.carried===id||finished(id))return {kind:'door',id,name:places[id].name,...places[id].door};
    return {kind:'shard',id,name:'Fragmen '+places[id].color,...places[id].shard};
  }
  function markDestination(point,kind='ground',id=null){
    intent={x:point.x,z:point.z,kind,id,room:indoor.room};
  }
  function routeTo(point,kind,id=null){
    if(!play.walkTo(point.x,point.z))return false;
    markDestination(point,kind,id);return true;
  }
  function stopGuide(){
    guide=null;waypoint=0;approach=[];approachStep=0;
  }
  function selectDestination(id){
    stopGuide();play.cancelRoute();intent=null;destination=id;
  }
  function planApproach(){
    approach=[];approachStep=0;
    if(!guide)return;
    const [x,z]=guide.path[waypoint];
    if(Math.hypot(x-play.state.x,z-play.state.z)<=3.25)return;
    // Use the same bridges and clearances as walking, even before reaching the signed trail.
    approach=window.IslandPlay.outdoorRoute(play.state,{x,z}).map(p=>[p.x,p.z]);
  }
  function guidePoint(){
    return approach[approachStep]||guide.path[waypoint];
  }
  function advanceGuide(){
    if(!guide||indoor.room||indoor.aiming)return;
    while(approachStep<approach.length){
      const [x,z]=guidePoint();
      if(Math.hypot(x-play.state.x,z-play.state.z)>1.15)return;
      approachStep++;
    }
    while(waypoint<guide.path.length-1){
      const [x,z]=guidePoint();
      const [nx,nz]=guide.path[waypoint+1];
      const reach=Math.min(1.5,Math.max(.42,Math.hypot(nx-x,nz-z)*.48));
      if(Math.hypot(x-play.state.x,z-play.state.z)>reach)break;
      waypoint++;save(play.snapshot());
    }
  }
  function chooseTrail(trail){
    if(!engine||failed)return;
    if(indoor.room)leaveRoom();
    cancelPhoto();selectDestination(null);
    if(!active)begin();
    view=travelView;guide=trail;waypoint=0;
    // Visitors who join a signed trail halfway can continue towards its lookout.
    let nearest=3.25;
    trail.path.forEach(([x,z],i)=>{
      const d=Math.hypot(x-play.state.x,z-play.state.z);
      if(d<nearest){nearest=d;waypoint=i}
    });
    planApproach();advanceGuide();save(play.snapshot());syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function trailMenu(){
    const list=make('div','directory-list');
    for(const t of trails){
      const entry=travelButton('directory-entry',null,()=>chooseTrail(t));
      const words=make('span');
      words.append(make('strong','',t.name),make('small','',t.clue));
      entry.append(words,make('span','route-arrow',discoveries.has(t.id)?'✓':'↗'));list.append(entry);
    }
    show('Peta pulau','Jalur jalan kaki',[list]);
  }
  function begin(){
    if(!engine||failed)return;
    if(indoor.room){if(indoor.focus!==null){closeExhibit();return}adventure.approachDisplay(0);return}
    if(indoor.aiming){shoot();return}
    if(active){
      if(guide){trailMenu();return}
      if(destination==='jingga'){approachCat();return}
      const goal=positionGoal();
      if(routeTo(goal,goal.kind,goal.id)){
        syncUI();notify('Mengikuti jalur menuju '+goal.name+'.');
        canvas.focus({preventScroll:true});
      }
      return;
    }
    active=true;view=travelView;planApproach();document.body.classList.add('playing');syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function stationChoice(id){
    if(!engine||failed)return;
    loadExtra(id).catch(()=>{}); // Walking gives the selected gallery a head start.
    if(indoor.room)leaveRoom();
    cancelPhoto();
    selectDestination(id);tracked=id;save(play.snapshot());
    if(!active)begin();
    if(routeTo(places[id].door,'door',id))notify('Berjalan masuk ke '+places[id].name+'.');
    view=travelView;syncUI();canvas.focus({preventScroll:true});
  }
  function activityChoice(id){
    if(!engine||failed)return;
    if(indoor.room)leaveRoom();cancelPhoto();
    if(!active)begin();
    selectDestination(id);save(play.snapshot());view=travelView;const site=sites[id];
    if(Math.hypot(play.state.x-site.position.x,play.state.z-site.position.z)<1.7){openActivity(id);return}
    if(!routeTo(site.position,'activity',id)){syncUI();notify('Jalur ke tempat ini belum ditemukan. Ketuk jalan terdekat, lalu pilih kembali tujuanmu.');return}
    syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function openActivity(id){
    selectDestination(null);save(play.snapshot());pauseInput();
    $('#route-strip').hidden=true;$('#interact').hidden=true;
    window.IslandActivities.open(id,{host:activityHost,onComplete:won=>{
      journal.add(won);save(play.snapshot());
    },onProject:project=>openPortfolio('#karya/'+project),onClose:()=>{
      previous=0;syncUI();canvas.focus({preventScroll:true});restartLoop();
    }});
  }
  function directory(region){
    const list=make('div','directory-list');
    for(const [key,area] of Object.entries(regions)){
      if(region&&key!==region)continue;
      const group=make('section','directory-group');
      if(!region)group.append(make('h3','',area.name));
      const add=(name,description,action,played=false)=>{
        const entry=travelButton('directory-entry',null,action);
        const t=make('span');t.append(make('strong','',name),make('small','',description));
        entry.append(t,make('span','route-arrow',played?'✓':'↗'));group.append(entry);
      };
      if(key==='tengah'){
        for(const id of ids)add(places[id].name,collection.filter(w=>w.room===id).map(w=>w.title).join(' · '),()=>stationChoice(id),finished(id));
        add('Safari foto Jingga','Potret Jingga di tiga lokasi sekitar galeri.',startHunt,hunt.album.length===3);
      }else for(const id of area.games){const site=sites[id];add(site.name,site.description,()=>activityChoice(id),journal.has(id))}
      for(const t of trails)if(t.region===key)add(t.name,t.clue,()=>chooseTrail(t),discoveries.has(t.id));
      list.append(group);
    }
    const body=[list];if(region)body.push(button('soft','Semua tujuan',()=>directory()));
    show('Peta pulau',region?regions[region].name:'Pilih tujuan',body);
  }
  function openMap(){
    if(indoor.room)leaveRoom();cancelPhoto();view='map';syncUI();restartLoop();
  }
  function roomWorks(){return collection.filter(p=>p.room===indoor.room)}
  function enterRoom(id){
    if(!engine.hasModel(id)){
      intent=null;play.cancelRoute();pauseInput();
      const message=make('p','dlg-copy','Menyiapkan ruangan 3D…');
      show('Galeri',places[id].name,[message,button('soft','Kembali ke peta',()=>panel.close())]);
      const stillWaiting=()=>panel.open&&message.isConnected;
      loadExtra(id).then(()=>{
        if(!stillWaiting())return;
        lastTrigger=canvas;panel.close();enterRoom(id);
      }).catch(()=>{
        if(!stillWaiting())return;
        show('Galeri',places[id].name,[
          make('p','dlg-copy','Ruangan belum berhasil dimuat. Coba lagi atau lihat karya di koleksi.'),
          button('primary','Coba lagi',()=>enterRoom(id)),button('soft','Buka koleksi karya',catalog)
        ]);
      });
      return;
    }
    selectDestination(null);save(play.snapshot());pauseInput();adventure.enter(id);passage();doorGrace=.42;
    $('#gallery-pins').replaceChildren();galleryPins.length=0;
    roomWorks().forEach((p,i)=>{
      const pin=button('pos-pin gallery-pin',p.title,()=>adventure.approachDisplay(i));
      setLabel(pin,'aria-label','Dekati pajangan '+p.title);$('#gallery-pins').append(pin);galleryPins.push(pin);
    });
    syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function leaveRoom(){
    intent=null;adventure.leave();passage();doorGrace=.6;play.state.heading=0;$('#exhibit-card').hidden=true;$('#gallery-pins').replaceChildren();galleryPins.length=0;
    pauseInput();view=travelView;syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function inspect(index){
    const p=roomWorks()[index];if(!p)return;
    indoor.focus=index;indoor.moving=false;pauseInput();
    setWords($('#exhibit-type'),p.type);setWords($('#exhibit-title'),p.title);setWords($('#exhibit-copy'),p.description);
    $('#exhibit-actions').replaceChildren(portfolioLink('primary','Lihat detail karya','#karya/'+p.id),button('soft','Kembali ke ruangan',closeExhibit));
    $('#exhibit-card').hidden=false;$('#exhibit-title').focus({preventScroll:true});syncUI();
  }
  function closeExhibit(){
    indoor.focus=null;$('#exhibit-card').hidden=true;canvas.focus({preventScroll:true});syncUI();
  }
  function startHunt(){
    if(!engine||failed)return;
    if(hunt.album.length===stops.length){album();return}
    if(indoor.room)leaveRoom();if(!active)begin();
    selectDestination('jingga');adventure.start();view=travelView;
    save(play.snapshot());syncUI();
    if(!indoor.aiming)approachCat();
  }
  function album(){
    const grid=make('div','photo-grid');stops.forEach((spot,i)=>{
      const f=make('figure'),photo=hunt.album[i];
      if(photo){const img=make('img');img.src=photo;setLabel(img,'alt','Jingga '+spot.title.toLowerCase());f.append(img)}
      else f.append(make('span','waiting',i<hunt.album.length?'Foto tercatat':'Belum ditemukan'));
      f.append(make('figcaption','',i<hunt.album.length?spot.title:'Potret '+(i+1)));grid.append(f);
    });
    const complete=hunt.album.length===stops.length;
    const actions=make('div','dlg-actions');
    actions.append(complete?button('primary','Kembali bermain',closePanel):
      travelButton('primary',hunt.started?'Lihat petunjuk':'Mulai safari',startHunt));
    show('Safari foto Jingga','Album penjelajah',[make('p','dlg-copy',complete?'Ketiga potret Jingga sudah terkumpul.':hunt.album.length+' dari 3 potret terkumpul.'),grid,actions]);
  }
  function greet(){
    intent=null;play.cancelRoute();greetUntil=simTime+1.4;
    const cat=adventure.cat(simTime,play.state);
    if(Math.hypot(play.state.x-cat.x,play.state.z-cat.z)>.35)
      play.state.heading=Math.atan2(cat.x-play.state.x,cat.z-play.state.z);
  }
  function visitCat(){
    if(hunt.album.length<stops.length){startHunt();return}
    if(!active)begin();
    selectDestination('jingga');approachCat();
  }
  function approachCat(){
    const cat=adventure.cat(simTime,play.state);
    if(Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<2.45&&cat.ready!==false){
      if(hunt.album.length===stops.length)greet();else aim();
      return;
    }
    if(routeTo(positionGoal(),'cat','jingga'))notify('Menghampiri Jingga.');
    else notify('Jalur ke tempat ini belum ditemukan. Ketuk jalan terdekat, lalu pilih kembali tujuanmu.');
    syncUI();canvas.focus({preventScroll:true});
  }
  function aim(){
    if(!adventure.beginPhoto(play.state,simTime))return;
    intent=null;portrait={...adventure.cat(simTime,play.state)};cameraOpened=simTime;play.cancelRoute();pauseInput();syncUI();$('#shutter').focus({preventScroll:true});
  }
  function cancelPhoto(){indoor.aiming=false;portrait=null}
  function shoot(){
    if(!indoor.aiming||simTime-cameraOpened<.35)return;
    const value=adventure.meter(simTime-cameraOpened,reduced.matches);
    if(value<.3||value>.7){notify('Belum fokus. Coba lagi saat jarum menyentuh warna hijau.');return}
    let photo='';
    try{
      engine.draw(simTime);
      const c=make('canvas');c.width=300;c.height=200;
      const w=Math.min(canvas.width,canvas.height*1.5),h=w/1.5;
      c.getContext('2d').drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,300,200);
      photo=c.toDataURL('image/jpeg',.72);
    }catch{}
    if(!adventure.shoot(value,photo))return;
    if(hunt.album.length===stops.length)destination=null;
    cancelPhoto();save(play.snapshot());syncUI();canvas.focus({preventScroll:true});
    if(hunt.album.length===stops.length)album();else notify('Potret tersimpan. '+stops[hunt.album.length].clue);
  }
  function syncUI(){
    const state=play.state,n=state.done.length;
    setWords($('#route-count'),n+' / 3');
    const passportTotal=ids.length+Object.keys(sites).length+1;
    const stamps=n+journal.size+Number(hunt.album.length===stops.length);
    setWords($('#header-count'),stamps+'/'+passportTotal);
    setWords($('#mode-label'),view==='map'?'Peta pulau':'Kamera penjelajah');
    const viewName={map:'Peta',walk:'Mata',follow:'Ikuti'}[view];
    const viewNext={map:'pandangan mata',walk:'kamera pengikut',follow:'peta pulau'}[view];
    setWords($('#view-word'),viewName);
    setLabel($('#view-switch'),'aria-label','Kamera '+viewName+'. Ganti ke '+viewNext);
    setLabel($('#view-switch'),'title','Ganti ke '+viewNext);
    $('#trail-button').hidden=!trails.length||failed;
    setWords($('#start span'),active?(n===3?'Kembali ke pos pilihan':'Berjalan ke tujuan'):(stored.player?'Lanjut bermain':'Mulai bermain'));
    if(active){const id=state.carried||tracked;setWords($('#lead'),n===3?'Tiga stempel galeri terkumpul. Pilih kawasan untuk melanjutkan perjalanan.':state.carried?'Antar fragmen '+places[id].color+' ke '+places[id].name+'.':'Cari fragmen '+places[id].color+' untuk '+places[id].name+'.');}
    setWords($('#instruction'),active?(matchMedia('(pointer:coarse)').matches?'Ketuk tanah untuk berjalan.':'Klik tanah atau gunakan WASD.'):'Pilih bangunan atau nama pos untuk masuk.');
    setWords($('#foot-state'),active?(state.carried?'Membawa fragmen '+places[state.carried].color:'Menjelajahi pulau'):'Pulau Karya');
    setWords($('#foot-controls'),matchMedia('(pointer:coarse)').matches?'Stik sentuh · Gerak  /  Ketuk · Interaksi':'WASD / panah · Gerak    E · Interaksi');
    $('#joystick').hidden=!active||!matchMedia('(pointer:coarse)').matches;
    for(const id of ids){const r=rows[id];r.button.classList.toggle('tracked',id===(state.carried||tracked));setWords(r.status,finished(id)?'Stempel didapat':state.carried===id?'Sedang dibawa':'Fragmen '+places[id].color);r.button.setAttribute('aria-pressed',String(id===(state.carried||tracked)));}
    $('#north').style.transform='rotate('+(-(orbit+.14))+'rad)';
    const inside=!!indoor.room,photo=indoor.aiming;
    document.body.classList.toggle('indoors',inside);document.body.classList.toggle('photographing',photo);
    $('#room-exit').hidden=!inside;$('#photo-panel').hidden=!photo;$('#finder').hidden=!photo;
    if(photo)$('#shutter').disabled=simTime-cameraOpened<.35;
    setWords($('#album-count'),hunt.album.length+'/3');
    setWords($('#hunt-button span'),hunt.album.length===3?'Sahabat Jingga':hunt.started?'Petunjuk Jingga':'Safari foto Jingga');
    if(inside){
      setWords($('#mode-label'),places[indoor.room].name);
      setWords($('#start span'),indoor.focus===null?'Dekati pajangan pertama':'Kembali ke ruangan');
      setWords($('#lead'),'Di dalam '+places[indoor.room].name+'. '+roomWorks().map(p=>p.title).join(' · '));
      setWords($('#instruction'),'Dekati pajangan atau ketuk namanya.');
      setWords($('#foot-state'),'Galeri / '+places[indoor.room].name);
    }else if(photo){setWords($('#start span'),'Jepret Jingga');setWords($('#mode-label'),'Kamera safari');setWords($('#instruction'),'Jepret saat jarum berada di tengah.')}
    else if(active&&destination==='jingga'){
      setWords($('#start span'),'Hampiri Jingga');
      setWords($('#lead'),hunt.album.length<stops.length?stops[hunt.album.length].clue:'Ketiga potret Jingga sudah terkumpul.');
    }
    if(!inside&&!photo&&view==='map'){
      setWords($('#mode-label'),'Peta pulau');
      setWords($('#instruction'),'Pilih kawasan untuk melihat galeri atau permainan.');
    }else if(!inside&&!photo&&active){
      setWords($('#mode-label'),regionAt(state.x,state.z).name);
    }
    if(!inside&&!photo&&view==='walk'){
      setWords($('#instruction'),matchMedia('(pointer:coarse)').matches?'Stik untuk jalan · geser untuk menoleh':'WASD untuk jalan · seret untuk menoleh');
    }
    if(active&&!inside&&!photo&&guide){
      setWords($('#lead'),guide.clue);
      setWords($('#start span'),'Ganti jalur');
      $('#trail-button').hidden=true;
    }
    if(active&&!inside&&!photo&&Object.hasOwn(sites,destination)){
      setWords($('#lead'),sites[destination].description);setWords($('#start span'),'Berjalan ke tujuan');
    }
    if(active&&!inside&&!photo&&ids.includes(destination)){
      setWords($('#lead'),'Berjalan masuk ke '+places[destination].name+'.');setWords($('#start span'),'Berjalan ke tujuan');
    }
    if(inside||photo){
      $('#joystick').hidden=indoor.focus!==null||photo||!matchMedia('(pointer:coarse)').matches;
      $('#trail-button').hidden=true;
    }
    $('#instruction').hidden=inside&&indoor.focus!==null;
    if(!engine||failed)setWords($('#start span'),failed?'Peta belum siap':'Membuka peta 3D…');
    lastAction='';contextAction();
  }
  function currentAction(){
    if(!active||isPaused()||indoor.aiming||indoor.focus!==null)return null;
    if(indoor.room){
      const i=adventure.closest();
      if(i!==null)return {type:'exhibit',id:i,label:'Lihat '+roomWorks()[i].title};
      if(Math.abs(indoor.x)<1.2&&indoor.z>3.32)return {type:'exit',id:indoor.room,label:'Keluar pos'};
      return null;
    }
    for(const t of trails){
      const [x,z]=t.position;
      const nearSpot=Math.hypot(play.state.x-x,play.state.z-z)<=1.85;
      const atGate=t.id==='subak'&&Math.hypot(play.state.x+28.5,play.state.z-2.7)<=1.72;
      const atShore=t.id==='danau'&&Math.hypot(play.state.x-14,play.state.z+35.6)<=5.1;
      if(nearSpot||atGate||atShore){
        const label=t.id==='subak'?(sluiceOpen?'Tutup pintu air':'Buka pintu air'):
          discoveries.has(t.id)?'Baca catatan':'Catat '+t.name;
        return {type:'discovery',id:t.id,label};
      }
    }
    for(const [id,site] of Object.entries(sites)){
      if(Math.hypot(play.state.x-site.position.x,play.state.z-site.position.z)<=1.75)
        return {type:'activity',id,label:site.name};
    }
    const target=play.target();
    if(target&&placeDoor(target))return target.type==='deliver'?{...target,label:'Serahkan & masuk'}:{type:'enter',id:target.id,label:'Masuk pos'};
    const cat=adventure.cat(simTime,play.state);
    if(target?.type==='collect'&&target.d<.85)return target;
    if(cat.ready!==false&&hunt.album.length===stops.length&&Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<2.55)return {type:'greet',id:'jingga',label:'Sapa Jingga'};
    if(cat.ready!==false&&hunt.album.length<stops.length&&Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<2.55)
      return {type:'cat',id:'jingga',label:hunt.started?'Bidik Jingga':'Mulai safari Jingga'};
    if(!target&&adventure.canCall(play.state))return {type:'call',id:'jingga',label:'Panggil Jingga'};
    return target;
  }
  function placeDoor(target){
    const door=places[target.id]?.door;return door&&target.x===door.x&&target.z===door.z;
  }
  function contextAction(){
    $('#toy-play').hidden=!active||!engine?.hasModel('toy')||isPaused()||view==='map'||!adventure.canRoll(play.state);
    const a=currentAction(),code=a?a.type+a.id:'away';if(lastAction===code)return;lastAction=code;
    $('#interact').hidden=!a;if(a)setWords($('#act-word'),a.label);
  }
  function rollToy(){
    if(!active||!engine?.hasModel('toy')||isPaused()||view==='map'||!adventure.rollToy(play.state,simTime))return;
    engine.watchCat();
    intent=null;play.cancelRoute();notify('Jingga mengejar ikan kain.');contextAction();
    canvas.focus({preventScroll:true});
  }
  function interact(){
    if(indoor.aiming){shoot();return}
    const a=currentAction();if(!a)return;
    if(a.type==='discovery'){
      const t=trailById.get(a.id);
      intent=null;play.cancelRoute();discoveries.add(t.id);
      if(guide?.id===t.id)stopGuide();
      if(t.id==='subak')sluiceOpen=!sluiceOpen;
      save(play.snapshot());syncUI();
      if(t.id==='subak')notify(sluiceOpen?'Pintu air terbuka. Catatan subak tersimpan.':'Pintu air tertutup.');
      else show('Catatan lapangan',t.name,[make('p','dlg-copy',t.note),button('primary','Lanjut berjalan',()=>panel.close())]);
      return;
    }
    if(a.type==='activity'){openActivity(a.id);return}
    if(a.type==='exit'){leaveRoom();return}
    intent=null;
    if(a.type==='enter'||a.type==='deliver'){
      const door=places[a.id].door;
      if(Math.hypot(play.state.x-door.x,play.state.z-door.z)>.24){routeTo(door,'door',a.id);return}
      if(a.type==='deliver')play.interact();else enterRoom(a.id);return;
    }
    if(a.type==='exhibit'){inspect(a.id);return}
    if(a.type==='call'){
      if(adventure.callCat(play.state,simTime)){
        engine.watchCat(3.2);
        play.cancelRoute();notify('Jingga mendengarmu dan mulai mendekat.');contextAction();
      }
      return;
    }
    if(a.type==='greet'){greet();return}
    if(a.type==='cat'){startHunt();return}
    play.cancelRoute();play.interact();
  }
  function gameEvent(event){
    if(event.type==='collect'){tracked=event.id;selectDestination(null);}
    if(event.type==='deliver'){tracked=next();selectDestination(null);}
    save(play.snapshot());syncUI();
    if(event.type==='deliver'||event.type==='inspect'){enterRoom(event.id);notify(event.message);return}
    notify(event.message);
  }
  function travelButton(cls,label,travel){
    const control=button(cls,label,()=>{
      lastTrigger=canvas;panel.close();travel();
    });
    control.dataset.requiresMap='';
    return control;
  }
  function show(kicker,heading,nodes){
    if(!panel.open)lastTrigger=document.activeElement;
    pauseInput();setWords($('#dialog-kicker'),kicker);
    const title=make('h2','dlg-title',heading);title.id='dialog-title';title.tabIndex=-1;
    $('#dialog-content').replaceChildren(title,...nodes);
    if(panel.querySelector('[data-requires-map]')){
      const status=make('p','dlg-copy');
      status.id='travel-status';status.setAttribute('role','status');
      title.after(status);
      syncTravelControls(!!engine&&!failed);
    }
    if(!panel.open)panel.showModal();
    title.focus({preventScroll:true});panel.scrollTop=0;
  }
  function row(label,desc,room,end,b){
    const mark=make('span','mark'),text=make('span');
    b.style.setProperty('--mark','var(--'+room+')');mark.append(icon(room));text.append(make('strong','',label),make('small','',desc));b.append(mark,text,make('span','end',end));return b;
  }
  function portfolioLink(cls,label,hash){
    const link=make('a',cls,label);
    link.href=hash;
    link.addEventListener('click',event=>{
      if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();openPortfolio(hash);
    });
    return link;
  }
  function works(list){
    const out=make('div','book-list');
    for(const p of list)out.append(row(p.title,p.type,p.room,'Detail',portfolioLink('book-item',null,'#karya/'+p.id)));
    return out;
  }
  function detail(p){
    const content=make('div','project-content');
    const copy=make('div','project-copy');
    content.append(copy);
    copy.append(make('p','dlg-copy',p.description));
    if(p.contribution)copy.append(make('h3','journal-heading','Bagian yang kukerjakan'),make('p','dlg-copy',p.contribution));
    if(p.id==='reloc'){
      const figure=make('figure','work-figure'),image=make('img','work-screenshot');
      image.width=920;image.height=2000;
      image.src=window.PULAU_RELOC_SCREEN || 'reloc-compare.webp';
      setLabel(image,'alt','Layar iOS Reloc dengan dua wilayah yang dibandingkan.');
      figure.append(image,make('figcaption','','Perbandingan wilayah di aplikasi Reloc.'));
      content.append(figure);
    }
    const actions=make('div','dlg-actions');
    actions.append(external(p.label,p.url));
    if(history.state?.portfolioFrom==='#koleksi'){
      actions.append(button('soft','Kembali ke koleksi',()=>history.back()));
    }else if(history.state?.portfolioDepth){
      actions.append(button('soft','Kembali bermain',closePanel));
    }else{
      actions.append(portfolioLink('soft','Koleksi karya','#koleksi'));
    }
    copy.append(actions);
    show(p.type,p.title,[content]);
  }
  function renderCatalog(){
    const bar=make('div','filters');
    for(const [id,label] of [['all','Semua'],['app','Aplikasi'],['web','Web'],['data','Data']]){
      const b=button('',label,()=>{filter=id;renderCatalog();$('#dialog-content .filters [aria-pressed="true"]').focus()});b.setAttribute('aria-pressed',String(filter===id));bar.append(b);
    }
    show('Portofolio Andhika Satria','Koleksi karya',[bar,works(collection.filter(p=>filter==='all'||p.room===filter))]);
  }
  let portfolioVisible=false;
  function renderPortfolio(){
    const project=collection.find(item=>'#karya/'+item.id===location.hash);
    if(project||location.hash==='#koleksi'){
      portfolioVisible=true;
      if(activityHost.open)activityHost.close();
      if(project)detail(project);else renderCatalog();
    }else if(portfolioVisible){
      portfolioVisible=false;
      if(panel.open)panel.close();
    }
  }
  function openPortfolio(hash){
    if(location.hash!==hash){
      // A pasted project link has no in-game history entry to go back to.
      const depth=portfolioVisible?history.state?.portfolioDepth:0;
      history.pushState({portfolioDepth:Number.isInteger(depth)?depth+1:null,portfolioFrom:location.hash},'',hash);
    }
    renderPortfolio();
  }
  function closePanel(){
    if(!portfolioVisible){panel.close();return}
    const depth=history.state?.portfolioDepth;
    if(depth){history.go(-depth);return}
    history.replaceState(null,'','#peta');
    renderPortfolio();
  }
  function catalog(){openPortfolio('#koleksi')}
  function passport(){
    const list=make('div','book-list');
    for(const id of ids){
      const progress=finished(id)?'Stempel didapat':'Antar fragmen '+places[id].color;
      list.append(row(places[id].name,progress,id,'Kunjungi',travelButton('book-item',null,()=>stationChoice(id))));
    }
    const field=make('div','journal-lines');
    for(const [id,site] of Object.entries(sites)){
      const line=travelButton('journal-entry',null,()=>activityChoice(id));
      line.append(make('span','',site.name),make('span','',journal.has(id)?'Selesai ✓':'Kunjungi ↗'));field.append(line);
    }
    const notes=make('div','field-notes');
    for(const t of trails){
      const entry=make('section');
      entry.append(make('strong','',t.name),make('p','',discoveries.has(t.id)?t.note:t.clue));
      if(!discoveries.has(t.id))entry.append(travelButton('soft','Ikuti jalur',()=>chooseTrail(t)));
      notes.append(entry);
    }
    const a=make('div','dlg-actions');a.append(button('soft','Mulai ulang ekspedisi',confirmReset));
    const count=play.state.done.length;
    const photos=button('journal-entry',null,album);
    photos.append(make('span','','Safari foto Jingga'),make('span','',hunt.album.length+'/'+stops.length+' foto'));
    show('Pulau Karya','Paspor penjelajah',[make('h3','journal-heading','Galeri · '+count+'/'+ids.length),list,make('h3','journal-heading','Permainan · '+journal.size+'/'+Object.keys(sites).length),field,make('h3','journal-heading','Lencana Sahabat Jingga'),photos,make('h3','journal-heading','Catatan lapangan · '+discoveries.size+'/'+trails.length),notes,a]);
  }
  function confirmReset(){
    const a=make('div','dlg-actions');
    a.append(button('soft','Batal',passport),button('primary','Hapus progres lokal',()=>{resetPending=true;try{localStorage.removeItem(storageKey)}catch{}location.reload()}));
    show('Progres permainan','Ulangi dari awal?',[make('p','dlg-copy','Karakter kembali ke dermaga. Stempel, foto Jingga, dan hasil permainan di browser ini akan dihapus.'),a]);
  }
  function help(){
    const ul=make('ul','keys');
    for(const s of ['Gerakkan karakter dengan WASD, tombol panah, atau stik sentuh. Kamu juga bisa mengetuk tanah untuk berjalan ke sana.','Dekati fragmen di atas baki. Tekan E atau tombol Ambil fragmen. Kamu bisa membawa satu fragmen sekali jalan.','Semua pintu galeri dapat dimasuki sejak awal. Tekan E di pintu, lalu dekati karya di dalam. Mengantar fragmen sewarna juga memberimu stempel.', 'Pilih Safari foto Jingga, ikuti petunjuk, dan dekati kucing. Bidik lalu jepret ketika jarum berada di bidang hijau.','Geser peta ke samping untuk memutar kamera. Ketuk bangunan untuk berjalan masuk, atau jalan sendiri melewati pintunya. Di dalam galeri, ketuk nama pajangan untuk menghampirinya.'])ul.append(make('li','',s));
    ul.append(make('li','','Pilih kawasan pada peta, lalu pilih tempat yang ingin dikunjungi. Ketuk peta kecil untuk melihat seluruh pulau.'));
    ul.append(make('li','','Di dekat Jingga, dekati ikan kain. Tekan F atau pilih Gulirkan mainan untuk mengajaknya bermain.'),
      make('li','','Di kamera Mata, geser untuk melihat sekeliling. Q dan R menoleh ke kiri dan kanan, Page Up dan Page Down menengadah dan menunduk. Tombol kamera beralih antara Mata, Ikuti, dan Peta.'),
      make('li','','Pilih Jalur jalan kaki. Ikuti penunjuk ke patok berikutnya atau ambil jalan sendiri. Dekati lokasi lalu tekan E untuk mencatatnya di Paspor.'));
    const controls=make('div','dlg-actions');
    if(!indoor.room&&!indoor.aiming&&engine){
      ul.append(make('li','','Cubit dengan dua jari untuk mengubah jarak kamera. Di laptop, fokuskan peta lalu gunakan roda tetikus atau tombol + dan −.'));
      for(const [label,factor] of [['Perbesar peta',.8],['Perkecil peta',1.25]]){
        controls.append(button('soft',label,()=>{engine.zoom(factor);lastTrigger=canvas;panel.close()}));
      }
    }
    controls.append(button('primary','Mengerti',()=>panel.close()));
    show('Panduan penjelajah','Cara bermain',[ul,controls]);
  }
  function profile(){
    const actions=make('div','dlg-actions profile-links');
    actions.append(
      external('Portofolio',$('#portfolio-site').href),
      external('CV','https://drive.google.com/file/d/1IJ3klv9w085SubFYjaJHruE1tAw74U24/view?usp=sharing'),
      external('LinkedIn','https://www.linkedin.com/in/dhikasat/')
    );
    show('Tentang pembuat karya','Andhika Satria Pangestu',[
      make('p','dlg-copy','Aku mengembangkan aplikasi iOS dengan Swift dan SwiftUI. Bersama tim Reloc, aku membantu orang membandingkan tempat tinggal. Aku terbuka untuk posisi iOS Engineer, termasuk kerja remote.'),
      actions
    ]);
  }
  function toggleView(){if(!engine)return;if(!active){begin();return}view={walk:'follow',follow:'map',map:'walk'}[view];if(view!=='map')travelView=view;syncUI();restartLoop()}
  function turnCamera(delta){
    if(view==='walk')engine?.look(delta,0);else orbit+=delta;
    syncUI();restartLoop();
  }
  const actions={map:openMap,trails:trailMenu,directory:()=>directory(),catalog,passport,help,profile,close:closePanel,view:toggleView,'turn-left':()=>turnCamera(-Math.PI/8),'turn-right':()=>turnCamera(Math.PI/8)};
  $$('[data-action]').forEach(b=>b.addEventListener('click',()=>actions[b.dataset.action]()));
  const leaders=make('canvas');
  leaders.setAttribute('aria-hidden','true');
  Object.assign(leaders.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
  $('#island-pins').hidden=true;
  $('#island-pins').append(leaders);
  for(const [id,area] of Object.entries(regions)){
    const b=button('island-pin',area.name,()=>directory(id));
    b.dataset.region=id;
    b.setAttribute('aria-haspopup','dialog');
    setLabel(b,'aria-label',area.name+' · pilih tujuan');$('#island-pins').append(b);regionPins[id]=b;
  }
  $('#route-stop').addEventListener('click',()=>{selectDestination(null);save(play.snapshot());syncUI();canvas.focus({preventScroll:true})});
  $('#mini-chart').addEventListener('click',openMap);
  $('#start').addEventListener('click',begin);
  $('#interact').addEventListener('click',interact);
  $('#toy-play').addEventListener('click',rollToy);
  $('#room-exit').addEventListener('click',leaveRoom);$('#hunt-button').addEventListener('click',startHunt);
  $('#cat-pin').addEventListener('click',visitCat);
  $('#album-button').addEventListener('click',album);$('#shutter').addEventListener('click',shoot);
  $('#camera-close').addEventListener('click',()=>{cancelPhoto();syncUI();canvas.focus({preventScroll:true})});
  panel.addEventListener('close',()=>{
    if(isPaused())return;
    previous=0;syncUI();
    if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});
    restartLoop();
  });
  panel.addEventListener('cancel',event=>{if(portfolioVisible){event.preventDefault();closePanel()}});
  panel.addEventListener('click',e=>{const r=panel.getBoundingClientRect();if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closePanel()});
  window.addEventListener('hashchange',renderPortfolio);
  renderPortfolio();
  for(const id of ids){
    const b=button('station-row',null,()=>stationChoice(id));b.style.setProperty('--mark','var(--'+id+')');
    const mark=make('span','route-mark');mark.append(icon(id));const lab=make('span'),status=make('small');lab.append(make('strong','',places[id].name),status);b.append(mark,lab,make('span','status-dot'));$('#station-list').append(b);rows[id]={button:b,status};
  }
  const stick=$('#joystick'),knob=stick.firstElementChild;
  function joystickInput(e){const r=stick.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/28,z=(e.clientY-r.top-r.height/2)/28,len=Math.max(1,Math.hypot(x,z));joyX=x/len;joyZ=-z/len;knob.style.transform='translate('+joyX*21+'px,'+(-joyZ*21)+'px)'}
  stick.addEventListener('pointerdown',e=>{if(joyId!==null)return;joyId=e.pointerId;stick.setPointerCapture(e.pointerId);joystickInput(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joystickInput(e)});
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(evt,e=>{if(e.pointerId===joyId){joyId=null;joyX=joyZ=0;knob.style.transform=''}});
  const moveKeys=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
  window.addEventListener('keydown',e=>{
    if(isPaused()||e.altKey||e.ctrlKey||e.metaKey)return;
    if(document.activeElement===canvas&&engine&&!indoor.room&&!indoor.aiming&&['+','=','-','−'].includes(e.key)){
      e.preventDefault();engine.zoom(e.key==='+'||e.key==='='?.8:1.25);return;
    }
    if(!active)return;
    if(e.code==='Escape'){if(indoor.aiming){cancelPhoto();syncUI()}else if(indoor.focus!==null)closeExhibit();else if(indoor.room)leaveRoom();return}
    if(document.activeElement!==canvas)return;
    if(view==='walk'&&!indoor.room&&!indoor.aiming&&['KeyQ','KeyR','PageUp','PageDown'].includes(e.code)){
      e.preventDefault();keys.add(e.code);return;
    }
    if(moveKeys.has(e.code)){e.preventDefault();keys.add(e.code);return}
    if(e.code==='KeyF'&&!e.repeat&&!$('#toy-play').hidden){e.preventDefault();rollToy();return}
    if(e.code==='KeyE'&&!e.repeat){e.preventDefault();interact()}
  });
  canvas.addEventListener('blur',()=>keys.clear());
  window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',pauseInput);
  // Reading a shared project or opening the portfolio does not start an expedition.
  function saveSession(){if(active)save(play.snapshot())}
  window.addEventListener('pagehide',saveSession);
  function assignPos(n,pt,enabled){n.hidden=!enabled||!pt.visible||pt.x<.045||pt.x>.955||pt.y<.07||pt.y>.93;if(!n.hidden){n.style.left=(100*pt.x)+'%';n.style.top=(100*pt.y)+'%'}}
  function updateRouteReadout(){
    const trackedRoute=intent&&!indoor.room&&!indoor.aiming&&['door','shard','activity','cat'].includes(intent.kind);
    const strip=$('#route-strip');
    const guiding=guide&&active&&!indoor.room&&!indoor.aiming&&!activityHost.open;
    strip.hidden=(!trackedRoute&&!guiding)||activityHost.open;
    if(strip.hidden){routeReadout='';return}
    if(intent?.waitingForCat){
      if(routeReadout!=='waiting'){
        routeReadout='waiting';
        setWords($('#route-name'),'Jingga sedang menyusul…');
        setWords($('#route-metres'),'');
      }
      return;
    }
    if(guiding){
      advanceGuide();
      const [x,z]=guidePoint();
      const dx=x-play.state.x,dz=z-play.state.z,m=Math.ceil(Math.hypot(dx,dz));
      const dir=['U','TL','T','TG','S','BD','B','BL'][(8+Math.round(Math.atan2(dx,-dz)*4/Math.PI))%8];
      const marker=approachStep<approach.length?'Ke jalur':waypoint===guide.path.length-1?'Tujuan':'Patok '+(waypoint+1);
      const label=guide.id+'/'+marker+'/'+m+'/'+dir;
      if(label!==routeReadout){
        routeReadout=label;
        setWords($('#route-name'),guide.name);
        setWords($('#route-metres'),marker+' · '+dir+' '+m+' m');
      }
      return;
    }
    const name=intent.kind==='activity'?sites[intent.id].name:intent.kind==='door'?places[intent.id].name:
      intent.kind==='shard'?'Fragmen '+places[intent.id].color:'Jingga';
    const metres=Math.ceil(play.distanceLeft());
    const label=name+' '+metres;if(label===routeReadout)return;routeReadout=label;
    setWords($('#route-name'),name);setWords($('#route-metres'),metres+' m');
  }
  function drawChart(){
    const c=$('#mini-chart canvas'),g=c.getContext('2d');if(!g)return;
    const map=globalThis.ISLAND_MAP;
    // Keep north at the top. The same coastline, lake, and stream paths shape the 3D terrain.
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
    const scale=Math.min(c.width/140,c.height/98);
    g.setTransform(scale,0,0,scale,c.width/2,c.height/2+5*scale);
    const path=points=>{
      g.beginPath();g.moveTo(points[0][0],points[0][1]);
      for(let i=1;i<points.length;i++)g.lineTo(points[i][0],points[i][1]);
    };
    path(map.coast);g.closePath();g.fillStyle='#bfcb9e';g.fill();
    g.strokeStyle='#ead7aa';g.lineWidth=1.45;g.stroke();
    g.fillStyle='#486f66';g.strokeStyle='#486f66';g.lineWidth=1.05;
    for(const river of map.rivers){path(river.path);g.stroke()}
    const [lx,lz,rx,rz]=map.lake;g.beginPath();g.ellipse(lx,lz,rx,rz,0,0,2*Math.PI);g.fill();
    g.fillStyle='#5e6852';
    for(const area of Object.values(regions)){g.beginPath();g.arc(area.x,area.z,1.5,0,2*Math.PI);g.fill()}
    if(guide){
      if(approachStep<approach.length){
        path([[play.state.x,play.state.z],...approach.slice(approachStep)]);g.strokeStyle='#914329';g.lineWidth=1.4;g.stroke();
      }
      path(guide.path);g.strokeStyle='#914329';g.lineWidth=1.7;g.stroke();
      const [x,z]=guidePoint();g.beginPath();g.arc(x,z,2.5,0,Math.PI*2);
      g.fillStyle='#fff1d0';g.fill();g.stroke();
    }
    if(intent){
      g.beginPath();g.moveTo(play.state.x,play.state.z);
      for(const point of play.routeAhead())g.lineTo(point.x,point.z);
      g.lineWidth=1.65;g.strokeStyle='#843d26';g.stroke();
      g.beginPath();g.arc(intent.x,intent.z,2.9,0,Math.PI*2);g.stroke();
    }
    const ahead=engine.axes().forward;
    const facing=view==='walk'?Math.atan2(ahead.x,ahead.z):play.state.heading;
    g.translate(play.state.x,play.state.z);g.rotate(-facing);
    g.beginPath();g.moveTo(0,4);g.lineTo(-2.9,-2.7);g.lineTo(2.9,-2.7);g.closePath();
    g.fillStyle='#252c25';g.fill();g.lineWidth=1;g.strokeStyle='#fff8dd';g.stroke();
  }
  // Reserve each label's touch area and choose the closest clear position.
  // Projection changes with zoom and orbit, even when the viewport stays the same size.
  let lastPinFrame='';
  function placeRegionPins(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    const anchors=Object.entries(regions).map(([id,area])=>{
      const p=engine.project(area.x,window.IslandPlay.groundHeight(area.x,area.z)+3,area.z);
      return {id,x:Math.round(p.x*width),y:Math.round(p.y*height)};
    });
    const frameKey=[document.documentElement.lang,width,height,...anchors.map(p=>p.x+','+p.y)].join('/');
    if(frameKey===lastPinFrame)return;
    lastPinFrame=frameKey;
    const placed=[];
    const clamp=(n,lo,hi)=>Math.min(Math.max(n,lo),hi);
    const dpr=Math.min(window.devicePixelRatio||1,2);
    if(leaders.width!==Math.round(width*dpr)||leaders.height!==Math.round(height*dpr)){
      leaders.width=Math.round(width*dpr);leaders.height=Math.round(height*dpr);
    }
    const ink=leaders.getContext('2d');
    if(ink){
      ink.setTransform(dpr,0,0,dpr,0,0);ink.clearRect(0,0,width,height);
      ink.strokeStyle='#426050';ink.lineWidth=1;ink.beginPath();
    }
    for(const anchor of anchors){
      const pin=regionPins[anchor.id];pin.hidden=false;
      const w=pin.offsetWidth,h=pin.offsetHeight;
      const minX=7+w/2,maxX=width-7-w/2,minY=52+h,maxY=height-48;
      const x0=clamp(anchor.x,minX,maxX),y0=clamp(anchor.y,minY,maxY);
      // Candidate edges include the invisible hit areas above and beside each button.
      const xs=[x0],ys=[y0];
      for(const b of placed){
        xs.push(b.x-(w+b.w)/2-9,b.x+(w+b.w)/2+9);
        ys.push(b.y-b.h-25,b.y+h+25);
      }
      let left=x0,top=y0,best=Infinity;
      for(const x of xs)for(const y of ys){
        if(x<minX||x>maxX||y<minY||y>maxY)continue;
        const cost=(x-x0)**2+(y-y0)**2;
        if(cost>=best||placed.some(b=>Math.abs(x-b.x)<(w+b.w)/2+8&&y+12>b.y-b.h-12&&y-h-12<b.y+12))continue;
        left=x;top=y;best=cost;
      }
      pin.style.left=left+'px';pin.style.top=top+'px';
      placed.push({x:left,y:top,w,h});
      const shifted=Math.hypot(left-anchor.x,top-anchor.y)>9;
      pin.toggleAttribute('data-shifted',shifted);
      if(shifted&&ink){
        ink.moveTo(left,top-h/2);
        ink.lineTo(clamp(anchor.x,3,width-3),clamp(anchor.y+8,3,height-3));
      }
    }
    ink?.stroke();
  }
  function placeLabels(){
    const cat=adventure.cat(simTime,play.state);
    const visibleCat=active&&!indoor.room&&!indoor.aiming&&cat.ready!==false&&Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<5;
    assignPos($('#cat-pin'),engine.project(cat.x,engine.footing(cat.x,cat.z)+.49,cat.z),visibleCat);
    const overview=!indoor.room&&!indoor.aiming&&view==='map';
    $('#island-pins').hidden=!overview;
    if(overview)placeRegionPins();
    if(active&&!indoor.room&&!indoor.aiming&&!overview){
      const name=regionAt(play.state.x,play.state.z).name;
      setWords($('#mode-label'),name);
    }
    $('#mini-chart').hidden=!active||!!indoor.room||indoor.aiming||overview;
    if(!$('#mini-chart').hidden&&(simTime-lastChart>.15||lastChart===0)){drawChart();lastChart=simTime;}
    updateRouteReadout();

    $('#gallery-pins').hidden=!indoor.room||indoor.focus!==null;
    if(indoor.room||indoor.aiming){
      $('#goal-tag').hidden=true;
      if(indoor.room&&indoor.focus===null)galleryPins.forEach((pin,i)=>assignPos(pin,engine.project(window.IslandAdventure.displays[indoor.room][i],3.7,-2.6),true));
      return;
    }
    const tag=$('#goal-tag');
    if(guide){
      const [x,z]=guidePoint();
      assignPos(tag,engine.project(x,window.IslandPlay.groundHeight(x,z)+1.2,z),active&&!overview);
      const name=approachStep<approach.length?'Ke jalur':waypoint===guide.path.length-1?guide.name:'Patok '+(waypoint+1);
      setWords(tag,name);
      return;
    }
    const g=positionGoal();
    const height=engine.footing(g.x,g.z)+(g.kind==='cat'?.65:g.kind==='door'?1.25:2.15);
    const show=active&&(destination||!finished(g.id))&&(g.kind!=='cat'||$('#cat-pin').hidden);
    assignPos(tag,engine.project(g.x,height,g.z),show);
    setWords(tag,g.kind==='door'&&g.id===play.state.carried?'Antar di sini':g.name);
  }
  function syncTravelControls(ready){
    const status=$('#travel-status');
    if(!status)return;
    for(const control of panel.querySelectorAll('[data-requires-map]'))control.disabled=!ready;
    status.hidden=ready;
    if(!ready)setWords(status,$('#loading').hidden?'Peta belum siap':'Membuka peta 3D…');
  }
  function enableWorldControls(ready){
    for(const control of $$('#start,.directory-open,#trail-button,#hunt-button,.station-row,.map-tools button'))control.disabled=!ready;
    syncTravelControls(ready);
  }
  function onError(message,retry=false){
    failed=true;
    for(const selector of ['#trail-button','#island-pins','#mini-chart','#loading','#cat-pin','#goal-tag','.hud-top','.hud-bottom'])$(selector).hidden=true;
    enableWorldControls(false);
    $('#compat').hidden=false;$('#retry-map').hidden=!retry;
    setWords($('#compat-detail'),message);setWords($('#start span'),'Peta belum siap');
  }
  function frame(ms){
    anim=0;if(!engine||failed||document.hidden||isPaused())return;
    const dt=previous?Math.min((ms-previous)/1000,.08):0;previous=ms;
    simTime+=dt;doorGrace=Math.max(0,doorGrace-dt);
    if(active&&!indoor.aiming&&indoor.focus===null){
      if(view==='walk'&&!indoor.room){
        const yaw=Number(keys.has('KeyR'))-Number(keys.has('KeyQ'));
        const pitch=Number(keys.has('PageUp'))-Number(keys.has('PageDown'));
        if(yaw||pitch)engine.look(yaw*dt*1.6,pitch*dt*1.1);
      }
      const a=engine.axes();
      const side=joyX+Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
      const front=joyZ+Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
      const dx=side*a.right.x+front*a.forward.x,dz=side*a.right.z+front*a.forward.z;
      if(intent&&Math.hypot(side,front)>.035){intent=null;syncUI()}
      if(indoor.room){const found=adventure.move(dt,dx,dz);if(found!==null)inspect(found)}
      else play.move(dt,dx,dz);
      if(!doorGrace&&Math.hypot(side,front)>.2){
        if(indoor.room&&dz>.45&&indoor.z>=3.45&&Math.abs(indoor.x)<1.05)leaveRoom();
        else if(!indoor.room&&dz<-.45){
          const entry=ids.find(id=>Math.abs(play.state.x-places[id].door.x)<.72&&Math.abs(play.state.z-places[id].door.z)<.36);
          if(entry){if(play.state.carried===entry)play.interact();else enterRoom(entry)}
        }
      }
      if(intent){
        const actor=indoor.room?indoor:play.state;
        if(Math.hypot(actor.x-intent.x,actor.z-intent.z)<.2){
          const dest=intent;intent=null;
          if(dest.kind==='activity'){openActivity(dest.id);return}
          if(dest.kind==='door'){if(play.state.carried===dest.id)play.interact();else enterRoom(dest.id)}
          else if(dest.kind==='cat'){
            if(!adventure.cat(simTime,play.state).ready){
              dest.waitingForCat=true;
              intent=dest;
            }else if(hunt.album.length===stops.length)greet();
            else aim();
          }
        }
      }
      contextAction();
    }
    if(ms-painted>=1000/(active?32:16)||painted===0){
      const actor=indoor.room?indoor:play.state,cat=portrait||adventure.cat(simTime,play.state);
      if(adventure.takeCatch()&&!indoor.room)notify('Sudah tertangkap. Gulirkan lagi untuk bermain.');
      engine.setState({...play.state,x:actor.x,z:actor.z,heading:actor.heading,moving:actor.moving&&!indoor.aiming,
        sluiceOpen,y:indoor.room?(Math.abs(actor.x)<4.15&&actor.z>-.27&&actor.z<2.37?.047:0):engine.footing(actor.x,actor.z),view,orbit,room:indoor.room,focusExhibit:indoor.focus,
        speed:actor.speed||0,gait:actor.gait||0,cat,toys:stops.map((_,i)=>adventure.toy(simTime,i)),photoTarget:portrait,destination:intent,greeting:greetUntil>simTime?Math.sin(Math.PI*(greetUntil-simTime)/1.4):0});
      engine.draw(simTime);
      if(view==='walk'&&!indoor.room&&!indoor.aiming){
        const f=engine.axes().forward;
        $('#north').style.transform='rotate('+(-Math.atan2(f.x,-f.z))+'rad)';
      }
      placeLabels();painted=ms;
      if(indoor.aiming){
        $('#shutter').disabled=simTime-cameraOpened<.35;
        $('#needle').style.left=(100*adventure.meter(simTime-cameraOpened,reduced.matches))+'%';
      }
    }
    anim=requestAnimationFrame(frame);
  }
  function restartLoop(){if(!anim&&!document.hidden&&!isPaused()&&!failed&&engine)anim=requestAnimationFrame(frame)}
  document.addEventListener('visibilitychange',()=>{previous=0;pauseInput();if(document.hidden){saveSession();if(anim)cancelAnimationFrame(anim);anim=0}else restartLoop()});
  async function model(id,signal){
    const encoded=id==='world'?window.PULAU_GLB:window.PULAU_EXTRAS?.[id];
    if(encoded)return Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer;
    const result=await fetch('./'+id+'.glb',{signal});
    if(!result.ok)throw Error('Model gagal dimuat: '+id);
    return result.arrayBuffer();
  }
  const pendingModels=new Map();
  function loadExtra(id){
    if(engine.hasModel(id))return Promise.resolve();
    if(!pendingModels.has(id)){
      const request=model(id).then(source=>{
        engine.installModel(id,source);
        if(window.PULAU_EXTRAS)delete window.PULAU_EXTRAS[id];
      }).finally(()=>pendingModels.delete(id));
      pendingModels.set(id,request);
    }
    return pendingModels.get(id);
  }
  async function mount(){
    $('#compat').hidden=true;$('#loading').hidden=false;enableWorldControls(false);
    setWords($('#start span'),'Membuka peta 3D…');
    const gl=window.IslandEngine.createContext(canvas);
    if(!gl){onError('Perangkat ini memerlukan WebGL untuk memainkan Pulau Karya.');return}
    const names=['cat','player','gem-app','gem-web','gem-data'];
    const controller=new AbortController();
    let asset,entries;
    try{
      [asset,entries]=await Promise.all([
        model('world',controller.signal),
        Promise.all(names.map(async id=>[id,await model(id,controller.signal)]))
      ]);
    }catch{
      controller.abort();
      onError('Unduhan peta terhenti. Periksa koneksimu, lalu coba lagi.',true);return;
    }
    engine=window.IslandEngine.mount(canvas,{gl,asset,extras:Object.fromEntries(entries),onError:()=>onError('Browser kesulitan menampilkan peta. Muat ulang halaman untuk mencoba kembali.'),onOrbit:delta=>{if(!indoor.room&&!indoor.aiming){orbit+=delta;$('#north').style.transform='rotate('+(-(orbit+.14))+'rad)';restartLoop()}},onPick:(x,z,hit)=>{
      if(!active)begin();if(indoor.focus!==null||indoor.aiming)return;
      if(hit?.kind==='sample'){
        const stands=globalThis.ISLAND_MAP.samples.stands;
        const id=ids.reduce((best,key)=>Math.hypot(x-stands[key][0],z-stands[key][1])<
          Math.hypot(x-stands[best][0],z-stands[best][1])?key:best);
        if(finished(id)||play.state.carried===id){notify('Baki ini sudah kosong.');return}
        const action=currentAction();
        if(action?.type==='collect'&&action.id===id)interact();
        else routeTo(places[id].shard,'shard',id);
        return;
      }
      if(hit?.kind==='landmark'){
        const action=currentAction();
        if(action?.type==='discovery'&&action.id===hit.id)interact();
        else chooseTrail(trailById.get(hit.id));
        return;
      }
      if(hit?.kind==='activity'){activityChoice(hit.id);return}
      if(hit?.kind==='door'){stationChoice(hit.id);return}
      if(hit?.kind==='exhibit'){adventure.approachDisplay(hit.id);return}
      if(indoor.room){
        const i=window.IslandAdventure.displays[indoor.room].findIndex(u=>Math.abs(x-u)<1.2&&z<-1.8);
        if(i>=0){adventure.approachDisplay(i);return}
        adventure.walk(x,z);markDestination({x:Math.max(-5.42,Math.min(5.42,x)),z:Math.max(-1.62,Math.min(3.55,z))});return;
      }
      const id=ids.find(k=>{const a=places[k].bounds;return x>a[0]-.25&&x<a[1]+.25&&z>a[2]-.25&&z<a[3]+.25||Math.hypot(x-places[k].door.x,z-places[k].door.z)<1.05});
      if(id){stationChoice(id);return}
      if(!routeTo({x,z},'ground'))notify('Pilih tanah yang dapat dilalui.');
    }});
    delete window.PULAU_GLB;
    if(window.PULAU_EXTRAS)for(const id of names)delete window.PULAU_EXTRAS[id];
    failed=false;enableWorldControls(true);$('.hud-top').hidden=false;$('.hud-bottom').hidden=false;
    $('#loading').hidden=true;syncUI();placeLabels();restartLoop();
    loadExtra('toy').catch(()=>{});
  }
  function openWorld(){
    mount().catch(err=>{
      console.error(err);
      onError('Browser kesulitan menampilkan peta. Muat ulang halaman untuk mencoba kembali.');
    });
  }
  $('#retry-map').addEventListener('click',openWorld);
  window.addEventListener('online',()=>{if(engine&&!failed)loadExtra('toy').catch(()=>{})});
  syncUI();
  // A shared project URL can be read without downloading the island.
  if(portfolioVisible){
    enableWorldControls(false);
    panel.addEventListener('close',openWorld,{once:true});
  }else openWorld();
})();
