// The state machines are independent of the field instruments that display them.
(function(root){
  'use strict';
  const {setText:setWords,setAttribute:setLabel} = globalThis.IslandI18n || {
    setText(node, text){node.textContent=text},
    setAttribute(node, name, text){node.setAttribute(name,text)}
  };
  const sites={
    suar:{name:'Sandi mercusuar',shortName:'Sandi suar',label:'Baca sinyal',place:'Pantai Barat · Mercusuar',position:{x:-42,z:-1.6},color:'#f2b27a',description:'Perhatikan urutan kilatan tiga lampu di mercusuar, lalu kirim sinyal yang sama.'},
    pancing:{name:'Pancing pasang',shortName:'Pancing',label:'Pasang kail',place:'Pantai Barat · Dermaga',position:{x:-37,z:7.8},color:'#88cfcd',description:'Tunggu pelampung tenggelam. Gulung senar perlahan saat ikan mendekati dermaga.'},
    seduh:{name:'Seduh Drippy',shortName:'Seduh kopi',label:'Mulai seduh',project:'drippy',projectLabel:'Lihat aplikasi Drippy',place:'Kebun Kopi · Kedai',position:{x:0,z:-34.4},color:'#dcac84',description:'Di kedai kebun, timbang setiap tuangan air untuk menyeduh satu cangkir kopi.'},
    rute:{name:'Rute Reloc',shortName:'Rute Reloc',label:'Susun rute',project:'reloc',projectLabel:'Lihat aplikasi Reloc',place:'Tanjung Timur · Meja peta',position:{x:37,z:-1.6},color:'#99c69b',description:'Pada meja peta, cari jalan dari rumah ke kantor lewat simpang yang terbuka.'},
    bintang:{name:'Atlas bintang',shortName:'Atlas bintang',label:'Bidik rasi',place:'Tanjung Timur · Teleskop',position:{x:45,z:5.2},color:'#c0b0df',description:'Arahkan teleskop di ujung tanjung hingga bintang terlihat seperti pola di atlas.'},
    koneksi:{name:'Uji koneksi',shortName:'Uji koneksi',label:'Uji Wi-Fi',place:'Studio Selatan · Meja kerja',position:{x:12,z:29},color:'#a5c7b1',description:'Ukur jeda Wi-Fi di meja kerja. Pilih kanal dan waktu kirim untuk demo tim Reloc.'}
  };
  const choose=(list,random)=>list[Math.min(list.length-1,Math.floor(random()*list.length))];
  function signal(random=Math.random){
    const s={round:1,pattern:[],index:0,phase:'ready'};
    function newLamp(){
      let n=Math.floor(random()*3);
      if(s.pattern.at(-1)===n)n=(n+1+Math.floor(random()*2))%3;
      s.pattern.push(n);
    }
    for(let i=0;i<3;i++)newLamp();
    s.listen=()=>{if(['won','lost'].includes(s.phase))return;s.index=0;s.phase='listen'};
    s.answer=()=>{if(s.phase==='listen'){s.phase='answer';s.index=0}};
    s.choose=n=>{
      if(s.phase!=='answer')return 'wait';
      if(s.pattern[s.index]!==n)return s.phase='lost';
      if(++s.index<s.pattern.length)return 'next';
      if(s.round===3)return s.phase='won';
      s.round++;newLamp();s.phase='ready';return 'round';
    };
    return s;
  }
  function fishing(random=Math.random){
    const s={phase:'wait',time:0,biteAt:1.5+random()*1.4,tension:38,distance:9,stress:0};
    s.hook=()=>{
      if(s.phase==='wait')return 'early';
      if(s.phase!=='bite')return s.phase;
      s.phase='fish';s.time=0;return 'hooked';
    };
    s.tick=(seconds,pull=false)=>{
      if(!Number.isFinite(seconds)||seconds<=0)return;
      if(s.phase==='wait'){
        s.time+=seconds;
        if(s.time>=s.biteAt){s.phase='bite';s.time=0}
        return;
      }
      if(s.phase!=='fish')return;
      const dt=Math.min(seconds,.4);s.time+=dt;
      const tug=Math.sin(s.time*2.4)*3;
      s.tension=Math.max(0,Math.min(100,s.tension+((pull?25:-14)+tug)*dt));
      if(s.tension>=27&&s.tension<=76){
        s.distance=Math.max(0,s.distance-dt*(pull?2:.50));s.stress=Math.max(0,s.stress-dt);
      }else{
        s.stress+=dt;s.distance=Math.min(9,s.distance+dt*.12);
      }
      if(s.stress>2.2)s.phase='lost';else if(s.distance<=.01)s.phase='won';
    };
    return s;
  }
  function brew(random=Math.random){
    const targets=choose([[30,90,150],[35,105,175],[40,120,200]],random);
    const b={targets,dose:targets[2]/(targets[2]===175?17.5:targets[2]===200?16:15),stage:0,volume:0,phase:'brew'};
    b.target=()=>targets[b.stage];
    b.pour=amount=>{
      if(b.phase!=='brew'||![5,10,25].includes(amount)||b.volume>targets[2]+25)return false;
      b.volume+=amount;return true;
    };
    b.check=()=>{
      if(b.phase!=='brew')return b.phase;
      if(b.volume<b.target())return 'short';
      if(b.volume>b.target())return b.phase='lost';
      if(b.stage===2)return b.phase='won';
      b.stage++;return 'next';
    };
    return b;
  }
  const roads=[
    {start:15,end:4,closed:[1,6,7,13]},
    {start:19,end:0,closed:[2,6,12,13]},
    {start:16,end:9,closed:[1,6,13,18]}
  ];
  function route(random=Math.random){
    const map=choose(roads,random),r={start:map.start,end:map.end,blocked:[...map.closed],trail:[map.start],phase:'walk'};
    const adjacent=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))===1;
    r.at=()=>r.trail.at(-1);r.steps=()=>r.trail.length-1;
    r.solution=()=>{
      const queue=[[r.start]],seen=new Set([r.start]);
      for(let i=0;i<queue.length;i++){
        const path=queue[i],a=path.at(-1);
        if(a===r.end)return path;
        for(let b=0;b<20;b++)if(adjacent(a,b)&&!seen.has(b)&&!r.blocked.includes(b)){
          seen.add(b);queue.push([...path,b]);
        }
      }
      return [];
    };
    r.budget=r.solution().length-1;
    r.move=n=>{
      if(r.phase!=='walk')return 'wait';
      if(!Number.isInteger(n)||n<0||n>19||r.blocked.includes(n))return 'blocked';
      if(!adjacent(r.at(),n))return 'far';
      r.trail.push(n);
      if(n===r.end)return r.phase='won';
      if(r.steps()>=r.budget)return r.phase='lost';
      return 'step';
    };
    r.undo=()=>{if(r.phase!=='walk'||r.trail.length===1)return false;r.trail.pop();return true};
    return r;
  }
  const stars=[
    {x:13,y:19},{x:45,y:14},{x:81,y:21},{x:29,y:46},
    {x:65,y:49},{x:13,y:78},{x:45,y:82},{x:85,y:80}
  ];
  const plates=[
    {name:'Kapal layar',order:[5,0,1,4,6]}, {name:'Burung laut',order:[0,3,1,4,2]},
    {name:'Mata kail',order:[1,2,7,6,3]}
  ];
  function sky(random=Math.random){
    const plate=choose(plates,random),s={name:plate.name,order:plate.order,stars,index:0,misses:0,phase:'sky'};
    s.choose=n=>{
      if(s.phase!=='sky')return 'wait';
      if(n!==s.order[s.index]){s.misses++;return s.misses===3?s.phase='lost':'miss'}
      return ++s.index===s.order.length?s.phase='won':'next';
    };
    return s;
  }
  const channels=[1,6,11];
  const packets=[
    {name:'Pesan ke tim',verb:'Kirim pesan',slots:2,limit:80},
    {name:'Panggilan suara',verb:'Hubungkan suara',slots:3,limit:65},
    {name:'Demo layar Reloc',verb:'Bagikan layar',slots:3,limit:45}
  ];
  function connection(random=Math.random){
    const state={stage:0,phase:'scan',scanned:new Set(),misses:0};
    function prepare(){
      const job=packets[state.stage];
      state.job=job;
      state.scanned.clear();
      state.readings=channels.map(()=>Array.from({length:6},()=>Math.round(job.limit*(.65+random()*1.35))));
      // Reserve one quiet stretch even when every other sample is congested.
      const row=choose(state.readings,random),start=Math.floor(random()*(7-job.slots));
      for(let i=0;i<job.slots;i++)row[start+i]=Math.round(job.limit*(.45+.42*random()));
    }
    state.scan=channel=>{
      if(state.phase!=='scan'||!Number.isInteger(channel)||!channels.includes(channel))return null;
      state.scanned.add(channel);
      return state.readings[channels.indexOf(channel)].slice();
    };
    state.send=(channel,slot)=>{
      if(state.phase!=='scan'||!state.scanned.has(channel))return 'unscanned';
      const {slots,limit}=state.job;
      if(!Number.isInteger(slot)||slot<0||slot+slots>6)return 'range';
      const sample=state.readings[channels.indexOf(channel)].slice(slot,slot+slots);
      if(sample.some(ms=>ms>limit)){
        state.misses++;
        if(state.misses>=3)return state.phase='lost';
        return 'late';
      }
      if(state.stage===packets.length-1)return state.phase='won';
      state.stage++;prepare();return 'next';
    };
    prepare();return state;
  }
  const rules={signal,fishing,brew,route,sky,connection};
  const element=(tag,cls='',words)=>{const node=document.createElement(tag);node.className=cls;if(words!==undefined)setWords(node,words);return node};
  const mountButton=(parent,text,fn,cls='')=>{
    const b=element('button',cls,text);b.type='button';b.addEventListener('click',fn);parent.append(b);return b;
  };
  function diagram(parent,ratio,render){
    const c=element('canvas','ac-diagram');c.setAttribute('aria-hidden','true');c.width=720;c.height=Math.round(720*ratio);
    parent.append(c);const ctx=c.getContext('2d');
    return (...args)=>{if(!ctx)return;ctx.save();ctx.clearRect(0,0,c.width,c.height);ctx.scale(c.width/100,c.height/100);render(ctx,...args);ctx.restore()};
  }
  function line(ctx,points,color,width=1){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  }
  function rect(ctx,x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
  function circle(ctx,x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
  function polygon(ctx,points,color){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  const sessions=new WeakMap();
  function open(id,{host,onComplete=()=>{},onClose=()=>{},onProject}){
    if(!Object.hasOwn(sites,id)||!host)throw Error('Pos permainan tidak ditemukan.');
    sessions.get(host)?.close();
    const site=sites[id],previous=document.activeElement;
    let closed=false,cleanup=()=>{};
    const lifetime=new AbortController();
    const top=element('header','ac-head'),info=element('div','ac-titles');
    const location=element('div','ac-port',site.place),heading=element('h2','ac-title',site.name);heading.id='activity-name';heading.tabIndex=-1;
    info.append(location,heading);top.append(info);
    if(globalThis.IslandI18n)top.append(globalThis.IslandI18n.dialogSwitch());
    const exit=mountButton(top,'×',()=>close(),'ac-close');setLabel(exit,'aria-label','Kembali ke peta');
    const content=element('section','ac-main');
    host.classList.add('field-activity');host.dataset.activity=id;
    host.setAttribute('aria-labelledby',heading.id);host.replaceChildren(top,content);
    function close(){
      if(closed)return;closed=true;lifetime.abort();cleanup();sessions.delete(host);
      if(host.open)host.close();
      host.replaceChildren();if(previous?.isConnected)previous.focus({preventScroll:true});
      onClose(id);
    }
    host.addEventListener('cancel',e=>{e.preventDefault();close()},{signal:lifetime.signal});
    host.addEventListener('close',()=>{if(!host.open)close()},{signal:lifetime.signal});
    function run(){
      cleanup();content.replaceChildren();
      const round=new AbortController(),pending=new Set();let settled=false;
      cleanup=()=>{round.abort();for(const task of pending)clearTimeout(task);pending.clear()};
      function later(fn,ms){const task=setTimeout(()=>{pending.delete(task);if(!round.signal.aborted)fn()},ms);pending.add(task);return task}
      function finish(won,words){
        if(settled||closed)return;settled=true;cleanup();
        const card=element('section','ac-result');
        const title=element('h3','',won?'Stempel didapat':'Coba lagi?');title.tabIndex=-1;
        card.append(title,element('p','',words));
        const actions=element('div','ac-row');
        const hasProject=won&&site.project&&onProject;
        if(hasProject)mountButton(actions,site.projectLabel,()=>{close();onProject(site.project)},'ac-strong');
        mountButton(actions,won?'Kembali ke peta':'Ulangi permainan',won?close:run,hasProject?'ac-secondary':'ac-strong');
        mountButton(actions,won?'Main lagi':'Kembali ke peta',won?run:close,'ac-secondary');card.append(actions);
        content.replaceChildren(card);title.focus({preventScroll:true});if(won)onComplete(id);
      }
      const body=element('div','ac-instrument'),status=element('p','ac-status'),controls=element('div','ac-controls');
      status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
      content.append(body,status,controls);
      const views={suar:signalView,pancing:fishView,seduh:brewView,rute:routeView,bintang:skyView,koneksi:connectionView};
      views[id]({body,status,controls,finish,later,round,host});
    }
    const api={close};
    sessions.set(host,api);if(!host.open)host.showModal();run();heading.focus({preventScroll:true});return api;
  }
  const signals=[['●','Bulat'],['▲','Segitiga'],['▰','Garis']];
  function signalView({body,status,controls,finish,later,round,host}){
    const s=signal(),caption=element('div','ac-readout'),rack=element('div','ac-lenses');
    body.append(caption,rack);
    const lenses=signals.map(([mark,name],i)=>{
      const b=mountButton(rack,'',()=>input(i),'ac-lens');
      b.append(element('span','ac-lamp',mark),element('span','',name));setLabel(b,'aria-label',name);return b;
    });
    const echo=element('div','ac-echo');echo.setAttribute('aria-hidden','true');body.append(echo);
    const starter=mountButton(controls,'Lihat sinyal',()=>play(false),'ac-strong');
    const manual=mountButton(controls,'Lihat per kilatan',()=>play(true),'ac-secondary');
    let index=0,stepMode=false;
    function showStep(){
      for(const lamp of lenses)lamp.classList.remove('lit');
      if(index>=s.pattern.length){answer();return}
      const n=s.pattern[index++];lenses[n].classList.add('lit');
      setWords(status,'Kilatan '+index+' dari '+s.pattern.length+' · '+signals[n][1]);
      if(stepMode){setWords(manual,index===s.pattern.length?'Kirim balasan':'Kilatan berikut');return}
      later(()=>{lenses[n].classList.remove('lit');later(showStep,230)},650);
    }
    function answer(){
      s.answer();lenses.forEach(b=>{b.classList.remove('lit');b.disabled=false});
      starter.disabled=false;setWords(starter,'Putar ulang');manual.disabled=false;setWords(manual,'Lihat per kilatan');
      setWords(status,'Sekarang balas dengan urutan yang sama.');
    }
    function play(step){
      if(step&&stepMode&&s.phase==='listen'){showStep();return}
      stepMode=step;index=0;s.listen();setWords(echo,'');starter.disabled=true;manual.disabled=!step;
      lenses.forEach(b=>b.disabled=true);showStep();
    }
    function input(n){
      const res=s.choose(n);if(res==='wait')return;
      echo.textContent+=signals[n][0]+' ';
      if(res==='lost'){finish(false,'Urutan balasan berbeda dari kilatan mercusuar. Putar sinyal per kilatan kalau ingin mengamati lebih lama.');return}
      if(res==='won'){finish(true,'Tiga pesan terkirim. Penjaga mercusuar menerima balasanmu.');return}
      if(res==='round'){ready();return}
      setWords(status,s.index+' dari '+s.pattern.length+' kilatan dibalas.');
    }
    function ready(){
      stepMode=false;lenses.forEach(b=>b.disabled=true);setWords(caption,'Pesan '+s.round+' / 3');
      setWords(status,s.round===1?'Perhatikan bentuk yang menyala. Balas dengan menekan lensa dalam urutan yang sama.':'Balasan diterima. Pesan berikutnya memuat satu kilatan tambahan.');
      setWords(starter,s.round===1?'Lihat sinyal':'Pesan berikut');starter.disabled=false;manual.disabled=false;
      setWords(manual,'Lihat per kilatan');
    }
    host.addEventListener('keydown',e=>{if(!e.repeat&&s.phase==='answer'&&/^[1-3]$/.test(e.key)){e.preventDefault();input(Number(e.key)-1)}},{signal:round.signal});ready();
  }
  function fishView({body,status,controls,finish,later,round,host}){
    const f=fishing(),reading=element('div','ac-readout','Dermaga · air pasang'),water=element('div','ac-water');
    body.append(reading,water);
    const paint=diagram(water,.32,(g)=>{
      rect(g,0,0,100,100,'#183d47');rect(g,0,32,100,68,'#28616a');
      for(const [x,y,w] of [[2,46,12],[24,57,9],[63,42,8],[73,58,14],[39,82,20],[8,89,9]])line(g,[[x,y],[x+w,y]],'#639291',.45);
      rect(g,0,20,23,8,'#b68755');rect(g,6,28,2.3,69,'#906849');rect(g,18,28,2.3,69,'#906849');
      const x=f.phase==='fish'?23+f.distance*5.4:72;
      const y=f.phase==='bite'?49:f.phase==='fish'?63+Math.sin(f.time*3)*2:31;
      line(g,[[8,20],[20,4],[x,y]],'#ecd8a3',.54);
      if(f.phase==='fish'){
        polygon(g,[[x,y],[x+3,y-5],[x+7,y-2],[x+9,y-6],[x+9,y+6],[x+7,y+2],[x+3,y+5]],'#e3b677');circle(g,x+2,y,.7,'#263f44');
      }else{rect(g,x-.7,y-7,1.4,11,'#f6e7bc');rect(g,x-.7,y-4,1.4,5,'#ed8761')}
    });
    const gauge=element('div','ac-tension');gauge.setAttribute('aria-hidden','true');
    const needle=element('i','ac-pointer');gauge.append(needle);body.append(gauge);
    const key=element('div','ac-scale');key.append(element('span','','Kendur'),element('span','','Pas'),element('span','','Tegang'));body.append(key);
    const action=mountButton(controls,'Lempar kail',use,'ac-strong'),step=mountButton(controls,'Main per langkah',setMode,'ac-secondary');
    let started=false,manual=false,hold=false,lastBand='',lastTime=0;
    function setMode(){
      if(started)return;manual=!manual;setWords(step,manual?'Pakai waktu nyata':'Main per langkah');
      setWords(status,manual?'Pilih Gulung atau Ulur untuk memajukan satu langkah.':'Ketuk untuk menggulung. Ketuk lagi untuk mengulur.');
    }
    function use(){
      if(!started){started=true;step.hidden=true;setWords(action,manual?'Periksa pelampung':'Angkat kail');setWords(status,'Kail sudah di air. Tunggu sampai pelampung tenggelam.');paint();
        if(!manual){lastTime=performance.now();later(frame,80)}return}
      if(manual&&f.phase==='wait'){f.tick(3);update();return}
      if(f.phase==='wait'){setWords(status,'Pelampung masih mengapung. Tunggu gigitan.');return}
      if(f.phase==='bite'){
        f.hook();hold=false;lastBand='';setWords(action,manual?'Gulung':'Mulai menggulung');
        if(manual){step.hidden=false;setWords(step,'Ulur');step.onclick=e=>{e.preventDefault();f.tick(.4,false);update()}}
        update();return;
      }
      if(f.phase==='fish'){
        if(manual)f.tick(.4,true);else{hold=!hold;setWords(action,hold?'Ulur senar':'Gulung senar');action.setAttribute('aria-pressed',String(hold))}
        update();
      }
    }
    function update(){
      if(f.phase==='lost'){finish(false,f.tension>76?'Tarikan terlalu kuat. Ulur saat penunjuk hampir melewati bidang tengah.':'Senar terlalu kendur dan ikan lepas. Gulung sebelum penunjuk mencapai ujung kiri.');return}
      if(f.phase==='won'){finish(true,'Ikan sudah di sisi dermaga. Kamu melepaskannya kembali ke teluk.');return}
      if(f.phase==='bite'){setWords(action,'Angkat kail');setWords(status,'Pelampung tenggelam. Angkat kail!')}
      if(f.phase==='fish'){
        const band=f.tension<27?'Kendur':f.tension>76?'Tegang':'Pas';
        if(band!==lastBand){lastBand=band;setWords(status,band==='Pas'?'Tarikan pas. Jaga penunjuk di bidang tengah sampai ikan mendekat.':band==='Kendur'?'Senar kendur. Gulung sekarang.':'Senar tegang. Ulur sekarang.')}
        setWords(reading,'Sisa '+f.distance.toFixed(1).replace('.',',')+' m · tarikan '+Math.round(f.tension)+'%');
      }
      needle.style.left=f.tension+'%';paint();
    }
    function frame(){
      if(round.signal.aborted)return;
      const now=performance.now();const dt=Math.min(.15,(now-lastTime)/1000);lastTime=now;
      if(!document.hidden){f.tick(dt,hold);update()}
      if(!round.signal.aborted)later(frame,80);
    }
    host.addEventListener('keydown',e=>{
      if(e.code==='Space'&&e.target!==action&&e.target.tagName!=='BUTTON'&&!e.repeat){e.preventDefault();use()}
    },{signal:round.signal});
    setWords(status,'Lempar kail, lalu angkat saat pelampung tenggelam. Setelah itu, gulung dan ulur bergantian.');paint();needle.style.left=f.tension+'%';
  }
  function brewView({body,status,controls,finish}){
    const b=brew(),stageNames=['Basahi bubuk','Tuang perlahan','Isi cangkir'];
    const read=element('div','ac-readout'),setup=element('div','ac-pour-setup'),art=element('div','ac-pour-art');
    const cup=element('div','ac-beaker'),liquid=element('div','ac-coffee');cup.append(liquid);
    art.append(element('i','ac-dripper'),cup);
    const dose=element('div','ac-dose'),scale=element('strong'),target=element('span');
    dose.append(scale,target);setup.append(art,dose);body.append(read,setup);
    const pours=element('div','ac-pours');controls.append(pours);
    for(const n of [5,10,25])mountButton(pours,'+ '+n+' g',()=>{b.pour(n);sync()},'ac-secondary');
    mountButton(controls,'Periksa timbangan',()=>{
      const res=b.check();
      if(res==='lost'){finish(false,'Timbangan mencapai '+b.volume+' g. Resep meminta '+b.target()+' g pada tahap ini.');return}
      if(res==='won'){finish(true,'Tiga tuangan tepat. Kopi sebanyak '+b.volume+' g siap disajikan.');return}
      if(res==='short'){setWords(status,'Masih kurang '+(b.target()-b.volume)+' g. Tambahkan air terlebih dahulu.');return}
      sync();setWords(status,'Takaran tepat. Lanjut ke tahap '+(b.stage+1)+'.');
    },'ac-strong');
    function sync(){setWords(read,'Tahap '+(b.stage+1)+' / 3 · '+stageNames[b.stage]);setWords(scale,b.volume+' g');setWords(target,'Target total '+b.target()+' g');liquid.style.height=Math.min(100,b.volume/b.targets[2]*100)+'%';setWords(status,'Timbangan '+b.volume+' g. Target tahap ini '+b.target()+' g.')}
    sync();
  }
  function routeView({body,status,controls,finish,host,round}){
    const r=route(),caption=element('div','ac-readout'),map=element('div','ac-streets');
    const key=element('div','ac-map-key');key.append(element('span','','⌂ Rumah'),element('span','','▤ Kantor'),element('span','','× Ditutup'));
    body.append(caption,map,key);
    const xy=i=>[10+(i%5)*20,12.5+Math.floor(i/5)*25];
    const paint=diagram(map,.65,g=>{
      rect(g,0,0,100,100,'#b6c49b');
      for(let y=0;y<3;y++)for(let x=0;x<4;x++){
        const a=x*20+12,b=y*25+15;
        rect(g,a+1,b+1,13.5,18,(x+y)%3===0?'#91ac83':'#d4c4a4');
        if((x+y)%3){rect(g,a+3,b+3,4.7,6,'#b18365');rect(g,a+8,b+10,4.2,6,'#bb9575')}
        else{circle(g,a+5,b+7,2.3,'#608668');circle(g,a+10,b+11,2.6,'#739572')}
      }
      for(let i=0;i<5;i++){const x=xy(i)[0];line(g,[[x,0],[x,100]],'#f4e6c8',3)}
      for(let i=0;i<4;i++){const y=xy(i*5)[1];line(g,[[0,y],[100,y]],'#f4e6c8',4.5)}
      if(r.trail.length>1)line(g,r.trail.map(xy),'#146457',1.8);
    });
    const cells=element('div','ac-crossings');map.append(cells);
    const buttons=[];for(let n=0;n<20;n++){
      const label=n===r.start?'⌂':n===r.end?'▤':r.blocked.includes(n)?'×':'';
      const b=mountButton(cells,'',()=>move(n),'ac-crossing');
      b.append(element('span','',label));b.dataset.land=n===r.start?'home':n===r.end?'work':r.blocked.includes(n)?'closed':'road';buttons.push(b);
    }
    const undo=mountButton(controls,'Mundur satu simpang',()=>{if(r.undo()){update();setWords(status,'Kembali ke '+street(r.at())+'.')}},'ac-secondary');
    function street(n){return String.fromCharCode(65+n%5)+(1+Math.floor(n/5))}
    function update(){
      paint();setWords(caption,'Langkah '+r.steps()+' / '+r.budget);
      buttons.forEach((b,n)=>{
        const isHere=n===r.at(),allowed=Math.abs(n%5-r.at()%5)+Math.abs(Math.floor(n/5)-Math.floor(r.at()/5))===1;
        b.dataset.here=String(isHere);b.dataset.near=String(allowed&&!r.blocked.includes(n));setLabel(b,'aria-label',[street(n),n===r.start?'rumah':n===r.end?'kantor':r.blocked.includes(n)?'ditutup':'simpang',isHere?'posisimu':''].filter(Boolean).join(', '));
      });
      undo.disabled=!r.steps();
    }
    function move(n){
      const res=r.move(n);
      if(res==='lost'){finish(false,'Jatah '+r.budget+' langkah habis sebelum kantor. Ikuti jalan yang paling langsung dan hindari simpang bertanda silang.');return}
      if(res==='won'){finish(true,'Rute rumah ke kantor selesai dalam '+r.steps()+' langkah.');return}
      update();
      setWords(status,res==='blocked'?'Simpang ini ditutup untuk perbaikan. Pilih jalan lain.':res==='far'?'Pilih simpang yang bersebelahan dengan posisimu.':'Tiba di '+street(n)+'. Sisa '+(r.budget-r.steps())+' langkah.');
    }
    host.addEventListener('keydown',e=>{
      const step={ArrowUp:-5,ArrowDown:5,ArrowLeft:-1,ArrowRight:1}[e.key];
      if(step&&!e.repeat){e.preventDefault();move(r.at()+step)}
    },{signal:round.signal});
    update();setWords(status,'Ketuk simpang tetangga atau gunakan tombol panah. Capai kantor dalam '+r.budget+' langkah.');
  }
  function connectionView({body,status,controls,finish}){
    const network=connection();
    const caption=element('div','ac-readout'),spec=element('p','ac-net-spec');
    const tabs=element('div','ac-net-channels'),scope=element('div','ac-net-scope');
    const scale=element('div','ac-net-scale'),samples=element('div','ac-net-slots');
    scale.append(element('span','','Waktu respons per slot'),element('span','','ms'));
    scope.append(scale,samples);body.append(caption,spec,tabs,scope);
    let channel=null,start=null;
    const tabsByChannel=channels.map(value=>mountButton(tabs,'Ukur kanal '+value,()=>{
      network.scan(value);channel=value;start=null;update();
      setWords(status,'Kanal '+value+' terukur. Pilih slot awal untuk pengiriman atau ukur kanal lain.');
    },'ac-secondary'));
    const slots=Array.from({length:6},(_,i)=>{
      const b=mountButton(samples,'',()=>{start=i;update();setWords(status,'Kanal '+channel+', slot '+(i+1)+' sampai '+(i+network.job.slots)+'.');},'ac-net-slot');
      const time=element('strong'),label=element('small','','Slot '+(i+1)),bar=element('i');
      bar.setAttribute('aria-hidden','true');b.append(bar,time,label);return {b,time,bar};
    });
    const send=mountButton(controls,'',()=>{
      const result=network.send(channel,start);
      if(result==='won'){finish(true,'Pesan, suara, dan tampilan demo Reloc berhasil dikirim dari studio.');return}
      if(result==='lost'){finish(false,'Tiga kiriman terlambat. Saat mencoba lagi, lihat semua angka di rentang kirim. Setiap angka harus berada di bawah atau tepat pada batas.');return}
      if(result==='late'){
        setWords(status,'Kiriman terputus. Ada slot di atas '+network.job.limit+' ms. Pilih waktu atau kanal lain. Sisa percobaan '+(3-network.misses)+'.');
        start=null;update();return;
      }
      if(result==='next'){
        channel=null;start=null;update();tabsByChannel[0].focus();
        setWords(status,'Terkirim. Lalu lintas berubah. Ukur kembali kanal untuk '+network.job.name.toLowerCase()+'.');
      }
    },'ac-strong');
    function update(){
      const {name,verb,slots:need,limit}=network.job;
      const row=channel===null?null:network.readings[channels.indexOf(channel)];
      setWords(caption,'Kiriman '+(network.stage+1)+' / '+packets.length+' · '+name);
      setWords(spec,'Cari '+need+' slot berurutan dengan waktu respons masing-masing '+limit+' ms atau kurang.');
      setWords(send,verb);send.disabled=start===null;
      tabsByChannel.forEach((button,i)=>button.setAttribute('aria-pressed',String(channels[i]===channel)));
      slots.forEach(({b,time,bar},i)=>{
        const ms=row?.[i],chosen=start!==null&&i>=start&&i<start+need;
        b.disabled=!row||i+need>6;
        b.dataset.selected=String(chosen);b.dataset.late=String(ms>limit);
        b.setAttribute('aria-pressed',String(i===start));
        setLabel(b,'aria-label','Slot '+(i+1)+', '+(row?ms+' milidetik':'belum diukur')+(i+need>6?', terlalu dekat akhir':''));
        setWords(time,row?String(ms):'—');
        bar.style.height=row?Math.min(100,ms/(limit*2)*100)+'%':'0';
      });
    }
    update();setWords(status,'Ukur kanal untuk melihat enam sampel dari simulasi Wi-Fi studio.');
  }
  function skyView({body,status,controls,finish,host,round}){
    const s=sky(),heading=element('div','ac-readout'),plate=element('div','ac-plate'),skyMap=element('div','ac-observation'),reference=element('div','ac-reference');
    const chart=element('div','ac-atlas-chart'),legend=element('div','ac-atlas-caption');
    legend.append(element('strong','',s.name),element('span','','Mulai dari lingkaran, ikuti angka.'));
    reference.append(chart,legend);plate.append(reference,skyMap);body.append(heading,plate);
    const sketch=diagram(chart,.75,g=>{
      rect(g,0,0,100,100,'#ddd8c0');
      const path=s.order.map(n=>[stars[n].x,stars[n].y]);line(g,path,'#5e665f',1.35);
      s.order.forEach((n,j)=>{const p=stars[n];circle(g,p.x,p.y,j?2.2:4,'#29433e');if(!j)circle(g,p.x,p.y,2.2,'#ddd8c0');
        g.font='bold 10px sans-serif';g.fillStyle='#273f3a';g.fillText(String(j+1),p.x+3,p.y-4)});
    });sketch();
    const chartSky=diagram(skyMap,.50,g=>{
      rect(g,0,0,100,100,'#233d47');
      for(let i=1;i<49;i++){const x=(i*31.27)%99,y=(i*41.3)%95;circle(g,x,y,.12+(i%3)*.10,'#83a19e')}
      if(s.index>1)line(g,s.order.slice(0,s.index).map(n=>[stars[n].x,stars[n].y]),'#e4bc78',.8);
    });
    const labels=['barat laut','utara','timur laut','tengah barat','tengah timur','barat daya','selatan','tenggara'];
    const buttons=stars.map((p,n)=>{
      const b=mountButton(skyMap,'',()=>pick(n),'ac-star');
      b.style.left=p.x+'%';b.style.top=p.y+'%';setLabel(b,'aria-label','Bintang '+labels[n]);
      b.append(element('span','','✦'));return b;
    });
    const hint=mountButton(controls,'Petunjuk arah',()=>{
      const next=s.order[s.index];setWords(status,'Cari bintang di '+labels[next]+' bidang pengamatan.');
    },'ac-secondary');
    function update(){
      chartSky();setWords(heading,'Bintang '+s.index+' / '+s.order.length+' · Kesempatan '+(3-s.misses));
      buttons.forEach((b,n)=>{b.classList.toggle('connected',s.order.slice(0,s.index).includes(n));setWords(b.firstChild,s.order.slice(0,s.index).includes(n)?'✧':'✦')});
    }
    function pick(n){
      const res=s.choose(n);
      if(res==='lost'){finish(false,'Tiga bintang yang dipilih berada di luar pola. Gunakan petunjuk arah untuk menemukan titik atlas.');return}
      if(res==='won'){finish(true,'Rasi '+s.name+' berhasil kamu petakan dari tanjung.');return}
      update();setWords(status,res==='miss'?'Bintang itu di luar urutan atlas. Lihat posisi titik '+(s.index+1)+'.':'Titik tercatat. Temukan bintang nomor '+(s.index+1)+'.');
    }
    host.addEventListener('keydown',e=>{if(e.key==='?'&&!e.repeat){e.preventDefault();hint.click()}},{signal:round.signal});
    update();setWords(status,'Cocokkan posisi bintang di langit dengan urutan pada atlas. Gunakan Petunjuk arah bila perlu.');
  }
  const api={sites,open,rules};root.IslandActivities=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
