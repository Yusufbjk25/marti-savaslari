/* ===== İÇ MEKANLAR: haritanın altındaki gizli şeritte durur, kapıdan ışınlanılır ===== */
const ROOMS=[], WALLH=3;
function box(w,h,top,cT,cF,f){ return prop(w+2,h+2,g=>{ R(g,cF,1,1+top,w,h-top); R(g,shade(cF,-.25),1,h-2,w,3); R(g,cT,1,1,w,top); R(g,shade(cT,.25),1,1,w,1); R(g,shade(cF,-.4),1,1+top,w,1); if(f) f(g); }); }
const bottles=(g,x,y,n,r)=>{ for(let i=0;i<n;i++) { const c=["#5fae78","#d98a3a","#7aa8d8","#c2453a","#e6d8b0","#a06ad0"][r()*6|0], h=3+(r()*3|0); R(g,c,x+i*4,y-h,3,h); R(g,shade(c,.4),x+i*4,y-h,1,h-1); } };
function shelf(w,h,col,seed){ const r=RNG(seed*97+3); return prop(w+2,h+2,g=>{ R(g,shade(col,-.45),1,1,w,h); for(let y=9;y<h;y+=10){ bottles(g,3,y+1,(w-4)/4|0,r); R(g,col,1,y+1,w,2); } R(g,col,1,1,2,h); R(g,col,w-1,1,2,h); R(g,shade(col,.2),1,1,w,2); }); }
const F={
  longTable:()=>box(60,18,10,"#c08a54","#7a4e30",g=>{ for(const x of [6,24,43]){ R(g,"#c9ced8",x,3,11,6); R(g,"#8e97a8",x,8,11,1); R(g,"#d9743a",x+1,4,4,3); R(g,"#e9e2d0",x+6,4,3,3); } }),
  bench:()=>box(56,8,4,"#a8703f","#6a4228"),
  serve:()=>box(120,24,9,"#c3cbd6","#7d8796",g=>{ for(let i=0;i<5;i++){ const x=6+i*23; R(g,"#5a6374",x,2,17,7); R(g,["#c2642e","#e0b34a","#7a9a4a","#efe6d2","#a8483a"][i],x+1,3,15,5); R(g,"rgba(255,255,255,.35)",x+2,3,5,1); } for(let x=1;x<120;x+=20) R(g,"#6a7484",x,11,1,13); }),
  kantin:()=>box(110,26,8,"#d8a45a","#a8483a",g=>{ for(let x=1;x<110;x+=12) R(g,"#c96a54",x,11,6,13); R(g,"#bfe0ea",6,2,50,6); for(let i=0;i<11;i++) R(g,["#e4607a","#f2d15b","#8a5a34","#5fae78"][i%4],8+i*4,3,3,4); R(g,"#3a3f52",80,1,14,8); R(g,"#7dffb0",82,2,8,2); }),
  vending:()=>box(20,38,3,"#e0604a","#c2382e",g=>{ R(g,"#24304a",3,7,12,19); const r=RNG(8); for(let y=9;y<25;y+=5) for(let x=4;x<14;x+=3) R(g,["#f2d15b","#5fae78","#7aa8d8","#e9e2d0"][r()*4|0],x,y,2,4); R(g,"#ffe9a6",16,8,3,3); R(g,"#2b2633",4,29,10,4); }),
  bench2:()=>box(64,22,10,"#a8733f","#6a4530",g=>{ R(g,"#8d98a8",6,3,10,3); R(g,"#c9ced8",20,2,3,7); R(g,"#d9743a",26,4,8,2); R(g,"#5a6374",40,1,12,7); R(g,"#8d98a8",42,1,8,2); R(g,"#3a2c24",8,14,14,1); R(g,"#3a2c24",36,14,14,1); }),
  forge:()=>box(34,34,8,"#6a6474","#5a5060",g=>{ R(g,INK,7,15,20,15); R(g,"#ff8a2c",9,20,16,10); R(g,"#ffd27a",12,24,10,6); R(g,"#fff3b8",15,27,4,3); for(let y=11;y<33;y+=5) R(g,"#463e4c",1,y,5,1),R(g,"#463e4c",28,y,6,1); }),
  anvil:()=>prop(24,18,g=>{ R(g,"#6d7684",2,3,18,5); R(g,"#98a2b2",2,3,18,1); R(g,"#4a5262",8,8,7,4); R(g,"#6a4530",5,12,13,5); }),
  easel:()=>prop(24,36,g=>{ R(g,"#8a5a34",4,2,2,32); R(g,"#8a5a34",17,2,2,32); R(g,"#8a5a34",11,24,2,10); R(g,"#f6efe2",3,5,17,18); R(g,"#4a78a8",4,6,15,8); R(g,"#e0a04a",4,14,15,8); R(g,"#fff",8,9,5,2); R(g,"#a83030",13,12,4,5); }),
  toolwall:()=>prop(58,24,g=>{ R(g,"#7a5236",1,1,55,21); R(g,"#93663f",1,1,55,2); for(let i=0;i<7;i++){ const x=5+i*7; R(g,i%2?"#c9ced8":"#a8733f",x,6,2,11); R(g,"#8d98a8",x-1,5+(i%3)*2,4,3); } }),
  medCounter:()=>box(84,22,8,"#eef4ee","#8fc0a8",g=>{ R(g,"#d4f0f2",4,10,76,9); const r=RNG(4); bottles(g,8,18,17,r); R(g,"#3a3f52",60,1,12,6); R(g,"#7dffb0",62,2,6,2); }),
  shopCounter:()=>box(72,24,9,"#6a4a86","#3a2a52",g=>{ R(g,"#8d5ab0",1,12,72,2); const r=RNG(6); bottles(g,6,9,5,r); R(g,"#f0c040",36,5,4,2); R(g,"#f0c040",38,3,4,2); R(g,"#e9dcc0",48,2,14,6); R(g,"#8a6a4a",50,4,9,1); R(g,"#8a6a4a",50,6,6,1); }),
  candle:()=>prop(9,24,g=>{ R(g,"#c9a14a",3,10,2,12); R(g,"#c9a14a",1,21,6,2); R(g,"#f6efe0",3,6,2,5); R(g,"#ffb545",3,2,2,4); R(g,"#fff3b8",3,3,1,2); }),
  bars:()=>prop(82,48,g=>{ R(g,"#3a3f4f",1,1,79,3); R(g,"#3a3f4f",1,43,79,3); for(let x=2;x<80;x+=6){ R(g,"#5a6278",x,2,2,43); R(g,"#8a93a8",x,2,1,43); } R(g,"#3a3f4f",32,1,2,45); R(g,"#3a3f4f",50,1,2,45); R(g,"#f0c040",47,22,3,4); }),
  bed:()=>box(34,16,9,"#8a93a8","#4a4f5e",g=>{ R(g,"#e9e2d0",3,2,8,7); R(g,"#6a7a9c",12,2,22,8); }),
  desk:()=>box(40,20,9,"#8a5a3a","#5a3826",g=>{ R(g,"#e9dcc0",6,3,9,5); R(g,"#a83030",18,2,6,6); R(g,"#fff",20,4,3,2); R(g,"#f0c040",30,4,5,3); }),
  torch:()=>prop(9,18,g=>{ R(g,"#6a4530",3,8,2,8); R(g,"#ff8a2c",2,3,4,6); R(g,"#ffd27a",3,4,2,4); }),
  poster:()=>prop(18,24,g=>{ R(g,"#e9dcc0",1,1,15,21); R(g,"#a83030",2,2,13,14); R(g,"#fff",6,4,5,5); R(g,INK,8,5,1,1); R(g,"#f0a030",11,6,3,1); R(g,"#fff",4,10,9,5); R(g,"#4a2020",3,18,11,2); }),
  plant:()=>prop(16,24,g=>{ const r=RNG(3); R(g,"#a85a3a",4,15,7,7); for(let i=0;i<22;i++) R(g,["#3f8a52","#2f6e48","#58a65a"][r()*3|0],2+r()*10,2+r()*12,3,3); }),
};
(function makeRooms(){
  fill(SOL,0,HW,W,H-HW,1); let X=1; const Y=HW+4;
  const room=(id,name,w,h,floor,wall,amb)=>{ const r={id,name,x:X*T,y:Y*T,w:w*T,h:h*T,tx:X,ty:Y,floor,wall,amb}; ROOMS.push(r); fill(SOL,X,Y+WALLH,w,h-WALLH,0); X+=w+2;
    r.at=(f,x,y,o={})=>{ const im=typeof f==="function"?f():f, px=r.x+x*T, py=r.y+y*T; put(im,px,py,null,o.lift||0); if(!o.soft&&y>WALLH){ const x0=Math.floor((px-im.width/2+3)/T), x1=Math.ceil((px+im.width/2-3)/T); fill(SOL,x0,Math.ceil(py/T)-1,x1-x0,1,1); } };
    r.light=(x,y,rad,k)=>LIGHTS.push({x:r.x+x*T,y:r.y+y*T,r:rad,k:k||0});
    r.ix=r.x+r.w/2; r.iy=r.y+r.h-8; return r; };
  let r=room("okul","Okul",24,12,"okul","#c9a878","#8f8cae");
  r.at(F.serve,5.5,4.4); r.at(F.poster,1.4,2.3); r.at(F.poster,9.8,2.3); for(const [x,y] of [[3,7.2],[8,7.2],[3,10],[8,10]]){ r.at(F.longTable,x,y); r.at(F.bench,x,y+.7,{soft:1}); }
  r.at(F.kantin,18,4.6); r.at(shelf(76,26,"#a8733f",2),17.5,2.7); r.at(F.vending,22.8,4.3); r.at(P.table,15.5,8); r.at(P.table,20.5,8.6); r.at(P.table,17.5,10.6); r.at(F.plant,13.2,4.2); r.at(P.bin,13,11);
  for(const x of [3,8,15,20]) r.light(x,3.2,58); for(const x of [5,17,21]) r.light(x,8.5,74); r.split=12;
  r=room("atolye","Atölye",16,10,"beton","#8c6a58","#7d7a9c");
  r.at(F.toolwall,4,2.6); r.at(F.bench2,4,4.6); r.at(F.forge,9,4.4); r.at(F.anvil,10.6,6.6); r.at(shelf(44,34,"#7a5236",5),13.6,3.6); r.at(F.easel,2,8.4); r.at(F.easel,3.8,8.8); r.at(P.crate,14.8,8.8); r.at(P.barrel,13.7,9); r.at(P.crate,14.6,7.7);
  r.light(9,4,70); r.light(9,4.2,34); r.light(4,3.4,60); r.light(3,8,54); r.light(13,7,56);
  r=room("eczane","Eczane",12,9,"fayans","#cfe0d4","#a4a6bc");
  r.at(shelf(60,34,"#e6ece4",9),3.1,3.2); r.at(shelf(60,34,"#e6ece4",11),8.9,3.2); r.at(F.medCounter,6,5.2); r.at(F.plant,1,8.4); r.at(F.bench,9.6,8);
  r.light(3,3,58); r.light(9,3,58); r.light(6,6,84); r.light(6,1.4,34,2);
  r=room("dukkan","Kara Bilge'nin dükkanı",12,9,"hali","#3f3058","#6e64a0");
  r.at(shelf(56,36,"#5a3f7a",21),2.9,3.2); r.at(shelf(56,36,"#5a3f7a",23),9.1,3.2); r.at(F.shopCounter,6,5.2); r.at(F.candle,1,5.2); r.at(F.candle,11,5.2); r.at(P.crate,1,8); r.at(P.barrel,11,8.2); r.at(P.crate,10,8.4);
  CRITTERS.push({k:"crow",x:r.x+44,y:r.y+16,z:1},{k:"crow",x:r.x+150,y:r.y+16,f:1,z:1},{k:"crow",x:r.x+76,y:r.y+72,z:1});
  r.light(1,4.2,44); r.light(11,4.2,44); r.light(6,3,80,1); r.light(6,7,72,1);
  r=room("kule","Galata Kulesi",18,11,"tas","#8d8478","#6a6c90");
  r.at(F.bed,2.6,4.4); r.at(F.bed,8.2,4.4); r.at(F.bars,2.9,6); r.at(F.bars,8.4,6); r.at(F.desk,14.5,5.2); r.at(F.poster,14.5,2.4); r.at(F.torch,11.6,2.4); r.at(F.torch,17.2,2.4); r.at(F.torch,5.7,2.2); r.at(P.barrel,17.2,9.4); r.at(P.crate,16,9.8); r.at(P.crate,1.2,9.8);
  fill(SOL,r.tx,r.ty+5,11,1,1); fill(SOL,r.tx+5,r.ty+3,1,3,1); fill(SOL,r.tx+11,r.ty+3,1,3,1);
  r.light(11.6,1.6,50); r.light(17,1.6,50); r.light(5.7,1.6,46); r.light(13.5,6.5,70); r.light(6,8.5,64);
  for(const q of ROOMS){ const d=DOORS[q.id]; q.ox=d.x; q.oy=d.y; }
  OBJ.sort((a,b)=>a.base-b.base);
})();
function paintRooms(g){
  R(g,"#0b0912",0,HW*T,W*T,(H-HW)*T); const rnd=RNG(55);
  for(const r of ROOMS){ const wy=r.y+WALLH*T;
    for(let y=wy;y<r.y+r.h;y+=8)for(let x=r.x;x<r.x+r.w;x+=8){ const a=((x>>3)+(y>>3))&1, k=rnd(); let c;
      if(r.floor==="okul") c= x<r.x+r.split*T?(a?"#b9b3a6":"#a59f95"):(a?"#c79a72":"#b38560");
      else if(r.floor==="fayans") c=a?"#dfe8e2":"#c3d2ca"; else if(r.floor==="beton") c=k<.5?"#8a8288":"#7f777e";
      else if(r.floor==="hali") c=k<.5?"#5c4648":"#533f42"; else c=k<.35?"#8d8882":k<.7?"#7f7a76":"#96908a";
      R(g,c,x,y,8,8); if(k<.3) R(g,shade(c,-.12),x+rnd()*5,y+rnd()*7,3,1); if(r.floor==="tas"||r.floor==="hali") R(g,shade(c,-.25),x,y+7,8,1); }
    if(r.floor==="hali"){ const cx=r.x+r.w/2; R(g,"#7a2c4a",cx-40,r.y+92,80,40); R(g,"#f0b83e",cx-38,r.y+94,76,36); R(g,"#7a2c4a",cx-36,r.y+96,72,32); for(let i=0;i<8;i++) R(g,"#c9668a",cx-32+i*9,r.y+109+(i%2)*3,4,4); }
    // arka duvar
    R(g,r.wall,r.x,r.y,r.w,WALLH*T); R(g,shade(r.wall,.18),r.x,r.y,r.w,2); R(g,shade(r.wall,-.35),r.x,wy-5,r.w,5); R(g,shade(r.wall,-.5),r.x,wy,r.w,2);
    if(r.floor==="tas"||r.floor==="beton") for(let y=r.y,q=0;y<wy-5;y+=6,q++){ R(g,shade(r.wall,-.22),r.x,y,r.w,1); for(let x=(q%2)*7;x<r.w;x+=14) R(g,shade(r.wall,-.22),r.x+x,y,1,6); }
    else R(g,shade(r.wall,-.18),r.x,r.y+28,r.w,15);
    if(r.split){ const sx=r.x+r.split*T; R(g,shade(r.wall,-.3),sx-3,r.y,6,WALLH*T+10); R(g,shade(r.wall,.2),sx-3,r.y,1,WALLH*T+10); }
    if(r.id==="okul"){ for(const x of [12.8]) R(g,"#2f4a3c",r.x+x*T,r.y+8,1,1); }
    if(r.id==="eczane"){ const cx=r.x+r.w/2; R(g,INK,cx-8,r.y+14,16,16); R(g,"#1f4a36",cx-7,r.y+15,14,14); R(g,"#6dffb0",cx-2,r.y+17,4,10); R(g,"#6dffb0",cx-5,r.y+20,10,4); }
    // kapı paspası
    R(g,"#4a3a30",r.ix-14,r.y+r.h-8,28,8); R(g,"#f0b83e",r.ix-12,r.y+r.h-6,24,1); R(g,"#ffe2a0",r.ix-14,r.y+r.h-1,28,1);
  }
}
const roomAt=(x,y)=> y<HW*T?null:ROOMS.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)||null;
const outside=p=>{ const r=roomAt(p.x,p.y); return r?{x:r.ox,y:r.oy,in:r}:p; };   // içerdekini dışarıda kapısının önünde göster
function doorNear(x,y){ const r=roomAt(x,y); if(r) return Math.hypot(x-r.ix,(y-r.iy))<26?{id:r.id,out:1,t:"Dışarı çık"}:null;
  for(const q of ROOMS) if(Math.abs(x-q.ox)<16&&Math.abs(y-q.oy)<18) return {id:q.id,out:0,t:"Gir: "+(q.id==="dukkan"?"Kara Bilge":q.name)}; return null; }
