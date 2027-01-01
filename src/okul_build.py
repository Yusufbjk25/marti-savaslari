import os,hashlib
D=os.path.dirname(os.path.abspath(__file__)); r=lambda n:open(D+"/"+n).read()
h=r("okul.html").replace("/*FONT*/",r("font.css")); js=r("okul.js"); G=r("game.js"); d3=open(D+"/../deneme3/index.html").read()
cut=lambda s,a,b:s[s.index(a):s.index(b)]
net=cut(G,"/* Konumlar için ayrı","const facing=")+cut(G,"/* Mac'te sekme arkada","/* ====")
FSP=[k for k in("gece","bos","kacis","hayir","safak","sandal","anlat","plan","soba","toplan","yemek","fyol","fates","laf1","laf2","laf3","laf4") if os.path.exists(D+"/../okul/p2/"+k+".png")]
js=js.replace("__FSP__",__import__("json").dumps(FSP)).replace("//NET//",net.replace(">70) this.b=[]",">170) this.b=[]")).replace("//SES//",r("ses.js")).replace("//NPC//",r("npc.js")).replace("//ISLER//",r("isler.js")).replace("//METIN2//",r("metin2.js")).replace("//PERDE2//",r("perde2.js")).replace("//METIN3//",r("metin3.js")).replace("//GUNDUZ//",r("gunduz.js")).replace("//METIN4//",r("metin4.js")).replace("//FINAL//",r("final.js")).replace("//FATIHM//",r("fatih_metin.js")).replace("//FATIH//",r("fatih.js")).replace("//TANISM//",r("tanis_metin.js")).replace("//TANIS//",r("tanis.js")).replace("//DIYALOG//",r("diyalog.js")).replace("//WALK//",cut(d3,"const WALK=","const inPoly"))
png=[D+"/../"+k+"/"+f for k in("atolye","okul","okul/ses","okul/p2") for f in sorted(os.listdir(D+"/../"+k)) if f.endswith((".png",".mp3"))]
ver=hashlib.sha1((h+js+"".join(hashlib.sha1(open(f,"rb").read()).hexdigest() for f in png)).encode()).hexdigest()[:6]
open(D+"/../okul/index.html","w").write(h+'<script>\n"use strict";\n'+js.replace("__VER__",ver)+"</script></body></html>\n"); print("surum",ver)
