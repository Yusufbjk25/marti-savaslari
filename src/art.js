/* ===== PİKSEL ART: her şey kodla çizilir, dışarıdan görsel yok ===== */
const T=16, W=96, HW=50, H=68, X0=11, X1=84;
function mk(w,h){ const c=document.createElement("canvas"); c.width=w; c.height=h; return [c,c.getContext("2d")]; }
function RNG(s){ return ()=> (s=(s*16807)%2147483647)/2147483647; }
function R(g,c,x,y,w,h){ g.fillStyle=c; g.fillRect(x|0,y|0,w|0,h|0); }
function shade(hex,k){ const n=parseInt(hex.slice(1),16); const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));
  return "#"+[n>>16,(n>>8)&255,n&255].map(v=>f(v).toString(16).padStart(2,"0")).join(""); }
const INK="#17131f";
function outline(c,col=INK){ // siluetin çevresine 1 piksel koyu çizgi
  const [o,g]=mk(c.width,c.height), [s,sg]=mk(c.width,c.height);
  sg.drawImage(c,0,0); sg.globalCompositeOperation="source-in"; sg.fillStyle=col; sg.fillRect(0,0,c.width,c.height);
  for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]) g.drawImage(s,x,y);
  g.drawImage(c,0,0); return o;
}
function fromMap(rows,pal){ const [c,g]=mk(rows[0].length+2,rows.length+2);
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{ if(pal[ch]) R(g,pal[ch],x+1,y+1,1,1); })); return outline(c); }

/* ---------- Karakterler ---------- */
const LOOK={
  kavgaci:  {skin:"#d99a6c",hair:"#2b1d1a",top:"#d9482f",leg:"#33384f",shoe:"#e9e2d0"},
  cansimidi:{skin:"#f3c9a0",hair:"#8a4a24",top:"#f4c63c",leg:"#4a6a8c",shoe:"#7a3f2a"},
  metalci:  {skin:"#e3ad80",hair:"#4a3a30",top:"#8d9baa",leg:"#56657a",shoe:"#2c2522"},
  haritaci: {skin:"#f0c49a",hair:"#5a3520",top:"#3f9f78",leg:"#6b5640",shoe:"#3a2a20"},
  lafebesi: {skin:"#c98a5e",hair:"#1f1626",top:"#9a58cf",leg:"#2e2a45",shoe:"#c9a14a"},
  elicabuk: {skin:"#efc39b",hair:"#3a2a22",top:"#3f86d6",leg:"#262b3d",shoe:"#d8dde6"},
  firca:    {skin:"#f7d2b0",hair:"#c2552c",top:"#ef7fa8",leg:"#3d3f5c",shoe:"#8a4a5c"},
};
const SW=22, SH=30; // ayak noktası: x=11, y=28
function drawChar(role,dir,fr){ // dir 0 ön, 1 arka, 2 sağ yan
  const [c,g]=mk(SW,SH), L=LOOK[role], b=fr?1:0, y=2+b;
  const sk=L.skin, sk2=shade(sk,-.18), h=L.hair, h2=shade(h,.22), t=L.top, t2=shade(t,-.25), t3=shade(t,.25), lg=L.leg, lg2=shade(lg,-.25);
  const wide=role==="kavgaci"?1:0;
  // bacaklar
  if(dir===2){ const a=fr===1?2:fr===2?-2:0;
    R(g,lg2,10-a,21,3,5); R(g,shade(L.shoe,-.25),10-a,26,4,2);
    R(g,lg,9+a,21,3,5); R(g,L.shoe,9+a,26,4,2);
  } else { const l=fr===1?1:0, r=fr===2?1:0;
    R(g,lg,7,21,3,5-l); R(g,L.shoe,7,26-l,3,2); R(g,lg,12,21,3,5-r); R(g,L.shoe,12,26-r,3,2); R(g,lg2,10,21,2,2); }
  // gövde
  if(dir===2){ R(g,t,8,y+12,7,8); R(g,t2,8,y+12,2,8); R(g,t3,13,y+12,2,1);
    const a=fr===1?-2:fr===2?2:0; R(g,t2,10+a,y+14,3,5); R(g,sk,10+a,y+18,3,2);
  } else { R(g,t,6-wide,y+12,10+2*wide,8); R(g,t2,6-wide,y+18,10+2*wide,2); R(g,t3,7,y+12,8,1);
    const a=fr===1?1:0,d=fr===2?1:0; R(g,t2,4-wide,y+13-a,2,5); R(g,t2,16+wide,y+13-d,2,5); R(g,sk,4-wide,y+18-a,2,2); R(g,sk,16+wide,y+18-d,2,2); }
  // kafa
  R(g,sk,6,y+3,10,9); R(g,sk,5,y+6,1,3); R(g,sk,16,y+6,1,3); R(g,sk2,6,y+11,10,1);
  R(g,h,6,y+1,10,3); R(g,h,5,y+3,12,2); R(g,h2,8,y+1,4,1);
  if(dir===1){ R(g,h,5,y+3,12,7); R(g,h2,8,y+3,5,1); }
  else if(dir===2){ R(g,h,5,y+3,6,6); R(g,INK,14,y+6,1,3); R(g,"#e88f7a",13,y+9,2,1); }
  else { R(g,h,5,y+4,2,3); R(g,h,15,y+4,2,3); R(g,INK,8,y+6,1,3); R(g,INK,13,y+6,1,3); R(g,"#fff",8,y+6,1,1); R(g,"#fff",13,y+6,1,1); R(g,"#e88f7a",7,y+9,1,1); R(g,"#e88f7a",14,y+9,1,1); R(g,sk2,10,y+10,2,1); }
  // role özgü parçalar
  if(role==="kavgaci"){ // sargılı yumruklar, alın bandı, kapüşon
    R(g,"#f1ead8",5,y+4,12,1); if(dir===1){ R(g,"#f1ead8",10,y+5,2,3); R(g,t2,7,y+11,8,3); }
    if(dir===2){ const a=fr===1?-2:fr===2?2:0; R(g,"#f1ead8",10+a,y+17,3,3); } else { R(g,"#f1ead8",3,y+17,3,3); R(g,"#f1ead8",16,y+17,3,3); }
    if(dir===0) R(g,"#f1ead8",10,y+13,1,3),R(g,"#f1ead8",12,y+13,1,2);
  } else if(role==="cansimidi"){ // uzun saç ve gövdeye asılı can simidi
    if(dir===0){ R(g,h,4,y+4,2,8); R(g,h,16,y+4,2,8); }
    if(dir===1){ R(g,h,5,y+3,12,11); R(g,h2,7,y+8,1,5); R(g,h2,13,y+8,1,5); }
    if(dir===2){ R(g,h,4,y+4,5,9); }
    const cx=dir===2?8:11, cy=y+16; for(let k=0;k<20;k++){ const a=k/20*6.283; R(g,k%5<3?"#e5502e":"#fff6e6",cx+Math.cos(a)*4.4,cy+Math.sin(a)*3.4,2,2); }
  } else if(role==="metalci"){ // gözlük, tulum, İngiliz anahtarı
    R(g,"#3a2c24",5,y+3,12,2); if(dir!==1){ const x=dir===2?12:7; R(g,"#f2a93b",x,y+2,3,3); if(!dir) R(g,"#f2a93b",12,y+2,3,3); R(g,"#fff0b8",x,y+2,1,1); }
    if(dir===0){ R(g,"#a86a3a",8,y+14,6,6); R(g,"#c98a52",8,y+14,6,1); R(g,"#7a4a28",10,y+16,2,2); }
    if(dir!==2){ R(g,"#d3dbe3",18,y+13,2,7); R(g,"#d3dbe3",17,y+12,1,2); R(g,"#d3dbe3",20,y+12,1,2); }
  } else if(role==="haritaci"){ // yuvarlak gözlük, şapka, sırtta rulo harita
    R(g,"#7a5a34",5,y+1,12,2); R(g,"#93703f",7,y-1,8,3); R(g,"#4a341c",7,y+1,8,1);
    if(dir===0){ R(g,"#2b2230",7,y+5,3,1); R(g,"#2b2230",12,y+5,3,1); R(g,"#2b2230",10,y+6,2,1); for(const q of [7,12]){ R(g,"#d8f4ff",q,y+6,3,3); R(g,INK,q+1,y+6,1,3); } }
    if(dir===1){ for(let i=0;i<9;i++) R(g,i%4?"#f0dfb4":"#c4a56a",6+i,y+19-i,3,3); }
    if(dir===2){ R(g,"#2b2230",13,y+5,3,1); R(g,"#f0dfb4",5,y+10,3,9); R(g,"#c4a56a",5,y+10,3,1); }
    if(dir===0) R(g,"#f0dfb4",16,y+8,2,5),R(g,"#c4a56a",16,y+8,2,1);
  } else if(role==="lafebesi"){ // kabarık kıvırcık saç, altın atkı
    for(const [a,b2] of [[4,2],[3,4],[3,7],[5,0],[8,-1],[11,-1],[14,0],[16,2],[17,4],[17,7]]) R(g,(a+b2)%2?h:h2,a,y+b2,3,3);
    if(dir===1) for(const [a,b2] of [[5,8],[8,9],[11,9],[14,8]]) R(g,(a+b2)%2?h:h2,a,y+b2,3,3);
    R(g,"#f0b83e",6,y+11,10,2); R(g,"#c98f24",6,y+13,10,1); if(dir===0) R(g,"#f0b83e",13,y+13,2,5); if(dir===2) R(g,"#f0b83e",7,y+13,2,4);
  } else if(role==="elicabuk"){ // kapüşon ve maske
    R(g,t,5,y,12,4); R(g,t,4,y+2,3,9); R(g,t,15,y+2,3,9); R(g,t3,7,y,7,1);
    if(dir===1){ R(g,t,5,y+1,12,11); R(g,t2,10,y+4,2,7); }
    else if(dir===2){ R(g,t,4,y+1,8,10); R(g,t2,11,y+3,1,8); R(g,t,15,y+2,2,2); R(g,"#1f2436",12,y+9,4,3); R(g,INK,14,y+6,1,2); }
    else { R(g,t2,6,y+4,1,6); R(g,t2,15,y+4,1,6); R(g,h,8,y+4,5,1); R(g,"#1f2436",7,y+9,8,3); R(g,"#39415c",7,y+9,8,1); }
  } else if(role==="firca"){ // bere, boya lekeli önlük, fırça
    R(g,"#c93a63",5,y,12,3); R(g,"#c93a63",4,y+1,5,3); R(g,"#e4688c",7,y,6,1); R(g,"#c93a63",11,y-1,1,1);
    if(dir===0){ R(g,"#f6efe2",8,y+13,6,8); R(g,"#4aa3d8",9,y+15,2,1); R(g,"#f2c53b",12,y+17,1,2); R(g,"#58b56a",9,y+18,1,1); }
    if(dir===2){ R(g,"#f6efe2",12,y+13,3,7); R(g,"#4aa3d8",13,y+15,1,1); }
    if(dir!==2){ R(g,"#a86a3a",18,y+13,1,7); R(g,"#4aa3d8",17,y+10,3,3); }
  }
  return outline(c);
}
function flip(c){ const [o,g]=mk(c.width,c.height); g.translate(c.width,0); g.scale(-1,1); g.drawImage(c,0,0); return o; }
const SPR={}; for(const r in LOOK){ SPR[r]=[0,1,2].map(d=>[0,1,2].map(f=>drawChar(r,d,f))); SPR[r].push(SPR[r][2].map(flip)); }
function portrait(role,size){ const [c,g]=mk(18,18); g.drawImage(SPR[role][0][0],-2,-1); c.style.width=c.style.height=size+"px"; return c; }
function fullBody(role,k){ const c=mk(SW,SH); c[1].drawImage(SPR[role][0][0],0,0); c[0].style.width=SW*k+"px"; c[0].style.height=SH*k+"px"; return c[0]; }

/* ---------- Hayvanlar ---------- */
const GULL=fromMap(["...www....","..wwkw....","..wwwwoo..","..www.....",".gwwww....","ggggwwww..","kggggwww..","..wwwww...","...o.o...."],{w:"#f4f4ee",k:INK,o:"#f0a030",g:"#8f9bab"});
const CROW=fromMap(["...bbb...","..bbyb...","..bbbbgg.",".bbbb....","bbdbbb...","bddbbb...","..bbb....","..g.g...."],{b:"#2c2b3d",d:"#454564",y:"#f5d24a",g:"#6b6f80"});
const cat=(a,b)=>fromMap(["a.a.......","aaaa.....a","akak.....a","aaaaaaaaaa","baaabaaba.",".aaaaaaaa.",".a.a..a.a."],{a,b,k:"#d9f06a"});
const CATS=[cat("#e08a3a","#b5622a"),cat("#3a3644","#55505f"),cat("#e9e2d6","#c7b9a4")];

/* ---------- Binalar ---------- */
const WALLS=["#c9805e","#d9b06a","#8fa7a0","#b9767c","#c7b8a0","#7f93b0","#a98a6a","#9a7f9c"];
const ROOFS=["#a8483a","#8f3f3c","#b5583c","#4a5272","#7a4038"];
function windowPx(g,x,y,w,h,lit,frame,rnd){
  R(g,frame,x-1,y-1,w+2,h+2); R(g,shade(frame,.35),x-2,y+h+1,w+4,1); R(g,shade(frame,-.45),x-1,y+h+2,w+2,1);
  if(lit){ R(g,"#ffd977",x,y,w,h); R(g,"#ffb545",x,y+Math.ceil(h*.55),w,Math.floor(h*.45)); R(g,"#fff3b8",x+1,y+1,2,2);
    if(rnd()<.4){ R(g,"#d9743a",x,y,2,h); R(g,"#d9743a",x+w-2,y,2,h); } }
  else { R(g,"#2c3a57",x,y,w,h); R(g,"#4a6288",x,y,w,2); R(g,"#7f9fc4",x+1,y+1,1,2); }
  R(g,frame,x+(w>>1),y,1,h); R(g,frame,x,y+(h>>1),w,1);
}
function roofPx(g,x,y,w,h,col,rnd){ // kiremit çatı, yanlara doğru daralır
  for(let r=0;r<h;r++){ const k=Math.round((1-r/h)*Math.min(7,w*.1)), yy=y+r, row=(r/4)|0, inR=r%4;
    R(g,inR===3?shade(col,-.42):inR===0?shade(col,.16):col,x+k,yy,w-2*k,1);
    for(let i=(row%2)*2;i<w;i+=4) if(i>k&&i<w-k&&inR<3) R(g,shade(col,-.28),x+i,yy,1,1); }
  for(let i=0;i<w*h/60;i++){ const a=x+8+((rnd()*(w-16)/4)|0)*4, b=y+((rnd()*h/4)|0)*4; R(g,shade(col,rnd()<.5?.22:-.16),a,b,3,2); }
  R(g,shade(col,.35),x+7,y,w-14,1); R(g,shade(col,-.55),x,y+h-1,w,2);
}
function building(w,d,seed,kind){
  const rnd=RNG(seed*7919+17), pw=w*T, big=kind==="okul", dark=kind==="dukkan";
  const floors= kind==="atolye"||dark||kind==="iskele"?1:big?2:(d>=5&&rnd()<.6?3:2);
  const fh=(big?28:22)+(floors-1)*18, rh=Math.max(20,Math.min(d*T+14-fh,36)), sw=pw+4, sh=fh+rh+14;
  const [c,g]=mk(sw,sh), base=sh, x=2, top=base-fh, lights=[];
  const wall=big?"#d8b27a":dark?"#4a3a63":kind==="eczane"?"#dfe6da":kind==="atolye"?"#8c5a48":kind==="iskele"?"#e4d6b4":WALLS[(rnd()*WALLS.length)|0];
  const roof=dark?"#2f2a48":big?"#8f3f3c":kind==="iskele"?"#a8483a":ROOFS[(rnd()*ROOFS.length)|0], frame=dark?"#241b36":shade(wall,rnd()<.5?.45:-.5);
  // duvar
  R(g,wall,x,top,pw,fh); R(g,shade(wall,-.3),x+pw-3,top,3,fh); R(g,shade(wall,.18),x,top,1,fh);
  const wood=!big&&!kind&&rnd()<.4, brick=kind==="atolye"||(!kind&&!wood&&rnd()<.3);
  if(wood) for(let i=top+3;i<base-6;i+=3) R(g,shade(wall,-.16),x,i,pw,1);
  if(brick) for(let i=top,q=0;i<base;i+=4,q++){ R(g,shade(wall,-.24),x,i,pw,1); for(let j=(q%2)*4;j<pw;j+=8) R(g,shade(wall,-.24),x+j,i,1,4); }
  for(let i=0;i<pw*fh/55;i++) R(g,shade(wall,rnd()<.6?-.12:.1),x+rnd()*(pw-3),top+rnd()*fh,1+rnd()*2,1);
  R(g,"#5d5a66",x,base-5,pw,5); for(let j=0;j<pw;j+=6) R(g,"#474452",x+j+(rnd()*2|0),base-5,1,5); R(g,"#77748a",x,base-5,pw,1);
  R(g,shade(wall,-.45),x,top,pw,4); // saçak gölgesi
  const doorX=x+(big||kind?(pw>>1)-6:6+(rnd()*(pw-26)|0));
  // üst katlar
  for(let f=1;f<floors;f++){ const fy=base-(big?28:22)-f*18+5; R(g,shade(wall,.25),x,fy+15,pw,1); R(g,shade(wall,-.35),x,fy+16,pw,1);
    const n=Math.floor((pw-4)/14), gap=(pw-n*8)/(n+1); const cumba=!kind&&f===1&&rnd()<.55?(rnd()*(n-1)|0):-1;
    if(cumba>=0){ const cx=Math.round(x+gap+cumba*(8+gap))-4, cw=Math.round(16+gap+8), cc=shade(wall,.16);
      R(g,shade(wall,-.5),cx+2,fy+15,cw-4,3); R(g,cc,cx,fy-4,cw,19); R(g,shade(cc,-.3),cx+cw-2,fy-4,2,19); R(g,roof,cx-1,fy-6,cw+2,3); R(g,shade(roof,-.4),cx-1,fy-3,cw+2,1); R(g,shade(cc,-.35),cx,fy+14,cw,1); }
    for(let i=0;i<n;i++){ const wx=Math.round(x+gap+i*(8+gap)), lit=rnd()<(big?.45:.5); windowPx(g,wx,fy+1,8,10,lit,frame,rnd); if(lit) lights.push([wx+4,fy+6,15]);
      if(!big&&!kind&&f===floors-1&&cumba<0&&rnd()<.25){ R(g,"#22202c",wx-3,fy+8,14,1); for(let q=0;q<14;q+=2) R(g,"#22202c",wx-3+q,fy+8,1,6); R(g,"#22202c",wx-3,fy+13,14,1); }
      else if(rnd()<.22&&!kind){ R(g,"#8a4a2c",wx-1,fy+12,10,2); R(g,"#4f9a4c",wx-1,fy+10,10,2); R(g,"#e4607a",wx+rnd()*7,fy+10,2,1); R(g,"#f2d15b",wx+rnd()*7,fy+10,1,1); } }
  }
  // zemin kat
  const gy=base-(big?28:22), shop=!kind&&rnd()<.3;
  if(shop||kind==="eczane"){ const ac=kind==="eczane"?"#3f9a6a":["#c2453a","#3a6ea8","#d08a34","#4f8a5a"][(rnd()*4)|0];
    R(g,"#2b2633",x+4,gy+7,pw-8,11); for(let j=6;j<pw-10;j+=11){ if(Math.abs(x+j-doorX)<12&&x+j-doorX>-11) continue; R(g,"#ffcf6a",x+j,gy+9,9,8); R(g,"#ffe9a6",x+j,gy+9,9,2); for(let q=0;q<3;q++) R(g,["#a8483a","#4f8a5a","#7f5a9a"][(rnd()*3)|0],x+j+1+q*3,gy+14,2,3); lights.push([x+j+4,gy+13,18]); }
    for(let j=0;j<pw-4;j+=4){ R(g,(j/4)%2?"#f3ead6":ac,x+2+j,gy+1,4,5); R(g,(j/4)%2?"#cfc3aa":shade(ac,-.25),x+2+j,gy+6,4,2); } R(g,INK,x+2,gy,pw-4,1);
  } else if(kind==="atolye"){ for(let q=0;q<2;q++){ const sx=x+8+q*(pw-44); R(g,INK,sx-1,gy+3,30,16); for(let i=0;i<14;i+=2) R(g,i%4?"#6d7684":"#8c96a4",sx,gy+4+i,28,2); }
    R(g,"#ff9a3c",x+9,gy+13,26,4); R(g,"#ffd27a",x+9,gy+15,26,2); lights.push([x+22,gy+15,30],[x+30,gy+18,20]);
  } else if(kind!=="okul") for(let j=5;j<pw-12;j+=16){ const wx=x+j; if(wx>doorX-11&&wx<doorX+13) continue; const lit=rnd()<.5; windowPx(g,wx,gy+5,9,9,lit,frame,rnd); if(lit) lights.push([wx+4,gy+9,17]); }
  if(big){ // okul: sütunlar ve geniş kapı
    for(let j=8;j<pw-14;j+=18){ if(Math.abs(x+j-doorX)<20) continue; windowPx(g,x+j,gy+7,10,12,rnd()<.6,"#f0dcb0",rnd); lights.push([x+j+5,gy+13,18]); }
    R(g,"#efd9a8",doorX-14,gy-2,40,5); R(g,"#b48c54",doorX-14,gy+3,40,1); for(const q of [-12,-3,12,21]) { R(g,"#f3e2ba",doorX+q,gy+4,4,22); R(g,"#c4a068",doorX+q+3,gy+4,1,22); }
    R(g,"#4a2c22",doorX+2,gy+7,9,19); R(g,"#ffc85c",doorX+3,gy+8,3,8); R(g,"#ffc85c",doorX+7,gy+8,3,8); R(g,"#77748a",doorX-10,base-2,32,2); lights.push([doorX+6,gy+14,34]);
  } else if(kind!=="atolye"){ R(g,frame,doorX-1,gy+5,13,17); R(g,dark?"#7a3fb0":["#6b3d28","#2f5a55","#7a3030","#39507a"][(rnd()*4)|0],doorX,gy+6,11,16); R(g,"rgba(0,0,0,.3)",doorX+5,gy+8,1,14); R(g,"#ffc85c",doorX+1,gy+7,9,3); R(g,"#f0c040",doorX+9,gy+14,1,1); R(g,"#8a879c",doorX-2,base-1,15,1); lights.push([doorX+5,gy+10,16]); }
  if(dark){ R(g,"#b77af0",x+6,gy+7,10,8); R(g,"#e3c4ff",x+6,gy+7,10,2); R(g,"#b77af0",x+pw-16,gy+7,10,8); R(g,"#e3c4ff",x+pw-16,gy+7,10,2); lights.push([x+11,gy+11,26,1],[x+pw-11,gy+11,26,1]); }
  // Akbaba afişi
  if(!kind&&rnd()<.22){ const ax=x+(doorX>x+pw/2?4:pw-14); R(g,"#e9dcc0",ax,gy+6,9,12); R(g,"#a83030",ax+1,gy+7,7,8); R(g,"#fff",ax+3,gy+8,3,3); R(g,"#f0a030",ax+6,gy+9,1,1); R(g,"#fff",ax+2,gy+11,5,3); R(g,"#4a2020",ax+2,gy+16,5,1); }
  // çatı
  roofPx(g,0,top-rh,sw,rh,roof,rnd);
  if(!kind||big) for(let q=0;q<(big?3:1+(rnd()*2|0));q++){ const cx=10+rnd()*(sw-26)|0, cy=top-rh+4+(rnd()*6|0); const k=rnd();
    if(k<.6||big){ R(g,INK,cx-1,cy-9,8,13); R(g,"#8d5a4a",cx,cy-8,6,12); R(g,"#b57a64",cx,cy-8,2,12); R(g,"#3a2c30",cx-1,cy-10,8,2); }
    else { R(g,"#d5dae2",cx,cy-6,7,6); R(g,"#9aa3b3",cx+1,cy-5,5,4); R(g,"#444a5a",cx+3,cy,1,4); R(g,"#e4604a",cx+3,cy-3,1,1); } }
  if(kind==="eczane"){ const cx=x+pw-12, cy=gy-13; R(g,INK,cx-1,cy-1,11,11); R(g,"#1f4a36",cx,cy,9,9); R(g,"#6dffb0",cx+3,cy+1,3,7); R(g,"#6dffb0",cx+1,cy+3,7,3); lights.push([cx+4,cy+4,26,2]); }
  return {img:c,lights,h:sh};
}
function galata(){
  const [c,g]=mk(76,172), cx=38, base=170, lights=[]; const rnd=RNG(99);
  const cyl=(x,y,w,h,col)=>{ for(let i=0;i<w;i++){ const k=i/w; R(g,shade(col,k<.12?-.12:k<.4?.14:k<.65?0:k<.85?-.2:-.38),x+i,y,1,h); } };
  cyl(cx-24,64,48,base-64,"#a89f92");
  for(let y=66;y<base;y+=5){ R(g,"rgba(40,30,40,.28)",cx-24,y,48,1); for(let q=((y/5|0)%2)*4;q<48;q+=8+(rnd()*3|0)) R(g,"rgba(40,30,40,.28)",cx-24+q,y,1,5); }
  for(let i=0;i<60;i++) R(g,rnd()<.5?"rgba(255,240,210,.14)":"rgba(30,20,40,.2)",cx-23+rnd()*44,66+rnd()*98,3,2);
  cyl(cx-27,base-7,54,7,"#847b74"); cyl(cx-26,110,52,3,"#c2b7a6"); cyl(cx-26,84,52,3,"#c2b7a6");
  const win=(x,y,w,h)=>{ R(g,INK,x-1,y-1,w+2,h+2); R(g,"#ffca5c",x,y,w,h); R(g,"#fff0b0",x,y,w,2); lights.push([x+w/2,y+h/2,16]); };
  win(cx-14,92,5,9); win(cx+8,92,5,9); win(cx-3,118,6,10); win(cx-16,132,4,8);
  // seyir balkonu ve kemerli kat
  cyl(cx-28,60,56,6,"#8d8478"); R(g,INK,cx-29,58,58,1); for(let i=-28;i<28;i+=4) R(g,"#2b2633",cx+i,54,1,5); R(g,"#2b2633",cx-28,53,56,1);
  cyl(cx-22,38,44,20,"#b5ab9b"); for(let i=0;i<5;i++) win(cx-19+i*8,43,5,11);
  // külah
  for(let y=0;y<34;y++){ const w=Math.round(26*(y/33)); for(let i=-w;i<w;i++){ const k=(i+w)/(2*w||1); R(g,shade("#4a5878",(k<.35?.18:k<.7?0:-.3)-(y%5===4?.18:0)),cx+i,5+y,1,1); } }
  R(g,"#e0b64a",cx-1,0,2,7); R(g,INK,cx-27,38,54,1);
  // martı sancakları
  for(const q of [-20,12]){ R(g,INK,cx+q-1,66,10,25); R(g,"#a83030",cx+q,67,8,22); R(g,"#fff",cx+q+3,72,3,3); R(g,"#f0a030",cx+q+6,73,1,1); R(g,"#fff",cx+q+1,75,6,4); R(g,"#a83030",cx+q+3,87,2,3); }
  R(g,INK,cx-7,base-23,14,23); R(g,"#4a2c22",cx-6,base-22,12,22); R(g,"#6b4230",cx-6,base-22,2,22); R(g,"#241820",cx,base-22,1,22); R(g,"#f0c040",cx+2,base-11,1,2); lights.push([cx,base-14,34]);
  return {img:outline(c),lights,h:172};
}
/* ---------- Sokak eşyaları ---------- */
function prop(w,h,f){ const [c,g]=mk(w,h); f(g); return outline(c); }
const P={
  lamp:prop(14,42,g=>{ R(g,"#3a3f52",6,10,2,30); R(g,"#565d76",6,10,1,30); R(g,"#3a3f52",4,38,6,3); R(g,"#3a3f52",5,28,4,1); R(g,"#2b2f40",3,1,8,2); R(g,"#ffd873",4,3,6,6); R(g,"#fff6cc",5,4,3,3); R(g,"#2b2f40",3,9,8,1); }),
  crate:prop(16,15,g=>{ R(g,"#a8733f",1,1,13,12); R(g,"#c48f55",1,1,13,3); R(g,"#7a5028",1,4,13,1); R(g,"#7a5028",1,8,13,1); R(g,"#7a5028",5,5,1,8); R(g,"#7a5028",10,5,1,8); }),
  barrel:prop(14,17,g=>{ R(g,"#8a5a3a",2,1,9,14); R(g,"#a8754c",3,1,3,14); R(g,"#4a4f5e",1,4,11,2); R(g,"#4a4f5e",1,11,11,2); R(g,"#c49a6a",3,1,7,2); }),
  bin:prop(13,16,g=>{ R(g,"#3f7a5a",2,3,8,11); R(g,"#58a078",3,3,2,11); R(g,"#2f5a44",1,1,10,3); }),
  bollard:prop(9,11,g=>{ R(g,"#3a3f4f",2,3,4,6); R(g,"#5a6278",1,1,6,3); }),
  table:prop(28,18,g=>{ R(g,"#a83a34",1,8,6,5); R(g,"#7a2824",1,13,2,3); R(g,"#7a2824",5,13,2,3); R(g,"#a83a34",20,8,6,5); R(g,"#7a2824",20,13,2,3); R(g,"#7a2824",24,13,2,3); R(g,"#d9d2c2",9,5,9,4); R(g,"#a79f90",9,9,9,1); R(g,"#6b6474",13,10,2,6); R(g,"#c2452e",11,3,2,3); R(g,"#c2452e",15,4,2,3); R(g,"#fff",11,6,2,1); }),
  simit:prop(34,34,g=>{ R(g,"#c2382e",3,2,28,5); for(let i=3;i<31;i+=6) R(g,"#f6ecd6",i,2,3,5); R(g,"#8a2620",3,7,28,1); R(g,"#e8d9b4",5,8,1,10); R(g,"#e8d9b4",28,8,1,10); R(g,"#bfe0ea",6,9,22,9); for(let i=0;i<5;i++){ const x=7+i*4; R(g,"#c97a30",x,12,3,3); R(g,"#6b3a18",x+1,13,1,1); R(g,"#c97a30",x+1,15,3,2); } R(g,"#c2382e",3,18,28,8); R(g,"#e05a48",3,18,28,2); R(g,"#f0c040",12,21,10,2); for(const x of [7,23]){ R(g,"#2b2633",x,25,6,6); R(g,"#9aa3b3",x+2,27,2,2); } }),
  bush:prop(22,16,g=>{ const r=RNG(5); for(let i=0;i<46;i++){ const a=r()*6.28,k=Math.sqrt(r()); R(g,["#2f6e48","#3f8a52","#245a40","#58a65a"][r()*4|0],10+Math.cos(a)*8*k,8+Math.sin(a)*5*k,3,2); } R(g,"#e4607a",6,5,2,2); R(g,"#f2d15b",13,7,2,2); }),
  barr:prop(20,30,g=>{ for(let y=2;y<28;y+=7){ R(g,"#7a5a3a",1,y,17,4); R(g,"#a07a4c",1,y,17,1); } R(g,"#a83030",4,6,11,14); R(g,"#fff",7,9,4,3); R(g,"#f0a030",11,10,1,1); R(g,"#fff",6,12,7,4); R(g,"#5a4028",2,0,2,29); R(g,"#5a4028",15,0,2,29); }),
};
function tree(seed){ return prop(46,60,g=>{ const r=RNG(seed*331+7); R(g,"#5a3b2c",20,34,6,23); R(g,"#7a5440",20,34,2,23); R(g,"#5a3b2c",17,54,12,3); R(g,"#5a3b2c",14,38,7,2); R(g,"#5a3b2c",25,36,7,2);
  const lay=(col,n,ox,oy,rx,ry)=>{ for(let i=0;i<n;i++){ const a=r()*6.283,k=Math.sqrt(r()); R(g,col,22+ox+Math.cos(a)*rx*k,21+oy+Math.sin(a)*ry*k,4,3); } };
  lay("#1f4d42",230,0,2,19,17); lay("#2c6b4c",190,-1,-1,17,14); lay("#3f8a55",90,-4,-5,13,9); lay("#67ad60",34,-6,-9,9,6); }); }
const TREES=[1,2,3].map(tree);
function ferry(){ const [c,g]=mk(230,86); const r=RNG(3), L=[];
  for(let i=0;i<22;i++) R(g,i<4?"#f4efe2":i<6?"#e0b03a":"#2a2c3c",6+(i>6?(i-6)*.9:0),58+i,218-(i>6?(i-6)*1.8:0),1);
  R(g,"#efe8d8",22,38,186,20); R(g,"#cfc6b4",22,55,186,3); R(g,"#f7f2e6",40,22,150,16); R(g,"#d5ccba",40,36,150,2); R(g,"#a0673c",24,37,182,1); R(g,"#a0673c",42,21,146,1);
  for(let x=28;x<202;x+=11){ const lit=r()<.8; R(g,lit?"#ffd06a":"#3a4a6a",x,43,7,8); R(g,lit?"#fff0b8":"#5a7098",x,43,7,2); if(lit) L.push([x+3,47,16]); }
  for(let x=46;x<184;x+=12){ const lit=r()<.7; R(g,lit?"#ffc85c":"#3a4a6a",x,26,8,7); if(lit) L.push([x+4,29,15]); }
  R(g,"#d8662e",104,2,20,20); R(g,"#f08a4a",106,2,4,20); R(g,"#2a2c3c",103,0,22,5); R(g,"#f7f2e6",52,10,24,12); R(g,"#3a4a6a",54,13,20,5);
  return {img:outline(c),lights:L,h:86}; }

/* ---------- Harita ---------- */
const SOL=new Uint8Array(W*H), GND=new Uint8Array(W*H); // zemin: 0 taş, 1 merdiven, 2 deniz, 3 park, 4 rıhtım
const OBJ=[], LIGHTS=[], LABELS=[], CRITTERS=[], DOORS={};
const solid=(x,y)=> x<0||y<0||x>=W||y>=H||SOL[y*W+x]===1;
function fill(arr,x,y,w,h,v){ for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++) if(i>=0&&j>=0&&i<W&&j<H) arr[j*W+i]=v; }
function put(img,x,y,lights,lift=0){ const o={img,x:Math.round(x-img.width/2),y:Math.round(y-img.height),base:y+lift,w:img.width,h:img.height}; OBJ.push(o);
  if(lights) for(const [lx,ly,r,k] of lights) LIGHTS.push({x:o.x+lx,y:o.y+ly,r,k:k||0}); return o; }
const ROWS=[
 {y:2, d:5,s:"h6 h5 a2 h5 okul12 h5 a3 h6 h5 a2 h6 h5 s3 h6 h5 a2 h6 h6 h6"},
 {y:10,d:4,s:"h5 h6 h6 a3 atolye8 h5 h5 a2 h6 h5 a2 h5 eczane6 h5 a3 h6 h6 h6 h6"},
 {y:17,d:5,s:"h6 h5 a2 h6 h5 s3 h5 dukkan5 h6 a3 galata12 h5 a2 h6 h5 a3 h5 h6 h6"},
 {y:25,d:4,s:"h5 h6 h5 h6 a2 h6 h5 park8 h5 h5 a3 h6 h5 s3 h6 h6 a2 h6 h6"},
 {y:32,d:4,s:"h6 h5 s3 h6 h5 a2 h6 h5 a3 h6 h5 a2 h5 h6 a3 h5 h5 a2 h4 h6 h6"},
];
let START={x:0,y:0};
(function makeMap(){
  let sd=1; const rnd=RNG(4242);
  const bld=(x,y,w,d,kind)=>{ const b=building(w,d,++sd,kind); fill(SOL,x,y,w,d,1); put(b.img,(x+w/2)*T,(y+d)*T,b.lights); return b; };
  for(let x=0;x<W;){ const w=4+(rnd()*3|0); bld(x,-3,Math.min(w,W-x),5); x+=w; } // arka sıra
  fill(SOL,0,0,W,2,1);
  for(const row of ROWS){ let x=0; for(const tk of row.s.split(" ")){ const [,k,n]=tk.match(/([a-z]+)(\d+)/), w=+n, y=row.y, d=row.d, cx=(x+w/2)*T, by=(y+d)*T;
      if(k==="h") bld(x,y,w,d);
      else if(k==="s") fill(GND,x,y,w,d,1);
      else if(k==="okul"){ const b=bld(x,y,w,d,"okul"); LABELS.push({t:"Okul",x:cx,y:by-34}); START={x:cx,y:by+22}; DOORS.okul={x:cx,y:by+7}; }
      else if(k==="atolye"){ bld(x,y,w,d,"atolye"); LABELS.push({t:"Atölye",x:cx,y:by-28}); DOORS.atolye={x:x*T+24,y:by+7}; }
      else if(k==="eczane"){ bld(x,y,w,d,"eczane"); LABELS.push({t:"Eczane",x:cx-6,y:by-26}); DOORS.eczane={x:cx,y:by+7}; }
      else if(k==="dukkan"){ bld(x,y,w,3,"dukkan"); LABELS.push({t:"Kara Bilge",x:cx,y:by-32-26}); DOORS.dukkan={x:cx,y:by-32+7}; put(P.crate,(x+.6)*T,by-14); put(P.barrel,(x+w-.6)*T,by-12); CRITTERS.push({k:"crow",x:cx-22,y:by-32-40},{k:"crow",x:cx+20,y:by-32-44,f:1}); }
      else if(k==="galata"){ const t=galata(); fill(SOL,x+4,y+1,4,3,1); put(t.img,cx,(y+4)*T,t.lights); LABELS.push({t:"Galata Kulesi",x:cx,y:(y+4)*T-32}); DOORS.kule={x:cx,y:(y+4)*T+7}; put(P.table,(x+1.6)*T,(y+4.6)*T); put(P.table,(x+10.4)*T,(y+4.8)*T); put(P.simit,(x+10)*T,(y+1.6)*T); put(TREES[0],(x+1.2)*T,(y+1.4)*T); CRITTERS.push({k:"gull",x:cx-24,y:(y+4)*T-116},{k:"gull",x:cx+22,y:(y+4)*T-116,f:1}); }
      else if(k==="park"){ fill(GND,x,y,w,d,3); put(TREES[1],(x+1.5)*T,(y+1.7)*T); put(TREES[2],(x+6.4)*T,(y+1.6)*T); put(TREES[0],(x+4)*T,(y+3.7)*T); for(const [a,b] of [[1.5,1],[6.4,1],[4,3]]) fill(SOL,x+Math.floor(a),y+b,1,1,1); put(P.table,(x+2)*T,(y+3.6)*T); put(P.table,(x+6.2)*T,(y+3.4)*T); put(P.bush,(x+3.9)*T,(y+1.3)*T); }
      if(k==="a"&&x>=X0&&x<X1){ if(rnd()<.6) put(rnd()<.5?P.crate:P.barrel,x*T+8,(y+1.3+rnd()*2)*T); if(rnd()<.6) put(laundry(w*T,++sd),cx,(y+2)*T,null,30); }
      x+=w; }
    // sokak lambaları, eşyalar, kediler, sokak uçlarına barikat
    const sy=(row.y+row.d)*T;
    for(let lx=X0+2+(row.y%5);lx<X1-1;lx+=9){ let px=lx*T+4; if(LABELS.some(l=>Math.abs(l.x-px)<20&&Math.abs(l.y-sy)<60)) px+=46; put(P.lamp,px,sy+9); LIGHTS.push({x:px,y:sy-26,r:26,k:0},{x:px,y:sy+4,r:52,k:0}); }
    for(let i=0;i<7;i++){ const px=(X0+2+rnd()*(X1-X0-4))*T; if(Math.abs(px-START.x)<60||OBJ.some(o=>o.h<45&&Math.abs(o.x+o.w/2-px)<24&&Math.abs(o.base-sy)<20)||LABELS.some(l=>Math.abs(l.x-px)<22&&Math.abs(l.y-sy)<60)) continue; put([P.bin,P.crate,P.bush,P.barrel,P.bush][rnd()*5|0],px,sy+6); }
    for(let i=0;i<2;i++) CRITTERS.push({k:"cat",v:rnd()*3|0,x:(X0+3+rnd()*(X1-X0-6))*T,y:sy+26+rnd()*8,f:rnd()<.5?1:0});
    for(let i=0;i<5;i++) CRITTERS.push({k:rnd()<.75?"gull":"crow",x:(X0+rnd()*(X1-X0))*T,y:sy-row.d*T-4,f:rnd()<.5?1:0});
    for(let q=0;q<3;q++) for(const bx of [X0-1,X1]) put(P.barr,bx*T+8,sy+(q+1)*T);
  }
  fill(GND,0,36,W,6,4); fill(GND,0,42,W,HW-42,2); fill(SOL,0,42,W,H-42,1);
  fill(GND,48,42,6,3,4); fill(SOL,48,42,6,3,0); // iskele
  { const b=building(8,3,777,"iskele"); fill(SOL,56,38,8,3,1); put(b.img,60*T,41*T,b.lights); LABELS.push({t:"Karaköy İskelesi",x:60*T,y:41*T-27}); }
  { const f=ferry(); put(f.img,64*T,47.4*T,f.lights); }
  for(let x=X0+1;x<X1;x+=4) if(x<47||x>54) put(P.bollard,x*T,42*T-1);
  for(let q=36;q<42;q++) for(const bx of [X0-1,X1]) put(P.barr,bx*T+8,(q+1)*T);
  put(P.simit,44*T,39.2*T); put(P.table,36*T,39*T); put(P.table,39*T,39.4*T); put(P.crate,70*T,39*T); put(P.barrel,71.2*T,39.2*T);
  for(const x of [20,33,51,68,78]){ LIGHTS.push({x:x*T,y:40*T-34,r:26,k:0},{x:x*T,y:40*T-2,r:56,k:0}); put(P.lamp,x*T,40*T); }
  for(let i=0;i<9;i++) CRITTERS.push({k:"gull",x:(X0+3+rnd()*(X1-X0-6))*T,y:41*T+4+rnd()*8,f:rnd()<.5?1:0});
  for(let y=0;y<H;y++) for(let x=0;x<W;x++) if(x<X0||x>=X1) SOL[y*W+x]=1;
  for(let i=CRITTERS.length-1;i>=0;i--){ const k=CRITTERS[i]; if(k.k==="cat"&&OBJ.some(o=>o.h<50&&Math.abs(o.x+o.w/2-k.x)<16&&k.y>o.y&&k.y<o.base+6)) CRITTERS.splice(i,1); }
  OBJ.sort((a,b)=>a.base-b.base);
})();
function laundry(w,seed){ const r=RNG(seed*13+5); return prop(w+4,22,g=>{ R(g,"#d8d2c4",1,2,w+2,1); for(let x=4;x<w-6;x+=9){ const c=["#e9e2d0","#c2453a","#4f7fb0","#e0b34a","#7fae7a"][r()*5|0]; R(g,c,x,3,7,9+(r()*6|0)); R(g,shade(c,-.2),x+5,3,2,8); } }); }
//ROOMS//
/* Zemin tek seferde çizilir */
const GROUND=(function(){ const [c,g]=mk(W*T,H*T), rnd=RNG(77);
  R(g,"#5f6d74",0,0,W*T,H*T);
  for(let i=0;i<W*H*9;i++){ const x=rnd()*W*T|0, y=((rnd()*36*T/4)|0)*4, w=3+(rnd()*4|0), k=rnd(), col=k<.4?"#6f7f84":k<.62?"#7f9092":k<.8?"#566269":k<.93?"#8a7f74":"#93a5a3"; R(g,col,x,y,w,3); R(g,shade(col,.18),x,y,w-1,1); R(g,"#46515a",x,y+3,w,1); }
  for(let y=0;y<HW;y++)for(let x=0;x<W;x++){ const v=GND[y*W+x], px=x*T, py=y*T;
    if(v===1) for(let q=0;q<16;q+=4){ R(g,"#a39d92",px,py+q,T,2); R(g,"#6e6a68",px,py+q+2,T,1); R(g,"#3f3f4a",px,py+q+3,T,1); if(rnd()<.3) R(g,"#c4bdae",px+rnd()*12,py+q,3,1); }
    else if(v===3){ R(g,"#3f6e52",px,py,T,T); for(let q=0;q<9;q++) R(g,["#4f8560","#33604a","#62996a"][rnd()*3|0],px+rnd()*15,py+rnd()*14,1,2); if(rnd()<.3) R(g,rnd()<.5?"#f0d060":"#e88a9a",px+rnd()*14,py+rnd()*14,1,1); }
    else if(v===4){ R(g,(x>>1)+(y>>1)&1?"#7d7a80":"#75727a",px,py,T,T); if(!(y&1)) R(g,"#5b5964",px,py,T,1); if(!((x+(y>>1&1))&1)) R(g,"#5b5964",px,py,1,T); if(rnd()<.4) R(g,"#8f8c90",px+rnd()*12,py+rnd()*14,3,1); }
    else if(v===2){ R(g,"#1f4a66",px,py,T,T); if(rnd()<.6) R(g,"#285a78",px+rnd()*8,py+rnd()*15,7,1); }
  }
  for(let y=1;y<HW;y++)for(let x=0;x<W;x++){ const v=GND[y*W+x], a=GND[(y-1)*W+x]; // kaldırım ve rıhtım kenarı
    if(v===2&&a===4){ R(g,"#a39d96",x*T,y*T-3,T,2); R(g,"#4a4854",x*T,y*T,T,9); R(g,"#35343f",x*T,y*T+9,T,2); if(x%3===0) R(g,"#2b2a36",x*T+6,y*T,3,8); }
    if(v===0&&SOL[(y-1)*W+x]&&!SOL[y*W+x]){ R(g,"#8f8b92",x*T,y*T,T,6); R(g,"#a7a3a8",x*T,y*T,T,1); R(g,"#4b4a56",x*T,y*T+6,T,1); if(x&1) R(g,"#6f6c76",x*T,y*T,1,6); } }
  for(let i=0;i<46;i++){ const x=(X0+rnd()*(X1-X0))*T|0, y=(8+rnd()*27)*T|0; if(solid(x>>4,y>>4)||GND[(y>>4)*W+(x>>4)]) continue; const w=8+rnd()*12|0; R(g,"#3f5f78",x,y,w,3); R(g,"#3f5f78",x+2,y-1,w-4,5); R(g,"#7fa6bd",x+3,y,w>>1,1); } // su birikintisi
  paintRooms(g);
  return c; })();
const MINI=(function(){ const [c,g]=mk(X1-X0,42); for(let y=0;y<42;y++)for(let x=X0;x<X1;x++) R(g,SOL[y*W+x]?"#2c2740":GND[y*W+x]===3?"#4f8560":GND[y*W+x]===2?"#1f4a66":"#8f9a9c",x-X0,y,1,1); return c; })();

/* ---------- Işık ---------- */
const GLOW=["#ffb45e","#b478ff","#5dffae"].map(col=>{ const [c,g]=mk(64,64); const n=parseInt(col.slice(1),16), im=g.createImageData(64,64);
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){ let k=1-Math.hypot(x-31.5,y-31.5)/32; k=Math.max(0,k); k=k*k*(3-2*k); k=Math.floor(k*9+((x+y)&1)*.5)/9; const i=(y*64+x)*4; im.data[i]=n>>16; im.data[i+1]=(n>>8)&255; im.data[i+2]=n&255; im.data[i+3]=Math.min(255,k*255); }
  g.putImageData(im,0,0); return c; });

/* ---------- Sahne ---------- */
const [BUF,bg]=mk(8,8), [LIT,lg]=mk(8,8);
function renderScene(view,players,coins,meP,now){ // view: x,y (sol üst, tam sayı), w,h
  const {x:vx,y:vy,w:vw,h:vh}=view, room=view.room||null;
  if(BUF.width!==vw||BUF.height!==vh){ BUF.width=LIT.width=vw; BUF.height=LIT.height=vh; }
  bg.imageSmoothingEnabled=false; bg.globalAlpha=1; bg.globalCompositeOperation="source-over"; R(bg,"#171b2c",0,0,vw,vh); bg.drawImage(GROUND,-vx,-vy);
  const inV=(x,y,w,h)=> x<vx+vw&&x+w>vx&&y<vy+vh&&y+h>vy;
  // deniz pırıltısı
  if(vy+vh>42*T) for(let i=0;i<220;i++){ const x=(i*97.3)%(W*T), y=43*T+(i*53.7)%(7*T), k=Math.sin(now/700+i*1.7); if(k>.1&&inV(x,y,9,1)&&!(x>48*T-9&&x<54*T&&y<45*T)) R(bg,k>.8?"#8fc0d0":"#3a7490",x-vx+Math.sin(now/900+i)*3,y-vy,3+k*6,1); }
  const list=[]; for(const o of OBJ) if(inV(o.x,o.y,o.w,o.h)) list.push([o.base,0,o]);
  for(const c of coins) if(inV(c.x-8,c.y-12,16,16)) list.push([c.y,1,c]);
  for(const p of players) if(inV(p.x-20,p.y-40,40,50)) list.push([p.y,2,p]);
  for(const k of CRITTERS) if(inV(k.x-8,k.y-14,16,16)) list.push([k.z?k.y+90:k.k==="cat"||k.y>41*T?k.y:k.y+T*7,3,k]);
  list.sort((a,b)=>a[0]-b[0]);
  for(const [,t,o] of list){
    if(t===0){ if(meP&&o.base>meP.y+2&&o.h>40&&meP.x>o.x-2&&meP.x<o.x+o.w+2&&meP.y-22>o.y&&meP.y-6<o.y+o.h) bg.globalAlpha=.45; bg.drawImage(o.img,o.x-vx,o.y-vy); bg.globalAlpha=1; }
    else if(t===1){ const f=Math.abs(Math.sin(now/300+o.id)), w=Math.max(1,Math.round(f*3)), x=Math.round(o.x-vx), y=Math.round(o.y-vy-6+Math.sin(now/250+o.id)); R(bg,"rgba(0,0,0,.3)",x-3,Math.round(o.y-vy),6,2); R(bg,INK,x-w-1,y-4,w*2+2,8); R(bg,"#f0b83e",x-w,y-3,w*2,6); R(bg,"#fff2b0",x-w,y-2,1,3); }
    else if(t===2) drawChr(o,vx,vy,now);
    else { const im=o.k==="cat"?CATS[o.v]:o.k==="gull"?GULL:CROW, hop=Math.sin(now/500+o.x)>.93?1:0; bg.save(); bg.translate(Math.round(o.x-vx),Math.round(o.y-vy)-hop); if(o.f) bg.scale(-1,1); bg.drawImage(im,-(im.width>>1),-im.height); bg.restore(); }
  }
  // gece: çarpma katmanı, lambalar aydınlatır
  lg.globalCompositeOperation="source-over"; R(lg,room?room.amb:"#6a7aae",0,0,vw,vh); lg.globalCompositeOperation="lighter";
  for(const l of LIGHTS) if(inV(l.x-l.r,l.y-l.r,l.r*2,l.r*2)){ lg.globalAlpha=l.r>40?.62+.03*Math.sin(now/170+l.x):.85; lg.drawImage(GLOW[l.k],Math.round(l.x-l.r-vx),Math.round(l.y-l.r-vy),l.r*2,l.r*2); }
  lg.globalAlpha=.3; for(const p of players) if(p.on&&inV(p.x-26,p.y-36,52,52)) lg.drawImage(GLOW[0],Math.round(p.x-26-vx),Math.round(p.y-36-vy),52,52);
  lg.globalAlpha=1; bg.globalCompositeOperation="multiply"; bg.drawImage(LIT,0,0);
  bg.globalCompositeOperation="lighter"; bg.globalAlpha=.13; for(const l of LIGHTS) if(l.r>20&&inV(l.x-l.r,l.y-l.r,l.r*2,l.r*2)) bg.drawImage(GLOW[l.k],Math.round(l.x-l.r-vx),Math.round(l.y-l.r-vy),l.r*2,l.r*2);
  bg.globalCompositeOperation="source-over";
  if(room){ bg.globalAlpha=1; const a=Math.round(room.x-vx), b=Math.round(room.y-vy), c="#0b0912"; R(bg,c,0,0,vw,b); R(bg,c,0,b+room.h,vw,vh); R(bg,c,0,0,a,vh); R(bg,c,a+room.w,0,vw,vh); return BUF; }
  // yağmur
  const n=Math.min(260,vw*vh/650|0); bg.globalAlpha=.42; bg.fillStyle="#b9d4ea";
  for(let i=0;i<n;i++){ const hx=Math.abs(Math.sin(i*12.9898)*43758.5)%1, hy=Math.abs(Math.sin(i*78.233)*12543.7)%1, s=.15+hx*hy*.14, y=(hy*(vh+20)+now*s-vy)%(vh+20), x=(hx*vw-now*.02-vx)%vw; bg.fillRect((x+vw)%vw|0,((y+vh+20)%(vh+20)|0)-10,1,5+i%4); }
  bg.globalAlpha=.5; for(let i=0;i<n/4;i++){ const ph=(now/420+i*.37)%1, k=Math.floor(now/420+i*.37), x=((k*91+i*173+(i*i*7))%vw), y=((k*57+i*89+(i*i*3))%vh); if(ph<.4) R(bg,"#b9d4ea",x-1-(ph>.2?1:0),y,ph>.2?5:3,1); }
  bg.globalAlpha=1; return BUF;
}
function drawChr(p,vx,vy,now){
  const s=SPR[p.role]; if(!s) return; const f=p.moving?[1,0,2,0][(now/110|0)%4]:0, x=Math.round(p.x-vx), y=Math.round(p.y-vy);
  bg.globalAlpha=p.on===false?.35:1; R(bg,"rgba(10,10,25,.38)",x-7,y-2,14,4); R(bg,"rgba(10,10,25,.38)",x-5,y-3,10,6);
  bg.drawImage(s[p.f||0][f],x-11,y-28); bg.globalAlpha=1;
}
function roundText(t,x,y,size,fg,back,border){ ctx.font=size*1.2+"px Pixelify, system-ui"; ctx.textAlign="center"; ctx.textBaseline="middle"; const w=ctx.measureText(t).width+size*.9, h=size*1.45, u=Math.max(1,Math.round(size/9));
  x=Math.round(x); y=Math.round(y); ctx.fillStyle=border||INK; ctx.fillRect(x-w/2-u,y-h/2,w+2*u,h); ctx.fillRect(x-w/2,y-h/2-u,w,h+2*u); ctx.fillStyle=back; ctx.fillRect(x-w/2,y-h/2,w,h); ctx.fillStyle=fg; ctx.fillText(t,x,y+size*.04); }
