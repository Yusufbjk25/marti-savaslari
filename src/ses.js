/* Sesler. Müzikler okul/ses/*.mp3 (kaynak: muzik.py), efektler burada anında üretilir. mod: 2 müzik+efekt, 1 sadece efekt, 0 kapalı */
const SES={c:null,mod:2,ad:"",calan:null,buf:{},son:{},
  BOY:{okul:43.6364,kavga:34.128,iz:44.2105,giris:48,sabah:46.1538},
  ac(){ if(!this.mod)return; if(!this.c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(navigator.audioSession)navigator.audioSession.type="playback";}catch(e){}
      const c=this.c=new A();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.connect(c.destination);this.fx=c.createGain();this.fx.gain.value=.55;this.fx.connect(k);this.mz=c.createGain();this.mz.connect(k);
      const n=c.sampleRate,b=this.gur=c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.ayar();}
    if(this.c.state!=="running")this.c.resume().catch(()=>{}); if(this.ad&&!this.calan)this.muzik(this.ad,1); },
  ayar(){ if(!this.c)return;const t=this.c.currentTime;this.mz.gain.setTargetAtTime(this.mod===2?.5:0,t,.12);this.fx.gain.setTargetAtTime(this.mod?.55:0,t,.05); },
  degis(){ this.mod=(this.mod+2)%3;store.set(MODE==="host"?"marti-ses-mac":"marti-ses",this.mod);this.ac();this.ayar();this.dugme();return this.mod; },
  dugme(){ const b=$("sesb");if(b)b.dataset.m=this.mod; },
  async yukle(ad){ if(this.buf[ad])return this.buf[ad];return this.buf[ad]=fetch("ses/"+ad+".mp3?v="+VER).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(a=>new Promise((y,n)=>this.c.decodeAudioData(a,y,n))).catch(()=>{delete this.buf[ad];return null;}); },
  muzik(ad,zor){ if(ad===this.ad&&!zor)return;this.ad=ad;if(!this.c)return;const c=this.c,e=this.calan;
    if(e){e.dur=1;clearTimeout(e.z);e.g.gain.cancelScheduledValues(c.currentTime);e.g.gain.setTargetAtTime(0,c.currentTime,ad==="kavga"?.15:.6);setTimeout(()=>{for(const s of e.s)try{s.stop();}catch(q){}e.g.disconnect();},3500);}
    this.calan=null;if(!ad)return;const n=this.calan={ad,s:[],g:c.createGain()};n.g.connect(this.mz);n.g.gain.value=0;
    this.yukle(ad).then(b=>{if(n.dur)return;if(!b){if(this.calan===n)this.calan=null;return;}n.g.gain.setTargetAtTime(1,c.currentTime,ad==="kavga"?.05:.5);let t=c.currentTime+.05;const L=this.BOY[ad];
      const kur=()=>{if(n.dur)return;if(t<c.currentTime)t=c.currentTime+.05;const s=c.createBufferSource();s.buffer=b;s.connect(n.g);s.start(t);n.s.push(s);if(n.s.length>3)n.s.shift();if(!L)return;t+=L;const bak=()=>{if(n.dur)return;if(t-c.currentTime<4)kur();else n.z=setTimeout(bak,1000);};n.z=setTimeout(bak,1000);};kur();}); },
  /* yapı taşları: tın (frekans a→b), hış (süzülmüş gürültü) */
  tin(a,b,s,g,tip="sine",t=0){const c=this.c,q=c.currentTime+t,o=c.createOscillator(),v=c.createGain();o.type=tip;o.frequency.setValueAtTime(a,q);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),q+s);v.gain.setValueAtTime(0,q);v.gain.linearRampToValueAtTime(g,q+.003);v.gain.exponentialRampToValueAtTime(.0006,q+s);o.connect(v);v.connect(this.fx);o.start(q);o.stop(q+s+.02);},
  his(f,Q,s,g,t=0,tip="bandpass",f2){const c=this.c,q=c.currentTime+t,o=c.createBufferSource(),v=c.createGain(),z=c.createBiquadFilter();o.buffer=this.gur;z.type=tip;z.Q.value=Q;z.frequency.setValueAtTime(f,q);if(f2)z.frequency.exponentialRampToValueAtTime(f2,q+s);v.gain.setValueAtTime(0,q);v.gain.linearRampToValueAtTime(g,q+.002);v.gain.exponentialRampToValueAtTime(.0006,q+s);o.connect(z);z.connect(v);v.connect(this.fx);o.start(q,Math.random()*.9);o.stop(q+s+.02);},
  cal(k,g=1){ const c=this.c;if(!c||!this.mod||c.state!=="running"||!SESLER[k])return;const n=performance.now(),ar={tik:42,adim:120}[k]||45;if(n-(this.son[k]||0)<ar)return;this.son[k]=n;SESLER[k].call(this,g*(KAZ[k]||1),.93+Math.random()*.14); }
};
/* efektlerin müziğe göre ölçülmüş ayarı */
const KAZ={tik:4.2,adim:3.4,tahta:2.4,tas:6.5,savur:7,vur:1.7,is:2.6,dugme:3.2,marti:1.6,tepsi:1.4,metal:1.4,boya:1.5,kirik:1.6,bayil:.6,siyah:.8,dalga:.8,acit:1.3};
const SESLER={
  tik(g,r){this.his(3100*r,5,.022,.2*g);this.tin(1250*r,900,.018,.05*g,"square");},
  adim(g,r){this.his(900*r,1.2,.05,.5*g);this.tin(170*r,80,.06,.4*g);this.his(3600*r,3,.016,.16*g,.012);},
  tahta(g,r){this.tin(210*r,95,.08,.55*g,"triangle");this.his(620*r,2,.05,.55*g);},
  tas(g,r){this.his(1900*r,1.4,.04,.5*g);this.his(420*r,1,.05,.4*g);},
  savur(g,r){this.his(500*r,1.4,.15,.5*g,0,"bandpass",2200);},
  vur(g,r){this.tin(190*r,55,.14,1*g);this.his(1300*r,.8,.07,1*g);this.his(3200,1,.02,.6*g);},
  agir(g,r){this.tin(150*r,38,.3,1.3*g);this.his(900*r,.7,.12,1.2*g);this.his(2600,.8,.05,.9*g);},
  metal(g,r){for(const [f,s] of [[820,.4],[1370,.32],[2210,.24],[3480,.16]])this.tin(f*r,f*r*.995,s,.2*g,"triangle");this.his(4200,1,.03,.7*g);},
  tepsi(g,r){for(const [f,s] of [[540,.55],[1130,.45],[1810,.4],[2690,.3],[4100,.2]])this.tin(f*r,f*r*.99,s,.19*g,"triangle");this.his(3000,.7,.06,.9*g);this.tin(700*r,690*r,.2,.12*g,"triangle",.12);},
  duvar(g,r){this.tin(110*r,40,.22,1.2*g);this.his(600*r,.8,.12,1*g);this.his(2400,1,.16,.2*g,.06);},
  bayil(g,r){this.tin(620*r,120,.42,.28*g,"triangle");this.tin(95,42,.2,1.1*g,"sine",.4);this.his(500,.8,.1,.7*g,.4);},
  acit(g,r){this.tin(260*r,85,.16,.8*g,"triangle");this.his(1000*r,.8,.08,.9*g);},
  boya(g,r){this.his(700*r,1.2,.2,1*g,0,"bandpass",260);for(let i=0;i<4;i++)this.tin((500+Math.random()*500)*r,240,.06,.2*g,"sine",.05+i*.05);},
  kirik(g,r){this.tin(180*r,70,.12,.8*g,"triangle");for(let i=0;i<5;i++)this.his((900+Math.random()*1800)*r,3,.05,.8*g/(1+i*.4),i*.035);},
  raf(g){this.tin(80,30,.7,1.4*g);for(let i=0;i<11;i++){this.his(500+Math.random()*2400,1.6,.11,.9*g,.03+i*.075*Math.random()+i*.03);if(i%3===0)this.tin(140,50,.18,.9*g,"sine",i*.07);}},
  sangir(g,r){for(let i=0;i<9;i++){const f=(700+Math.random()*3200)*r;this.tin(f,f*.99,.12+Math.random()*.3,.13*g,"triangle",i*.045*Math.random()*2);}this.his(2600,.7,.25,.7*g);this.tin(110,45,.25,1*g);},
  pat(g,r){SESLER.agir.call(this,g,r);this.his(1800,.7,.12,.5*g,.03);},
  sikke(g){this.tin(1318,1318,.09,.22*g,"square");this.tin(1976,1976,.3,.2*g,"square",.08);},
  not(g){this.his(2400,2,.12,.3*g,0,"bandpass",4200);this.tin(784,784,.14,.25*g,"triangle",.05);this.tin(1175,1175,.24,.25*g,"triangle",.14);},
  is(g,r){this.his(1500*r,2,.05,.5*g);this.tin(330*r,250,.07,.35*g,"triangle");},
  kapi(g,r){this.tin(120*r,60,.12,.9*g);this.his(500*r,1.2,.09,.7*g);this.tin(300,420,.2,.07*g,"sawtooth",.05);this.his(1700,3,.04,.5*g,.22);},
  kilit(g){this.his(2600,5,.03,1*g);this.his(3400,5,.03,1*g,.14);this.tin(420,300,.08,.4*g,"square",.3);this.his(1500,2,.07,1*g,.3);},
  dugme(g){this.his(2100,3,.02,.4*g);this.tin(520,430,.04,.2*g,"triangle");},
  islik(g){this.tin(1500,2300,.28,.3*g);this.tin(2300,1700,.3,.3*g,"sine",.3);},
  marti(g,r){for(const [t,a,b,s] of [[0,1250,1750,.09],[.09,1750,980,.26],[.42,1150,1500,.07],[.49,1500,900,.2]]){this.tin(a*r,b*r,s,.16*g,"sawtooth",t);this.tin(a*r*1.5,b*r*1.5,s,.07*g,"square",t);}},
  kedi(g,r){this.his(5200,.8,.5,.6*g,0,"highpass");this.tin(700*r,980*r,.2,.12*g,"sawtooth",.5);this.tin(980*r,520*r,.35,.12*g,"sawtooth",.7);},
  siyah(g){this.tin(70,28,1.6,1.6*g);this.his(300,.6,1.2,1*g,0,"lowpass",60);this.his(3000,.7,.08,.8*g);},
  gong(g){for(const [f,s] of [[98,1.6],[147,1.2],[233,.9],[311,.7]])this.tin(f,f*.985,s,.4*g,"triangle");this.his(1200,.6,.5,.25*g);}
};
SESLER.dalga=function(g){const c=this.c,q=c.currentTime,o=c.createBufferSource(),v=c.createGain(),z=c.createBiquadFilter();o.buffer=this.gur;o.loop=true;z.type="lowpass";z.frequency.setValueAtTime(260,q);z.frequency.linearRampToValueAtTime(900,q+1.3);z.frequency.linearRampToValueAtTime(240,q+3.4);v.gain.setValueAtTime(0,q);v.gain.linearRampToValueAtTime(g,q+1.3);v.gain.linearRampToValueAtTime(0,q+3.5);o.connect(z);z.connect(v);v.connect(this.fx);o.start(q);o.stop(q+3.6);};
/* hangi anda hangi müzik */
SES.sec=(ph,o,kacti)=>SES.muzik(P2[ph]?(((MODE==="host"?Object.keys(Host.sav||{}):Client.sv)||[]).includes(o)?"kavga":ph==="gecis"||ph==="ara"||ph==="zafer"||ph==="son2"||ph==="balik"&&o==="depo"?"giris":["kogus","kuleonu","arka","kuleic","ust","iskele"].includes(o)?"iz":"sabah"):kacti&&["kavga","kayip","bitti"].includes(ph)?"":ph==="giris"||ph==="son"||ph==="bitti"?"giris":ph==="kavga"||ph==="kayip"||(ph==="tepsi"&&o==="yemekhane")?"kavga":["rihtim","toplan","ses","serbest"].includes(ph)?"iz":"okul");
/* oyun olayı → efekt (telefon kendi odasını, Mac ekrandaki odayı duyar) */
SES.olay=(e,p,m,O,mine,oda)=>{const S=(k,g=1,t=0)=>t?setTimeout(()=>SES.cal(k,g),t*1000):SES.cal(k,g),k=e.k,g=!mine||p===mine?1:.6;
  if(k==="duyuru")return S("gong",.9);if(k==="splash")return S("pat",1.1);if(O!==oda){if(k==="gurultu"&&e.g>=12)S("duvar",.45);return;}
  if(k==="yumruk")S("savur",.5*g);
  else if(k==="isabet"){if(!m)return;if(/DUVAR|KÜT/.test(e.w||""))S("duvar",g);else if(e.r==="metalci"&&!e.w){S("vur",.6*g);S("metal",.8*g);}else if(e.r==="firca"&&!e.w){S("vur",.6*g);S("boya",.8*g);}else S(e.w?"agir":"vur",g);if(e.hp<=0){S("bayil",.8*g,.12);S("sikke",.35*g,.75);}}
  else if(k==="firlat"){S("savur",.7*g);S({tabure:"kirik",boya:"boya",tepsi:"tepsi"}[e.ti]||"kirik",g,e.s);}
  else if(k==="raf"){S("raf",1);S("sangir",.8,.42);}
  else if(k==="konuk"){if(e.kim==="kedi")S("kedi",.9);else if(e.kim==="karga")S("marti",.7);}
  else if(k==="cop")S("savur",.3);
  else if(k==="duduk"){S("islik",1);}
  else if(k==="hasar")S("acit",p===mine?1:.45);
  else if(k==="yazi"){const w=e.w||"";S(/KİLİT/.test(w)?"kilit":/SİKKE/.test(w)?"sikke":/YOLU|BEKLE|BİTİR|KİLİTLİ/.test(w)?"dugme":"is",.8*g);}
  else if(k==="gurultu")S(/ŞANGIR/.test(e.w||"")?"sangir":"pat",1);
  else if(k==="soz"&&m&&m.id==="marti"){const n=performance.now();if(n-(SES.mt||-9e9)>6500){SES.mt=n;S("marti",.4);}} };
/* adımlar, kapı, dalga, uzak martı */
SES.yuru=(L,me,dt)=>{if(!SES.c||!SES.mod||!me)return;const zem=ROOMS[me.o]&&ROOMS[me.o].zem||(me.o==="atolye"?"tahta":me.o==="rihtim"?"tas":"adim");
  if(SES.o!==me.o){if(SES.o&&!me.kacti)SES.cal("kapi",.6);SES.o=me.o;}
  for(const v of L){if(v.o!==me.o||v.down||v.st==="down"){v.sx=undefined;continue;}if(v.sx===undefined){v.sx=v.x;v.sy=v.y;v.sd=0;continue;}const l=Math.hypot(v.x-v.sx,(v.y-v.sy)*1.6);v.sx=v.x;v.sy=v.y;if(l>90)continue;v.sd+=l;if(l<.05){v.sd=Math.min(v.sd,30);continue;}if(v.sd>=54){v.sd=0;const u=Math.hypot(v.x-me.x,v.y-me.y);SES.cal(zem,v===me?.5:.3*Math.max(0,1-u/520));}}
  SES.dz=(SES.dz||0)-dt;if(SES.dz<0){SES.dz=3+Math.random()*1.6;if(me.o==="rihtim"){SES.cal("dalga",.16);if(Math.random()<.3)SES.cal("marti",.08);}}};
