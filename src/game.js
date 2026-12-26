/* ---------- Sabitler ---------- */
const ROLES = [
  {id:"kavgaci",  name:"Kavgacı",   color:"#e86a4a", hiz:9},
  {id:"cansimidi",name:"Can simidi",color:"#f2d15b", hiz:9},
  {id:"metalci",  name:"Metalci",   color:"#9aa7b4", hiz:7},
  {id:"haritaci", name:"Haritacı",  color:"#6cc3a0", hiz:11},
  {id:"lafebesi", name:"Laf ebesi", color:"#c88be8", hiz:9},
  {id:"elicabuk", name:"Eli çabuk", color:"#5aa3e8", hiz:14},
  {id:"firca",    name:"Fırça",     color:"#f28cb1", hiz:9},
];
const ROLE = Object.fromEntries(ROLES.map(r=>[r.id,r]));
const VER = "__VER__";
const PREFIX = "marti-savaslari-";
const SIGNAL_TEXT = {follow:"Beni takip et", help:"Yardım!", wait:"Burada bekle"};

function freeSpot(i){
  if(!freeSpot.s){ freeSpot.s=[]; for(let y=7;y<41;y++)for(let x=X0+1;x<X1-1;x++) if(!solid(x,y)&&!solid(x,y-1)&&GND[y*W+x]!==1) freeSpot.s.push([x,y]); }
  const s=freeSpot.s[(i*197+13)%freeSpot.s.length]; return {x:s[0]*T+T/2,y:s[1]*T+T/2};
}
function makeCoins(round){ const c=[]; for(let i=0;i<10;i++){ const p=freeSpot(i*7+round*31); c.push({id:round*100+i,x:p.x,y:p.y}); } return c; }

/* ---------- Ekran yardımcıları ---------- */
const $ = id=>document.getElementById(id);
function show(id){ ["sStart","sJoin","sRole"].forEach(s=>$(s).classList.toggle("hidden",s!==id)); }
function hideScreens(){ ["sStart","sJoin","sRole"].forEach(s=>$(s).classList.add("hidden")); }
const store = { get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
                set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };
function randCode(){ const a="ABCDEFGHJKLMNPRSTUVYZ"; let s=""; for(let i=0;i<4;i++) s+=a[Math.floor(Math.random()*a.length)]; return s; }
function token(){ return Math.random().toString(36).slice(2)+Date.now().toString(36); }
function peerReady(cb){ if (window.Peer) cb(); else setTimeout(()=>peerReady(cb),100); }
let wakeLock=null; async function keepAwake(){ try{ wakeLock = await navigator.wakeLock.request("screen"); }catch(e){} }
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible" && (MODE)) keepAwake(); });

/* ---------- Çizim ---------- */
const cv=$("cv"), ctx=cv.getContext("2d");
let DPR=1;
function resize(){ DPR=Math.min(window.devicePixelRatio||1,2); cv.width=innerWidth*DPR; cv.height=innerHeight*DPR; ctx.imageSmoothingEnabled=false; }
addEventListener("resize",resize); resize();

function gameScale(){ return Math.max(1,Math.round(cv.height/170)); }   // tam sayı ölçek: pikseller hep kare
function paintScene(camX,camY,scale,ox,oy,players,coins,me,now,smooth){
  const room=me?roomAt(me.x,me.y):null;
  // düşük çözünürlükte çiz, tam sayı katıyla büyüt; kamera yine de yumuşak kayar
  const fx=Math.floor(camX), fy=Math.floor(camY), vw=Math.ceil((cv.width-ox)/scale)+2, vh=Math.ceil((cv.height-oy)/scale)+2;
  const im=renderScene({x:fx,y:fy,w:vw,h:vh,room},players,coins,me,now);
  ctx.setTransform(1,0,0,1,0,0); ctx.imageSmoothingEnabled=!!smooth;
  ctx.drawImage(im,ox-Math.round((camX-fx)*scale),oy-Math.round((camY-fy)*scale),vw*scale,vh*scale);
  const X=x=>ox+(x-camX)*scale, Y=y=>oy+(y-camY)*scale, u=smooth?9*DPR:11*DPR;
  if(!room) for(const L of LABELS){ const x=X(L.x), y=Y(L.y); if(x>-200&&x<cv.width+200&&y>-40&&y<cv.height+40) roundText(L.t,x,y,u,"#ffe2a0","#3a2438"); }
  for(const p of players){ const x=X(p.x), y=Y(p.y-32), mine=me&&p.role===me.role; ctx.globalAlpha=p.on===false?.45:1;
    roundText(p.name||ROLE[p.role].name,x,y,u,mine?"#2a1a08":"#f6efe0",mine?"#f0b83e":"#2a2540");
    if(p.sig&&now-p.sigAt<4000) roundText(SIGNAL_TEXT[p.sig],x,y-u*2,u*1.15,"#241018",p.sig==="help"?"#ff7a5c":"#f6efe0");
    ctx.globalAlpha=1; }
}
function drawArrows(me,players,camX,camY,scale){ // ekran dışındaki arkadaşların yüzü kenarda
  const cx=cv.width/2, cy=cv.height/2, m=30*DPR;
  for(const p of players){ if(p.role===me.role||!p.on) continue;
    const dx=(p.x-camX)*scale-cx, dy=(p.y-14-camY)*scale-cy; if(Math.abs(dx)<cx-10&&Math.abs(dy)<cy-10) continue;
    const k=Math.min((cx-m)/Math.abs(dx||1),(cy-m)/Math.abs(dy||1)), ax=Math.round(cx+dx*k), ay=Math.round(cy+dy*k), s=26*DPR, a=Math.atan2(dy,dx);
    ctx.fillStyle=p.sig?"#fff":ROLE[p.role].color; ctx.beginPath(); ctx.moveTo(ax+Math.cos(a)*24*DPR,ay+Math.sin(a)*24*DPR); ctx.lineTo(ax+Math.cos(a+1)*15*DPR,ay+Math.sin(a+1)*15*DPR); ctx.lineTo(ax+Math.cos(a-1)*15*DPR,ay+Math.sin(a-1)*15*DPR); ctx.fill();
    ctx.fillRect(ax-s/2-2*DPR,ay-s/2-2*DPR,s+4*DPR,s+4*DPR); ctx.fillStyle="#2a2540"; ctx.fillRect(ax-s/2,ay-s/2,s,s);
    ctx.imageSmoothingEnabled=false; ctx.drawImage(PORT[p.role],ax-s/2,ay-s/2,s,s); }
}
const PORT=Object.fromEntries(ROLES.map(r=>[r.id,portrait(r.id,30)]));
const STICK=44; // analog yarıçapı (piksel)
/* Konumlar için ayrı, kayıp paketi beklemeyen kanal; açılmazsa normal kanal kullanılır */
function fastChannel(conn,onMsg){ conn.heard=0; conn.acked=0; conn.probe=0;
  try{ const ch=conn.peerConnection.createDataChannel("hizli",{negotiated:true,id:100,ordered:false,maxRetransmits:0});
    ch.onmessage=e=>{ let d; try{ d=JSON.parse(e.data); }catch(_){ return; } conn.heard=Date.now(); if(d.ok) conn.acked=Date.now(); if(d.t!=="ping") onMsg(d); }; conn.fast=ch; }catch(e){ conn.fast=null; } }
// Hızlı kanal ancak karşı taraf "seni oradan duyuyorum" dediği sürece kullanılır; yoksa her şey sağlam kanaldan gider
function sendFast(conn,m){ const f=conn.fast, now=Date.now(), open=f&&f.readyState==="open", ok=now-(conn.heard||0)<1200?1:0;
  if(open&&now-(conn.acked||0)<1200){ if(f.bufferedAmount<8000) try{ f.send(JSON.stringify({...m,ok})); return; }catch(e){} else return; }
  if(open&&now-(conn.probe||0)>300){ conn.probe=now; try{ f.send(JSON.stringify({t:"ping",ok})); }catch(e){} }
  try{ const dc=conn.dataChannel; if(conn.open&&!(dc&&dc.bufferedAmount>16000)) conn.send(m); }catch(e){} }
/* Arkadaşın hareketi: gelen noktalar kendi saatiyle saklanır, ağ dalgalanmasına göre ayarlanan küçük bir gecikmeyle oynatılır */
class Track{
  constructor(){ this.b=[]; this.off=null; this.jit=40; this.delay=120; this.x=this.y=0; this.moving=false; }
  push(ts,x,y,now){ let n=this.b.length; if(n&&ts<this.b[n-1].ts-2000){ this.b=[]; this.off=null; } else if(n&&ts<=this.b[n-1].ts) return; n=this.b.length; const lag=now-ts;
    this.off=this.off===null||lag<this.off?lag:this.off+.15; this.jit=Math.max(lag-this.off,this.jit*.995);
    const l=this.b[n-1]; if(l&&Math.hypot(x-l.x,y-l.y)>70) this.b=[]; this.b.push({ts,x,y}); if(this.b.length>40) this.b.shift(); }
  step(now,dt){ const b=this.b; if(!b.length) return; const want=Math.min(400,Math.max(110,75+this.jit*1.15)); this.delay+=(want-this.delay)*Math.min(1,dt*1.5);
    const t=now-this.off-this.delay; while(b.length>2&&b[1].ts<=t) b.shift(); const p=b[0], q=b[1]||p, k=q===p?1:Math.max(0,Math.min(1,(t-p.ts)/(q.ts-p.ts)));
    const nx=p.x+(q.x-p.x)*k, ny=p.y+(q.y-p.y)*k; const mv=Math.hypot(q.x-p.x,q.y-p.y)>.4&&k<1; this.idle=mv?0:(this.idle||0)+dt; this.moving=this.idle<.09; this.x=nx; this.y=ny; }
}
const facing=(dx,dy,f)=> !dx&&!dy?f:Math.abs(dx)>Math.abs(dy)*.8?(dx>0?2:3):(dy<0?1:0);
function moveWithCollision(p,dx,dy){
  const ok=(x,y)=>!(solid(x-4>>4,y-4>>4)||solid(x+4>>4,y-4>>4)||solid(x-4>>4,y+1>>4)||solid(x+4>>4,y+1>>4));
  if(ok(p.x+dx,p.y)) p.x+=dx;
  if(ok(p.x,p.y+dy)) p.y+=dy;
}
/* Mac'te sekme arkada kalsa bile saat yavaşlamasın diye zamanlayıcı ayrı iş parçacığında */
function steady(fn,ms){ try{ const w=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),"+ms+")"]))); w.onmessage=fn; w.onerror=()=>setInterval(fn,ms); }catch(e){ setInterval(fn,ms); } }

/* ===================================================== */
/*  ODA SAHİBİ (Mac): durumu tutar, doğrular, dağıtır     */
/* ===================================================== */
let MODE=null;
const Host = {
  view:{}, peer:null, code:null, conns:new Map(), // peerId -> {conn, role}
  state:null,
  log(t){ const l=$("log"); l.textContent = new Date().toLocaleTimeString("tr-TR")+"  "+t+"\n"+l.textContent.slice(0,3000); },
  fresh(code){ return {code, round:0, players:{}, coins:makeCoins(0), sikke:{}, savedAt:0}; },
  start(resume){
    MODE="host"; hideScreens(); $("hostPanel").classList.remove("hidden"); keepAwake();
    const saved = store.get("marti-host-v2",null);
    this.state = (resume && saved) ? saved : this.fresh(randCode());
    for(const k in this.state.players) this.state.players[k].on=false;
    this.code=this.state.code; $("hCode").textContent=this.code;
    this.open(0);
    steady(()=>this.broadcast(),50); setInterval(()=>this.renderPanel(),2000); $("hVer").textContent="Sürüm "+VER;
    setInterval(()=>this.save(),3000);
    this.renderPanel(); requestAnimationFrame(t=>this.draw(t));
  },
  open(tries){
    peerReady(()=>{
      this.peer = new Peer(PREFIX+this.code,{debug:1});
      this.peer.on("open",()=>{ $("hStatus").textContent="Oda açık. Telefonlardan bu kodla girin."; this.log("Oda açıldı: "+this.code); });
      this.peer.on("connection",c=>this.accept(c));
      this.peer.on("disconnected",()=>{ $("hStatus").textContent="Bağlantı servisi koptu, yeniden bağlanıyor…"; try{ this.peer.reconnect(); }catch(e){} });
      this.peer.on("error",e=>{
        this.log("Hata: "+e.type);
        if(e.type==="unavailable-id"){ $("hStatus").textContent="Kod hâlâ meşgul, birkaç saniye içinde tekrar deneniyor…"; this.peer.destroy(); if(tries<10) setTimeout(()=>this.open(tries+1),4000); }
        else if(e.type==="network"||e.type==="server-error"||e.type==="socket-error"){ $("hStatus").textContent="İnternet sorunu, tekrar deneniyor…"; setTimeout(()=>{ try{ this.peer.reconnect(); }catch(_){} },3000); }
      });
    });
  },
  accept(c){
    c.on("open",()=>{ this.conns.set(c.peer,{conn:c,role:null}); fastChannel(c,d=>this.onData(c,d)); this.send(c,{t:"roles",v:VER,taken:this.takenRoles()}); });
    c.on("data",d=>this.onData(c,d));
    c.on("close",()=>this.drop(c));
    c.on("error",()=>this.drop(c));
  },
  drop(c){
    const e=this.conns.get(c.peer); this.conns.delete(c.peer);
    if(e&&e.role&&this.state.players[e.role]){ this.state.players[e.role].on=false; this.log(ROLE[e.role].name+" bağlantısı koptu"); this.renderPanel(); }
  },
  takenRoles(){ return Object.values(this.state.players).filter(p=>p.on).map(p=>p.role); },
  send(c,m){ try{ if(c.open) c.send(m); }catch(e){} },
  onData(c,d){
    const e=this.conns.get(c.peer); if(!e||!d||typeof d!=="object") return;
    if(d.t==="join"){
      if(d.v!==VER){ this.send(c,{t:"deny",reason:"Oyunun yeni sürümü var. Sayfayı yenile.",taken:this.takenRoles()}); this.log("Eski sürümle gelen telefon var, sayfayı yenilesin"); return; }
      const want=d.role, P=this.state.players[want];
      if(!ROLE[want]) return;
      if(P && P.on && P.token!==d.token){ this.send(c,{t:"deny",reason:"Bu rol alınmış.",taken:this.takenRoles()}); return; }
      if(P && !P.on && P.token!==d.token && P.token){ this.send(c,{t:"deny",reason:"Bu rol başka birine ait. Ona ait telefonla girilmeli.",taken:this.takenRoles()}); return; }
      // aynı rolde eski bağlantı varsa kopar
      for(const [id,o] of this.conns) if(o.role===want && id!==c.peer){ try{o.conn.close();}catch(_){} this.conns.delete(id); }
      const p = P || {role:want, token:d.token, x:START.x+(ROLES.findIndex(r=>r.id===want)-3)*18, y:START.y, f:0};
      p.name=(d.name||"").slice(0,14); p.on=true; p.token=d.token; p.moving=false; p.ts=0;
      this.state.players[want]=p; e.role=want;
      this.state.sikke[want]=this.state.sikke[want]||0;
      this.send(c,{t:"welcome",role:want,x:p.x,y:p.y,sikke:this.state.sikke[want]});
      this.log((P?"Geri döndü: ":"Katıldı: ")+ROLE[want].name+(p.name?" ("+p.name+")":""));
      this.renderPanel(); return;
    }
    if(!e.role) return;
    const p=this.state.players[e.role];
    if(d.t==="pos"){
      if(!(d.ts>(p.ts||0))) return;   // geç kalan eski paket
      const dist=Math.hypot(d.x-p.x,d.y-p.y);
      if(dist<60 && !solid(d.x>>4,d.y>>4)){ p.x=d.x; p.y=d.y; p.ts=d.ts; p.moving=!!d.m; p.f=d.f&3; p.seen=Date.now(); }
      else if(Date.now()-(p.fixAt||0)>150){ p.fixAt=Date.now(); this.send(c,{t:"fix",x:p.x,y:p.y}); }
    } else if(d.t==="door"){
      const n=doorNear(p.x,p.y), q=n&&n.id===d.id&&ROOMS.find(k=>k.id===d.id); if(!q) return;
      const i=ROLES.findIndex(k=>k.id===e.role)-3; if(n.out){ p.x=q.ox; p.y=q.oy+5; p.f=0; } else { p.x=q.ix+i*3; p.y=q.iy-6; p.f=1; }
      p.fixAt=Date.now(); this.send(c,{t:"fix",x:p.x,y:p.y,door:1,f:p.f}); this.log(ROLE[e.role].name+(n.out?" dışarı çıktı: ":" içeri girdi: ")+q.name);
    } else if(d.t==="sig" && SIGNAL_TEXT[d.s]){
      p.sig=d.s; p.sigAt=Date.now();
      this.log(ROLE[e.role].name+": "+SIGNAL_TEXT[d.s]);
    } else if(d.t==="pick"){
      // aynı parayı iki kişi alırsa yalnız ilk gelen kazanır
      const i=this.state.coins.findIndex(k=>k.id===d.id);
      if(i>=0 && Math.hypot(this.state.coins[i].x-p.x,this.state.coins[i].y-p.y)<24){
        this.state.coins.splice(i,1); this.state.sikke[e.role]=(this.state.sikke[e.role]||0)+1;
        this.send(c,{t:"sikke",n:this.state.sikke[e.role]}); this.renderPanel();
      }
    }
  },
  broadcast(){
    const now=Date.now();
    const players=Object.values(this.state.players).map(p=>({role:p.role,name:p.name,x:Math.round(p.x*10)/10,y:Math.round(p.y*10)/10,ts:p.ts||0,on:p.on,moving:p.moving,f:p.f||0,sig:(p.sig&&now-p.sigAt<4000)?p.sig:null,sigAge:p.sigAt?now-p.sigAt:99999}));
    const msg={t:"state",n:now,players,coins:this.state.coins};
    for(const {conn,role} of this.conns.values()) if(role) sendFast(conn,msg);
  },
  save(){ this.state.savedAt=Date.now(); store.set("marti-host-v2",this.state); },
  renderPanel(){
    $("hPlayers").innerHTML = ROLES.map(r=>{ const p=this.state.players[r.id];
      const st = !p?"boş":!p.on?"koptu":Date.now()-(p.seen||0)>3000?"bağlı, hareket gelmiyor":"bağlı";
      return `<li class="${p&&p.on?"":"off"}"><span class="dot" style="background:${r.color}"></span><b>${r.name}</b>&nbsp;<span>${p&&p.name?p.name:""}</span><span style="margin-left:auto">${st} · ${this.state.sikke[r.id]||0} sikke</span></li>`; }).join("");
  },
  draw(now){
    requestAnimationFrame(t=>this.draw(t));
    if(now-(this.last||0)<50) return; this.last=now;   // Mac ekranında bütün şehir, saniyede 20 kare yeter
    const ox=324*DPR, vw=(X1-X0+2)*T, scale=Math.max(Math.min((cv.width-ox)/vw,cv.height/(HW*T)),.2), n=Date.now();
    ctx.setTransform(1,0,0,1,0,0); ctx.fillStyle="#12101c"; ctx.fillRect(0,0,cv.width,cv.height);
    const oy=Math.max(0,(cv.height-HW*T*scale)/2);
    const ps=Object.values(this.state.players).map(p=>{ const o=outside(p), v=this.view[p.role]||(this.view[p.role]={x:o.x,y:o.y}), far=Math.hypot(o.x-v.x,o.y-v.y)>80; v.x+=(o.x-v.x)*(far?1:.4); v.y+=(o.y-v.y)*(far?1:.4); return {...p,x:v.x,y:v.y,name:(p.name||ROLE[p.role].name)+(o.in?" (içeride)":""),sigAt:p.sig?now-(n-p.sigAt):-1e9}; });
    paintScene((X0-1)*T,0,scale,ox,oy,ps,this.state.coins,null,now,true);
    ctx.fillStyle="#12101c"; ctx.fillRect(0,oy+HW*T*scale,cv.width,cv.height);
    ctx.fillStyle="#12101c"; ctx.fillRect(0,0,ox,cv.height);
  },
};
$("bBackup").onclick=()=>{ Host.save(); const b=new Blob([JSON.stringify(Host.state,null,1)],{type:"application/json"}); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="marti-yedek-"+Host.code+".json"; a.click(); };
$("bReset").onclick=()=>{ Host.state.round++; Host.state.coins=makeCoins(Host.state.round); Host.log("Paralar yenilendi"); };

/* ===================================================== */
/*  OYUNCU (telefon)                                      */
/* ===================================================== */
const Client = {
  peer:null, conn:null, code:null, name:"", role:null, tok:null,
  me:{x:START.x,y:START.y,moving:false,f:0}, others:new Map(), coins:[], sikke:0,
  touch:null, lastSend:0, picking:new Set(), retry:0, joined:false,
  connect(code,name){
    MODE="client"; this.code=code; this.name=name;
    const saved=store.get("marti-client-v2",null);
    this.tok = (saved && saved.code===code && saved.tok) ? saved.tok : token();
    this.role = (saved && saved.code===code && saved.role) || null;
    $("mJoin").textContent="Bağlanıyor…";
    peerReady(()=>{
      if(!this.peer || this.peer.destroyed){
        this.peer=new Peer({debug:1});
        this.peer.on("error",e=>{ if(e.type==="peer-unavailable" && !this.joined){ $("mJoin").textContent="Bu kodla açık oda yok. Mac'te oda açık mı?"; } else this.netLost(); });
        this.peer.on("disconnected",()=>{ try{ this.peer.reconnect(); }catch(_){} });
      }
      const go=()=>{
        const c=this.peer.connect(PREFIX+code,{reliable:true}); this.conn=c;
        c.on("open",()=>{ this.retry=0; this.lastN=0; fastChannel(c,d=>this.onData(d)); $("hNet").textContent="Bağlı"; $("hNet").className="pill ok"; });
        c.on("data",d=>this.onData(d));
        c.on("close",()=>this.netLost());
      };
      if(this.peer.open) go(); else this.peer.once("open",go);
    });
  },
  netLost(){
    $("hNet").textContent="Bağlantı koptu, yeniden bağlanıyor…"; $("hNet").className="pill";
    if(this.retry++<20) setTimeout(()=>{ if(!this.conn||!this.conn.open) this.connect(this.code,this.name); },2000);
  },
  pickRole(role){ this.role=role; this.send({t:"join",v:VER,role,name:this.name,token:this.tok}); },
  send(m){ try{ if(this.conn&&this.conn.open) this.conn.send(m); }catch(e){} },
  onData(d){
    if(d.t==="roles"){
      if(d.v&&d.v!==VER){ // Mac başka sürümde: önce kendimizi tazele, yine farklıysa haber ver
        let was=null; try{ was=sessionStorage.getItem("v"); sessionStorage.setItem("v",d.v); }catch(e){}
        if(was!==d.v){ store.set("marti-client-v2",{...(store.get("marti-client-v2",{})||{}),code:this.code,name:this.name}); location.replace(location.pathname+"?v="+d.v+"&oda="+this.code); return; }
        $("mJoin").textContent="Mac'teki oyun eski sürümde. Mac'te sayfayı yenile."; return; }
      // daha önce bu odada rol aldıysak doğrudan geri dön
      if(this.role){ this.pickRole(this.role); return; }
      this.showRoles(d.taken);
    } else if(d.t==="deny"){
      this.role=null; $("mRole").textContent=d.reason; this.showRoles(d.taken);
    } else if(d.t==="welcome"){
      this.role=d.role; this.me.x=d.x; this.me.y=d.y; this.sikke=d.sikke;
      store.set("marti-client-v2",{code:this.code,tok:this.tok,role:d.role,name:this.name});
      this.enter();
    } else if(d.t==="state"){
      if(!this.joined||d.n<=(this.lastN||0)) return; this.lastN=d.n;
      const seen=new Set();
      for(const p of d.players){
        seen.add(p.role);
        if(p.role===this.role) continue;
        const o=this.others.get(p.role)||{x:p.x,y:p.y,tr:new Track()};
        if(p.ts) o.tr.push(p.ts,p.x,p.y,Date.now()); else { o.x=p.x; o.y=p.y; } o.role=p.role; o.name=p.name; o.on=p.on; o.f=p.f;
        if(p.sig && (o.sig!==p.sig || performance.now()-o.sigAt>4000)){ o.sig=p.sig; o.sigAt=performance.now()-p.sigAge; }
        if(!p.sig) o.sig=null;
        this.others.set(p.role,o);
      }
      this.coins=d.coins;
      this.renderTeam(d.players);
    } else if(d.t==="fix"){ this.me.x=d.x; this.me.y=d.y; if(d.door){ this.me.f=d.f; this.doorAt=0; const v=$("fade"); v.style.transition="none"; v.style.opacity=1; v.offsetWidth; v.style.transition="opacity .35s"; v.style.opacity=0; } }
    else if(d.t==="sikke"){ this.sikke=d.n; this.updateMe(); if(navigator.vibrate) navigator.vibrate(20); }
  },
  showRoles(taken){
    show("sRole");
    $("roles").innerHTML = ROLES.map(r=>`<button data-r="${r.id}" ${taken.includes(r.id)?"disabled":""}><i></i><b>${r.name}</b><span class="st">${taken.includes(r.id)?"alındı":"boş"}</span></button>`).join("");
    $("roles").querySelectorAll("button").forEach(b=>b.firstChild.append(fullBody(b.dataset.r,2)));
    $("roles").querySelectorAll("button").forEach(b=>b.onclick=()=>{ $("mRole").textContent=""; this.pickRole(b.dataset.r); });
  },
  enter(){
    if(this.joined){ return; } this.joined=true;
    if(document.activeElement) document.activeElement.blur(); scrollTo(0,0);
    hideScreens(); document.body.classList.add("playing"); $("hud").classList.remove("hidden");
    keepAwake(); this.updateMe(); this.bindInput();
    let last=performance.now();
    const loop=now=>{ const dt=Math.min(0.05,(now-last)/1000); last=now; this.tick(dt,now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  },
  updateMe(){ const r=ROLE[this.role]; $("hMe").innerHTML=`<b style="color:${r.color}">${r.name}</b> · ${this.sikke} sikke · Oda ${this.code}`; },
  renderTeam(players){
    const t=$("team"); if(!t.children.length) ROLES.forEach(r=>{ const d=document.createElement("div"); d.style.borderColor=r.color; d.append(portrait(r.id,30)); t.append(d); });
    ROLES.forEach((r,i)=>{ const p=players.find(q=>q.role===r.id); t.children[i].className=p&&p.on?"":"off"; });
  },
  bindInput(){
    // görünmez analog: sol yarıda parmağın değdiği yer merkez olur, kaydırdığın yöne yürür
    const down=e=>{ if(this.touch||e.clientX>innerWidth*.5||(e.target.closest&&e.target.closest("button"))) return; this.touch={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY}; };
    const move=e=>{ const t=this.touch; if(!t||t.id!==e.pointerId) return; t.x=e.clientX; t.y=e.clientY;
      const vx=t.x-t.ox, vy=t.y-t.oy, l=Math.hypot(vx,vy); if(l>STICK){ t.ox=t.x-vx/l*STICK; t.oy=t.y-vy/l*STICK; } }; // merkez parmağı takip eder, geri dönüş hızlı olur
    const up=e=>{ if(this.touch&&this.touch.id===e.pointerId) this.touch=null; };
    addEventListener("blur",()=>{ this.touch=null; }); document.addEventListener("visibilitychange",()=>{ this.touch=null; });
    addEventListener("pointerdown",down); addEventListener("pointermove",move);
    addEventListener("pointerup",up); addEventListener("pointercancel",up);
    $("act").onpointerdown=()=>{ const d=this.near; if(d&&performance.now()-(this.doorAt||-1e9)>800){ this.doorAt=performance.now(); this.send({t:"door",id:d.id}); } };
    document.querySelectorAll("#signals button").forEach(b=>b.onpointerdown=()=>{   // yürürken öbür parmakla da çalışsın
      this.send({t:"sig",s:b.dataset.s}); this.me.sig=b.dataset.s; this.me.sigAt=performance.now();
    });
  },
  tick(dt,now){
    const r=ROLE[this.role], me=this.me;
    let dx=0,dy=0;
    if(this.touch){
      const vx=this.touch.x-this.touch.ox, vy=this.touch.y-this.touch.oy, len=Math.hypot(vx,vy);
      if(len>7){ const k=Math.min(1,.45+.55*len/STICK); dx=vx/len*k; dy=vy/len*k; } // az kaydır: yavaş, çok kaydır: hızlı
    }
    const speed=52+r.hiz*3.5;
    me.moving = dx!==0||dy!==0; me.f=facing(dx,dy,me.f);
    if(me.moving) moveWithCollision(me,dx*speed*dt,dy*speed*dt);
    // para toplama isteği (karar oda sahibinde)
    for(const c of this.coins) if(!this.picking.has(c.id) && Math.hypot(c.x-me.x,c.y-me.y)<12){ this.picking.add(c.id); this.send({t:"pick",id:c.id}); }
    if(now-this.lastSend>48&&this.conn){ this.lastSend=now; sendFast(this.conn,{t:"pos",ts:Date.now(),x:Math.round(me.x*10)/10,y:Math.round(me.y*10)/10,m:me.moving,f:me.f}); }
    // diğerlerini yumuşak taşı
    const wall=Date.now(); for(const o of this.others.values()) if(o.tr.b.length){ o.tr.step(wall,dt); o.x=o.tr.x; o.y=o.tr.y; o.moving=o.tr.moving; }
    const dn=doorNear(me.x,me.y), ab=$("act"); if((dn?dn.t:"")!==this.actT){ this.actT=dn?dn.t:""; ab.textContent=this.actT; ab.classList.toggle("hidden",!dn); } this.near=dn;
    // çiz
    const scale=gameScale(), all=[...this.others.values(),{...me,role:this.role,name:this.name,on:true}];
    const myRoom=roomAt(me.x,me.y), seen=all.filter(p=>roomAt(p.x,p.y)===myRoom);
    const vw=cv.width/scale, vh=cv.height/scale; let camX=me.x-vw/2, camY=me.y-12-vh/2;
    if(myRoom){ const m=10, fit=(c,a,len,v)=>len+2*m<=v?a+len/2-v/2:Math.max(a-m,Math.min(a+len+m-v,c)); camX=fit(camX,myRoom.x,myRoom.w,vw); camY=fit(camY,myRoom.y,myRoom.h,vh); }
    paintScene(camX,camY,scale,0,0,seen,this.coins,{...me,role:this.role},now);
    if(!myRoom) drawArrows({role:this.role},all.map(p=>({...p,...outside(p)})),camX,camY,scale);
    this.drawMini(all,now);
  },
  drawMini(all,now){
    const c=$("mini"), g=c.getContext("2d"); if(now-(this.lm||0)<200) return; this.lm=now;
    g.drawImage(MINI,0,0);
    for(const k of this.coins) R(g,"#f0b83e",k.x/T-X0,k.y/T,1,1);
    for(const p of all){ if(!p.on) continue; const q=outside(p), x=q.x/T-X0|0, y=q.y/T|0; R(g,p.role===this.role?"#fff":INK,x-1,y-1,3,3); R(g,ROLE[p.role].color,x,y,1,1); if(p.role!==this.role) R(g,ROLE[p.role].color,x-1,y,3,1),R(g,ROLE[p.role].color,x,y-1,1,3); }
  },
};

/* iPhone çift dokunma / iki parmak yakınlaştırması ve uzun basma büyüteci kapalı */
for(const ev of ["gesturestart","gesturechange","dblclick","contextmenu"]) document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
for(const ev of ["touchstart","touchmove","touchend"]) document.addEventListener(ev,e=>{ if(document.body.classList.contains("playing")||e.touches.length>1) if(e.cancelable) e.preventDefault(); },{passive:false});

/* ---------- Başlangıç düğmeleri ---------- */
if(store.get("marti-host-v2",null)) $("bResume").classList.remove("hidden");
$("bHost").onclick=()=>Host.start(false);
$("bResume").onclick=()=>Host.start(true);
$("bJoin").onclick=()=>{ const s=store.get("marti-client-v2",null); if(s){ $("iCode").value=s.code; $("iName").value=s.name||""; } show("sJoin"); };
$("bBack").onclick=()=>show("sStart");
$("bConnect").onclick=()=>{
  const code=$("iCode").value.trim().toUpperCase(), name=$("iName").value.trim();
  if(code.length!==4){ $("mJoin").textContent="Kod 4 harfli olmalı."; return; }
  Client.connect(code,name);
};
$("iCode").addEventListener("keydown",e=>{ if(e.key==="Enter") $("iName").focus(); });
$("iName").addEventListener("keydown",e=>{ if(e.key==="Enter") $("bConnect").click(); });

/* Açılış ekranının arkasında yaşayan şehir */
(function intro(now){ if(Client.joined||MODE==="host") return; requestAnimationFrame(intro); if(!now||now-(intro.l||0)<40) return; intro.l=now;
  const s=gameScale(), cx=START.x+430+Math.sin(now/16000)*330, cy=20.5*T;
  const im=renderScene({x:Math.floor(cx-cv.width/s/2),y:Math.floor(cy-cv.height/s/2),w:Math.ceil(cv.width/s)+1,h:Math.ceil(cv.height/s)+1},[],[],null,now);
  ctx.setTransform(1,0,0,1,0,0); ctx.imageSmoothingEnabled=false; ctx.drawImage(im,0,0,im.width*s,im.height*s); })();

{ const q=new URLSearchParams(location.search).get("oda"); if(q){ $("bJoin").click(); $("iCode").value=q; Client.connect(q,$("iName").value); } }
