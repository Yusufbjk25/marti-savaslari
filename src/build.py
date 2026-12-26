import base64,os
D=os.path.dirname(os.path.abspath(__file__)); F="/tmp/ptest/node_modules/@fontsource/jersey-15/files/"
if not os.path.exists(D+"/font.css"):
    ext="U+0100-02BA,U+1E00-1E9F,U+20A0-20C0"; lat="U+0000-00FF,U+0131,U+2000-206F"; o=""
    for w in("400",):
        for n,u in(("latin-ext",ext),("latin",lat)):
            o+="@font-face{font-family:Pixelify;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"%("400 700",base64.b64encode(open(F+f"jersey-15-{n}-{w}-normal.woff2","rb").read()).decode(),u)
    open(D+"/font.css","w").write(o)
r=lambda n:open(D+"/"+n).read()
open(D+"/../index.html","w").write(r("head.html").replace("/*FONT*/",r("font.css"))+'<script>\n"use strict";\n'+r("art.js").replace("//ROOMS//",r("rooms.js"))+r("game.js")+"</script>\n</body>\n</html>\n")
