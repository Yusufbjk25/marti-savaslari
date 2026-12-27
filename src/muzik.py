# Oyunun müzikleri: hepsi burada sıfırdan üretilir, hazır kayıt yok.
import numpy as np, subprocess, wave, sys, os
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR=44100; R=np.random.default_rng(7); OUT=sys.argv[1]
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def hz(n):
    s=NN[n[0]]; i=1
    while n[i] in '#b': s+=1 if n[i]=='#' else -1; i+=1
    return 440*2**((s+12*(int(n[i:])+1)-69)/12)
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def hp(x,a,o=2): return sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
def fade(x,a=.002,r=.03):
    n=int(a*SR); m=int(r*SR); x=x.copy(); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m); return x
C={}
def tel(f,sec,g=.996,par=2600,pick=.17):              # çekilen tel
    k=('t',round(f,2),round(sec,2),g,par)
    if k in C: return C[k]
    N=int(SR/f); n=int(sec*SR*1.1)
    x=np.zeros(n); b=lp(R.uniform(-1,1,N*3),par)[N:2*N]; b-=b.mean(); b/=abs(b).max(); q=max(1,int(N*pick)); x[:N]=b-np.roll(b,q)*.8
    a=np.zeros(N+2); a[0]=1; a[N]=-g*.5; a[N+1]=-g*.5
    y=lfilter([1],a,x); f0=SR/(N+.5); y=np.interp(np.arange(int(sec*SR))*f/f0,np.arange(n),y)
    y=y+bp(y,170,330)*.9+bp(y,480,760)*.5; y=fade(y/abs(y).max(),.001,.06); C[k]=y; return y
def ud(n,sec): return tel(hz(n),max(.5,sec*1.8),.9955,2100)
def saz(n,sec):
    f=hz(n); a=tel(f*1.002,max(.35,sec*1.7),.995,5200,.11); b=tel(f*.998,max(.35,sec*1.7),.995,4600,.13); d=int(.007*SR); y=a.copy(); y[d:]+=b[:len(a)-d]*.8; return hp(y,190)*.6
def bas(n,sec):
    f=hz(n); t=np.arange(int(min(sec*1.05,2.2)*SR))/SR; y=np.sin(6.283*f*t)+.7*np.sin(12.566*f*t)*np.exp(-t*5)+.5*np.sin(18.85*f*t)*np.exp(-t*7)+.3*np.sin(25.13*f*t)*np.exp(-t*9); return fade(np.tanh(y*1.2)*np.exp(-t*1.5),.004,.05)*.8
def ney(n,sec,onceki=None,sis=.09):
    f=hz(n); t=np.arange(int((sec+.12)*SR))/SR; fr=np.full(len(t),f)
    if onceki: fr=f+(hz(onceki)-f)*np.exp(-t*22)
    else: fr=f*(1-.035*np.exp(-t*16))
    vib=np.clip((t-.35)/.6,0,1)*.0075; ph=np.cumsum(6.283*fr/SR*(1+vib*np.sin(6.283*5.1*t)))
    y=np.sin(ph)+.34*np.sin(2*ph)+.2*np.sin(3*ph)+.06*np.sin(4*ph); no=bp(R.normal(0,1,len(t)),max(300,f*.9),min(9000,f*4.5))
    e=np.clip(t/.09,0,1)*(1-.25*np.exp(-t*3))*np.clip((t[-1]-t)/.14,0,1); return (y*.5+no*sis)*e
def zurna(n,sec,onceki=None):
    f=hz(n); t=np.arange(int((sec+.03)*SR))/SR; fr=f+((hz(onceki) if onceki else f*.96)-f)*np.exp(-t*45)
    ph=np.cumsum(6.283*fr/SR*(1+.006*np.clip(t/.25,0,1)*np.sin(6.283*6.2*t))); y=sum(np.sin(k*ph)/k**.75 for k in range(1,11) if k*f<9000)
    y=bp(y,700,3400)+.25*y; return y/abs(y).max()*np.clip(t/.015,0,1)*np.clip((t[-1]-t)/.04,0,1)
def yay(ns,sec,ac=1.2,par=1500,trem=0):
    t=np.arange(int((sec+1.2)*SR))/SR; y=np.zeros((2,len(t)))
    for n in ns:
        for c in range(6):
            f=hz(n)*2**((c-2.5)*.045/12); y[c%2]+=((f*t+R.random())%1*2-1)*.5
    y=np.stack([lp(v,par,2) for v in y]); e=np.clip(t/ac,0,1)*np.clip((t[-1]-t)/1.2,0,1)
    if trem: e=e*(.62+.38*np.sin(6.283*trem*t))
    return y*e/len(ns)
def dum(p=1.):
    t=np.arange(int(.5*SR))/SR; f=78*p+70*np.exp(-t*38); return fade(np.sin(np.cumsum(6.283*f/SR))*np.exp(-t*9)+lp(R.normal(0,1,len(t)),1800)*np.exp(-t*160)*.6,.001,.05)
def tek(p=1.):
    t=np.arange(int(.2*SR))/SR; return fade((np.sin(6.283*930*p*t)*.5+np.sin(6.283*1480*p*t)*.35)*np.exp(-t*42)+bp(R.normal(0,1,len(t)),1800,7500)*np.exp(-t*70)*1.1,.0005,.02)*.7
def ka(): return tek(1.22)*.55
def davul():
    t=np.arange(int(.9*SR))/SR; f=52+58*np.exp(-t*26); return fade(np.tanh(1.8*np.sin(np.cumsum(6.283*f/SR))*np.exp(-t*5))+lp(R.normal(0,1,len(t)),900)*np.exp(-t*60)*.7,.001,.1)
def zil(s=.05):
    t=np.arange(int(.12*SR))/SR; return fade(hp(R.normal(0,1,len(t)),6500)*np.exp(-t/s*1.5),.001,.02)*.4
def alkis():
    t=np.arange(int(.25*SR))/SR; e=sum((t>d)*np.exp(-(t-d)*(200 if d<.02 else 26))*(1 if d<.02 else .7) for d in(0,.011,.021)); return fade(bp(R.normal(0,1,len(t)),900,3200)*e,.001,.03)*.7
BAS=dict(sabah=.45,okul=.5,kavga=.72,iz=.35,giris=.2)
class Parca:
    def __init__(s,sec,kuyruk): s.L=sec; s.n=int((sec+kuyruk)*SR); s.k=np.zeros((2,s.n)); s.e=np.zeros((2,s.n))
    def koy(s,t,y,g=1,pan=0,yan=.2):
        if y.ndim==1: y=np.stack([y*np.cos((pan+1)*.785),y*np.sin((pan+1)*.785)])*1.2
        i=int(t*SR); y=y[:,:max(0,s.n-i)]; s.k[:,i:i+y.shape[1]]+=y*g; s.e[:,i:i+y.shape[1]]+=y*g*yan
    def ezgi(s,cal,t,vurus,L,g=1,pan=0,yan=.25,insan=.006,**k):      # "D4:2 E4 -:1"
        onc=None
        for w in L.split():
            if w=='|': continue
            n,_,d=w.partition(':'); d=float(d or 1)*vurus
            if n!='-':
                y=cal(n,d,onc) if cal in(ney,zurna) else cal(n,d); s.koy(max(0,t+R.normal(0,insan)),y,g*R.uniform(.86,1),pan,yan); onc=n
            else: onc=None
            t+=d
        return t
    def yaz(s,ad,lufs,oda=1.7,kbps=96):
        n=int(oda*SR); t=np.arange(n)/SR; ir=np.stack([lp(hp(R.normal(0,1,n),220),5200)*np.exp(-t*5.2/oda) for _ in(0,1)]); ir/=np.sqrt((ir**2).sum(1,keepdims=True))
        x=s.k+np.stack([fftconvolve(a,b)[:s.n] for a,b in zip(s.e,ir)]); x=np.stack([hp(v,45) for v in x]); x=x-BAS[ad]*np.stack([lp(v,170,1) for v in x])+.5*np.stack([bp(v,1500,5200,1) for v in x]); x/=np.percentile(abs(x),99.9); x=np.tanh(x*.9); m=int(.4*SR); x[:,-m:]*=np.linspace(1,0,m); x*=.8/abs(x).max()
        w=f'/tmp/ses/{ad}.wav'; f=wave.open(w,'wb'); f.setparams((2,2,SR,0,'NONE','')); f.writeframes((x.T*32767).astype('<i2').tobytes()); f.close()
        o=subprocess.run(['ffmpeg','-hide_banner','-i',w,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; I=float(o.rsplit('I:',1)[1].split()[0])
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af',f'volume={lufs-I}dB,alimiter=limit=.9:level=0','-ar','44100','-b:a',f'{kbps}k','-map_metadata','-1',f'{OUT}/{ad}.mp3'],check=True)
        print(ad,'dongu',round(s.L,4),'boy',round(s.n/SR,2),'LUFS once',I,os.path.getsize(f'{OUT}/{ad}.mp3')//1024,'KB')
AK={'Dm':'D3 A3 D4 F4','Gm':'G2 D3 G3 Bb3','Bb':'Bb2 F3 Bb3 D4','C':'C3 G3 C4 E4','F':'F2 C3 F3 A3','A':'A2 E3 A3 C#4','D':'D3 A3 D4 F#4','Eb':'Eb3 Bb3 Eb4 G4','Cm':'C3 G3 C4 Eb4'}
KOK={'Dm':'D2','D':'D2','Gm':'G2','Bb':'Bb1','C':'C2','F':'F2','A':'A1','Eb':'Eb2','Cm':'C2'}

def okul():                                                             # sakin, sıcak okul havası
    v=60/88/2; bar=8*v; P=Parca(16*bar,3); ak='Dm Dm Gm Dm Bb C A Dm Bb F Gm Dm Gm Dm A Dm'.split()
    for i,a in enumerate(ak):
        t=i*bar; N=AK[a].split()
        for j,k in enumerate([0,2,1,3,2,1,3,2]): P.koy(t+j*v+R.normal(0,.004),ud(N[k],v*1.4),.17 if j else .24,-.45,.3)
        P.koy(t,bas(KOK[a],v*2.8),.5,0,.03); P.koy(t+v*3,bas(KOK[a],v),.26,0,.03); P.koy(t+v*4,bas(N[1].replace('3','2') if N[1][-1]=='3' else N[1],v*2.5),.36,0,.03)
        if i>=2:
            for j,(q,g) in {0:(dum(),.42),1:(tek(),.17),3:(tek(),.2),4:(dum(),.34),6:(tek(),.22),7:(ka(),.15)}.items(): P.koy(t+j*v+R.normal(0,.003),q,g,.2,.14)
            if i%4==3:
                for j in(5,5.5,6.5): P.koy(t+j*v,ka(),.17,.25,.15)
            for j in range(8): P.koy(t+j*v,zil(.03),.09 if j%2 else .05,.4,.05)
        if i>=8: P.koy(t,yay(N[1:],bar,.8,1100),.13,0,.35)
    A='A3:2 D4 E4 F4:2 E4 D4 | E4:2 F4 E4 D4:4 | G4:2 F4 E4 F4:2 G4:2 | A4:3 G4 F4 E4 D4:2 | F4:2 E4 D4 E4:2 F4:2 | G4:2 F4 E4 F4:4 | E4:2 F4 E4 C#4:2 D4 E4 | D4:4 A3:2 -:2'
    P.ezgi(saz,0,v,A,.42,.25,.3)
    B='D5:3 C5 Bb4:2 A4:2 | C5:4 A4:2 F4:2 | Bb4:3 A4 G4 A4 Bb4:2 | A4:6 -:2 | G4 A4 Bb4 A4 G4:2 F4:2 | F4:3 E4 D4:3 E4 | E4 F4 E4:2 C#4:2 E4:2 | D4:6 -:2'
    P.ezgi(ney,8*bar,v,B,.3,.12,.5); P.ezgi(saz,8*bar,v,'-:6 D4 F4 | -:6 C4 A3 | -:6 D4 G4 | F4 E4 D4:2 A3:4 | -:6 Bb3 D4 | -:6 A3 D4 | -:4 A3 C#4 E4 G4 | F4 E4 D4:6',.26,.35,.3)
    P.yaz('okul',-21)

def kavga():                                                            # 9/8 kavga
    v=.158; bar=9*v; P=Parca(24*bar,2.5)
    a='D4 D4 Eb4 D4 F#4 Eb4 G4 F#4 Eb4'; b='D4 Eb4 F#4 G4 A4 G4 F#4 Eb4 D4'; c='A4 A4 Bb4 A4 G4 F#4 G4 A4 Bb4'; d='A4 G4 F#4 Eb4 F#4 Eb4 D4:3'
    ak=(['D']*4)+(['D','D','Eb','D'])+(['Gm','Gm','D','D','Cm','Eb','D','D'])+(['D']*2+['Eb','D'])+(['Gm','Cm','Eb','D'])
    for i,h in enumerate(ak):
        t=i*bar; k=KOK[h]
        for j,L in((0,1),(1,1),(2,1),(3,1),(4,2),(6,1),(7,1),(8,1)): P.koy(t+j*v,bas(k,v*L*.95),.5 if j in(0,4,6) else .3,0,.02)
        for j in(0,4,6): P.koy(t+j*v,davul(),.5 if j==0 else .34,0,.1)
        for j,g in((2,.36),(3,.16),(5,.18),(7,.3),(8,.36)): P.koy(t+j*v+R.normal(0,.003),tek(),g,.2,.15)
        for j in(1.5,2.5,5.5,7.5,8.5): P.koy(t+j*v,ka(),.17,.3,.1)
        for j in range(9): P.koy(t+j*v,zil(.035),.13 if j%2==0 else .08,-.4,.05)
        for j in(2,8): P.koy(t+j*v,alkis(),.17,-.25,.25)
        if i%4==3:
            for j in(6,6.5,7,7.5,8,8.33,8.66): P.koy(t+j*v,tek(.8),.26,-.3,.2)
        P.koy(t,yay(AK[h].split()[1:],bar*.8,.05,1900,1/(v)),.13,0,.2)
    for i,m in enumerate([a,b,a,d,a,b,c,d]): P.ezgi(saz,i*bar,v,m,.5,.15,.16,.003)
    Z='G4:4 Bb4:2 A4 G4 F#4 | G4:6 D4:3 | A4:4 F#4:2 G4 F#4 Eb4 | D4:6 -:3 | C5:4 Bb4:2 A4 G4 A4 | Bb4:4 A4:2 G4 F#4 G4 | A4:2 Bb4:2 A4:2 G4 F#4 Eb4 | D4:9'
    P.ezgi(zurna,8*bar,v,Z,.3,-.12,.3,.003)
    for i in range(8,16): P.ezgi(saz,i*bar,v,'D4 D4 Eb4 D4 Eb4 D4 F#4 Eb4 D4',.22,.35,.12,.003)
    for i,m in enumerate([b,d]*2): P.ezgi(saz,(16+i)*bar,v,m,.48,.2,.15,.003); P.ezgi(zurna,(16+i)*bar,v,m,.2,-.2,.25,.003)
    P.ezgi(zurna,20*bar,v,'G4 A4 Bb4 A4 Bb4 C5 D5:3 | C5 Bb4 A4 G4 A4 Bb4 C5:3 | Bb4 A4 G4 F#4 G4 A4 Bb4 A4 G4 | A4 G4 F#4 Eb4 F#4 Eb4 D4:3',.3,-.12,.3,.003)
    P.yaz('kavga',-18,.9)

def iz():                                                               # gerilim, iz sürme
    v=60/76/2; bar=8*v; P=Parca(14*bar,4); ak='D D Eb D Gm D Eb D Cm Gm D Eb D D'.split()
    for i,h in enumerate(ak):
        t=i*bar; N=AK[h].split()
        P.koy(t,yay([KOK[h],N[1]],bar,1,520),.36,0,.2); P.koy(t,dum(.72),.6,0,.12); P.koy(t+v*.9,dum(.68),.34,0,.12); P.koy(t+4*v,bas(KOK[h],v*3),.34,0,.05)
        if i>=2:
            for j in range(16): P.koy(t+j*v/2,zil(.02),(.12 if j%4==2 else .05),-.35 if j%2 else .35,.12)
            for j,g in((3,.16),(6,.2),(7.5,.12)): P.koy(t+j*v,tek(.86),g,.3,.4)
        if i%2: P.koy(t,yay([N[2],N[3]],bar,1.6,1300,3.4),.11,0,.4)
    P.ezgi(ud,0,v,'D4:3 Eb4 D4:4 | -:4 A3 D4 F#4:2 | G4:3 F#4 Eb4:4 | D4:4 -:4 | Bb3:2 A3 G3 A3:2 Bb3:2 | A3:4 -:2 D4 Eb4 | F#4:2 G4 F#4 Eb4:2 G4:2 | F#4:3 Eb4 D4:4 | -:2 G4:2 F#4 Eb4 C4:2 | D4:4 Bb3:4 | A3 Bb3 C4 D4 Eb4:2 D4:2 | Bb3:4 -:4 | D4 Eb4 F#4 Eb4 D4:4 | A3:4 D3:4',.5,.15,.45)
    P.ezgi(ney,8*bar,v,'-:2 C5:4 Bb4:2 | A4:2 Bb4:2 G4:4 | F#4:6 G4:2 | Eb4:8 | F#4:3 Eb4 D4:4 | D4:6 -:2',.2,-.2,.7)
    P.yaz('iz',-22,2.4)

def giris():                                                            # açılış hikayesi, hüzünlü
    v=.5; bar=8*v; P=Parca(48,5); ak='Dm Dm Bb C Dm Gm A A Bb Gm Dm Dm'.split()
    for i,h in enumerate(ak):
        t=i*bar; N=AK[h].split(); g=[.5,.6,.7,.8,.9,1,1,1,1,.85,.7,.4][i]
        P.koy(t,yay([KOK[h].replace('1','2'),*N[1:]],bar,1.6,1000),.3*g,0,.35); P.koy(t,bas(KOK[h],bar*.5),.3*g,0,.06)
        for j,k in enumerate([0,1,2,3,2,1,2,1]): P.koy(t+j*v+R.normal(0,.01),ud(N[k],v*2),(.32 if j==0 else .2)*(.7+.3*g),-.3+.1*k,.45)
        if 4<=i<=9:
            P.koy(t,davul(),.34*g,0,.45); P.koy(t+v*5,davul(),.16*g,0,.45)
    P.ezgi(ney,bar,v,'A4:5 G4 F4 G4 | F4:3 E4 D4:4 | E4:3 F4 G4:3 E4 | F4:2 E4:2 D4:4 | G4:3 A4 Bb4:3 A4 | A4:4 G4 F4 E4:2 | E4:2 F4 E4 C#4:4 | D5:4 C5:2 Bb4:2 | Bb4:3 A4 G4:4 | A4:3 G4 F4 E4 F4:2 | D4:7 -',.36,.08,.75,.015)
    P.yaz('giris',-20,2.8)
def sabah():                                                            # Cihangir sabahı: 6/8, hafif yürüyüş
    v=60/78/2*.5*2; v=0.3846154/1.0; bar=6*v/1.0; P=Parca(20*bar,3); ak='Dm Dm C C Gm Gm Dm Dm Bb Bb F F Gm A Dm Dm Bb C Dm Dm'.split()
    for i,a in enumerate(ak):
        t=i*bar; N=AK[a].split()
        for j,k in enumerate([0,2,3,1,3,2]): P.koy(t+j*v+R.normal(0,.005),ud(N[k],v*1.5),.22 if j in(0,3) else .13,-.4,.35)
        P.koy(t,bas(KOK[a],v*2.6),.42,0,.03); P.koy(t+3*v,bas(N[1].replace('3','2') if N[1][-1]=='3' else N[1],v*2),.26,0,.03)
        if i>=4:
            for j,q,g in((0,dum(),.26),(2,tek(),.1),(3,tek(),.15),(5,ka(),.11)): P.koy(t+j*v+R.normal(0,.004),q,g,.2,.16)
        if i>=8: P.koy(t,yay(N[1:],bar,.9,1000),.1,0,.35)
    P.ezgi(ney,4*bar,v,'D5:3 C5:2 Bb4 | A4:4 G4:2 | A4:3 F4:2 G4 | A4:6 | D5:2 F5 E5:2 D5 | C5:4 Bb4:2 | A4:3 C5:3 | A4:6 | Bb4:2 A4 G4:2 F4 | E4:3 C#4:3 | D4:6 | -:6',.24,.1,.55)
    P.ezgi(saz,0,v,'-:6 | D4 E4 F4 A4:3 | -:6 | G4 F4 E4 G4:3 | -:6 | Bb4 A4 G4 D4:3 | -:6 | F4 E4 D4 A3:3 | -:6 | D4 F4 Bb4 F4:3 | -:6 | C4 F4 A4 F4:3 | -:6 | E4 G4 A4 C#4:3 | D4:6 | -:6 | F4 D4 F4 Bb4:3 | E4 C4 E4 G4:3 | F4 E4 D4 A3 D4 E4 | D4:6',.3,.3,.3)
    P.yaz('sabah',-21,1.9)
import os as _o
for f in ([sabah] if _o.environ.get('YALNIZ')=='sabah' else (okul,kavga,iz,giris,sabah)): f()
