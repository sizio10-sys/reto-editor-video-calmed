# Música original sintetizada (120 bpm, 30 s). Sin muestras de terceros.
import numpy as np, wave, sys
SR=48000; D=30.0; N=int(SR*D); rng=np.random.default_rng(7)
L=np.zeros(N); R=np.zeros(N); duck=np.ones(N)
def add(x,t,g=1,pan=0):
    i=int(t*SR); n=min(len(x),N-i)
    if n<=0: return
    L[i:i+n]+=x[:n]*g*min(1,1-pan); R[i:i+n]+=x[:n]*g*min(1,1+pan)
def T(d): return np.arange(int(d*SR))/SR
def lp(x,fc):  # filtro por FFT, suave
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def hp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); h=(f/fc)**4; return np.fft.irfft(X*h/(1+h),len(x))
def kick():
    t=T(.35); return np.tanh(2.2*np.sin(2*np.pi*(48*t+ 32*(1-np.exp(-t*28))/6))*np.exp(-t*9))
def clap():
    t=T(.25); n=hp(rng.standard_normal(len(t)),1100); e=np.exp(-t*20)+.6*np.exp(-np.abs(t-.012)*300); return n*e*.35
def hat(d=.05): t=T(d); return hp(rng.standard_normal(len(t)),7500)*np.exp(-t*(4/d))*.3
def boom():
    t=T(2.2); s=np.sin(2*np.pi*(38*t+ 9*(1-np.exp(-t*5))))*np.exp(-t*1.9); n=lp(rng.standard_normal(len(t)),900)*np.exp(-t*6)*.8; return np.tanh(1.6*s+n)
def saw(f,t): return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,14))
def bass(f,d):
    t=T(d); x=np.tanh(1.5*(saw(f,t)*.5+np.sin(2*np.pi*f*t))); return lp(x,420)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def pluck(f,d=.4):
    t=T(d); return lp(saw(f,t)+saw(f*1.006,t),3200)*np.exp(-t*8)*.35
def riser(d):
    t=T(d); n=hp(rng.standard_normal(len(t)),1500)*(t/d)**2.2*.5; p=np.sin(2*np.pi*(180*t+ 420*t**2/(2*d)*2))*(t/d)**2*.18; return n+p
def drone(f,d,g=1):
    t=T(d); x=lp(saw(f,t)+saw(f*1.008,t)+saw(f*1.5,t)*.5,380)*(1+.25*np.sin(2*np.pi*.5*t)); return x*np.minimum(1,t*3)*np.minimum(1,(d-t)*4)*g
def maquina(d):  # zumbido como de máquina de tatuar
    t=T(d); x=saw(118+3*np.sin(2*np.pi*5*t).mean(),t)*(1+.5*np.sign(np.sin(2*np.pi*59*t))); return lp(hp(x,300),2600)*np.minimum(1,t*20)*np.minimum(1,(d-t)*20)
A,F,G,C,E_=55.0,43.65,49.0,65.4,41.2
# 0–5 gancho
add(boom(),0,.9); add(maquina(.9),0,.10); add(maquina(.9),1.0,.10)
add(drone(A,7),0,.16)
for b in np.arange(0,5,.5): add(kick(),b,.75 if b%1==0 else .45)
for b in np.arange(.25,5,.25): add(hat(),b,.5,.3 if int(b*4)%2 else -.3)
for b in (2,3,4): add(boom(),b,.55); add(clap(),b+.5,.7)
# 5–7 subida
add(riser(1.85),5,.6); add(boom(),5,.5)
for k in range(8): add(clap(),5.9+k*.11,.12+.06*k)
# 7–20.5 y 23–28 groove
def groove(a,b,full):
    seq=[A,A,F,G]
    for q in np.arange(a,b,.5):
        i=int(round((q-a)/.5)); add(kick(),q,.95); s=int(q*SR); e=min(N,s+int(.28*SR)); duck[s:e]=np.minimum(duck[s:e],np.linspace(.3,1,e-s))
        if i%2==1: add(clap(),q,.9)
        add(hat(.09),q+.25,.75)
        f=seq[(i//4)%4]
        BASS.append((bass(f,.22),q+.0,.34)); BASS.append((bass(f,.22),q+.25,.34))
        for h in (.125,.375): add(hat(.035),q+h,.4,.4)
        if full:
            ch=np.array([8,12,9.6,16])*f
            for h in range(2): BASS.append((pluck(ch[(i*2+h)%4]*(2 if f<50 and False else 1)),q+h*.25,.30))
BASS=[]
add(boom(),7,1); groove(7,10,False)
add(boom(),10,1); groove(10,20.5,True)
for t in (13,15.5,18): add(boom(),t,.55)
# 20.5–23 respiro
add(boom(),20.5,.8); add(drone(A,2.5),20.5,.2)
for b in (21,21.25,22,22.25): add(kick(),b,.5)
add(riser(1.3),21.65,.55)
add(boom(),23,1); groove(23,28,True)
# cierre
add(boom(),28,1); add(drone(A,2),28,.15)
for i,k in enumerate((8,9.6,12,16)): add(pluck(A*k,1.6),28+i*.03,.35)
bl=np.zeros(N)
for x,t,g in BASS:
    i=int(t*SR); n=min(len(x),N-i); bl[i:i+n]+=x[:n]*g
L+=bl*duck; R+=bl*duck
m=np.stack([L,R],1); f=int(.4*SR); m[-f:]*=np.linspace(1,0,f)[:,None]
m=np.tanh(m*.9); m/=np.abs(m).max()/.9
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes())
