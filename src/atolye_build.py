import os,re,hashlib
D=os.path.dirname(os.path.abspath(__file__)); r=lambda n:open(D+"/"+n).read()
h=r("atolye.html").replace("/*FONT*/",r("font.css")); js=r("atolye.js"); G=r("game.js"); d3=open(D+"/../deneme3/index.html").read()
cut=lambda s,a,b:s[s.index(a):s.index(b)]
net=cut(G,"/* Konumlar için ayrı","const facing=")+cut(G,"/* Mac'te sekme arkada","/* ====").replace("setInterval(fn,ms); }catch","setInterval(fn,ms); }catch")
js=js.replace("//NET//",net.replace(">70) this.b=[]",">170) this.b=[]")).replace("//WALK//",cut(d3,"const WALK=","const inPoly"))
ver=hashlib.sha1((h+js+"".join(hashlib.sha1(open(D+"/../atolye/"+f,"rb").read()).hexdigest() for f in sorted(os.listdir(D+"/../atolye")) if f.endswith(".png"))).encode()).hexdigest()[:6]
open(D+"/../atolye/index.html","w").write(h+'<script>\n"use strict";\n'+js.replace("__VER__",ver)+"</script></body></html>\n"); print("surum",ver)
