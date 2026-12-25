# Monta base.mp4 a partir de los clips originales (solo lectura).
import subprocess, glob, sys, os
U=sys.argv[1]; OUT=sys.argv[2]; T=sys.argv[3]
# dur, clip, desde, zoom, cx, cy, modo (g=gris, c=color, o=oscuro para el cierre), destello
S=[(.5,'a009',2,1.5,.62,.38,'g',0),(.5,'6822',8,1.45,.5,.56,'g',0),(1,'3a02',2.5,1.5,.72,.38,'g',0),
(1,'6822',20,1.3,.5,.55,'g',0),(1,'3a02',8.6,1.55,.62,.36,'g',0),(1,'189e',1,1.2,.5,.4,'g',0),
(2,'a009',33.5,1.1,.5,.45,'g',0),
(1.5,'a009',12,1.35,.6,.38,'g',1),(1.5,'a009',40,1.35,.35,.42,'g',0),
(1.5,'3a02',11.9,1.35,.35,.36,'c',1),(1.5,'3a02',9,1.3,.6,.36,'c',0),
(1.25,'6822',30,1.3,.5,.55,'c',0),(1.25,'3a02',3,1.5,.7,.38,'c',0),
(1.25,'e4d7',1.7,1.15,.45,.42,'c',1),(1.25,'189e',5,1.1,.45,.4,'c',0),
(1.25,'68f0',1.5,1.1,.5,.5,'c',0),(1.25,'e4d7',17,1.15,.6,.5,'c',0),
(2.5,'a009',22,1.2,.55,.45,'g',0),
(7,'189e',20,1.1,.5,.45,'o',1)]
W,H=1440,2560; parts=[]; ini=0
for n,(d,c,t,z,cx,cy,m,fl) in enumerate(S):
    f=glob.glob(os.path.join(U,c+'*'))[0]
    v=(f"fps=30,scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},scale={int(W*z)//2*2}:{int(H*z)//2*2}:flags=lanczos,"
       f"crop={W}:{H}:(iw-{W})*{cx}:(ih-{H})*{cy},unsharp=7:7:0.7,")
    v+={'g':"hue=s=0,eq=contrast=1.22:brightness=-0.05",'c':"eq=saturation=1.22:contrast=1.08",'o':"hue=s=0,gblur=sigma=14,eq=contrast=1.05:brightness=-0.30"}[m]
    if fl: v+=",fade=t=in:st=0:d=0.23:color=white"
    v+=",setsar=1,format=yuv420p"
    p=f"{T}/s{n:02}.mp4"; parts.append(p)
    b='c' if 7<=ini<20.5 else 'g'
    ini+=d
    vf,fin=(v.split(',fade=')+[None])[:2] if fl else (v.replace(',setsar=1,format=yuv420p',''),None)
    tail=(',fade='+fin) if fl else ',setsar=1,format=yuv420p'
    g=f"[0:v]{vf}[a];[a][1:v]overlay=format=auto{tail}[o]" if m!='o' else f"[0:v]{v}[o]"
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f,'-i',f"{T}/band_{b}.png",'-an','-filter_complex',g,'-map','[o]','-frames:v',str(round(d*30)),'-c:v','libx264','-crf','14','-preset','fast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',p],check=True)
open(f"{T}/l.txt",'w').write(''.join(f"file 's{i:02}.mp4'\n" for i in range(len(S))))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f"{T}/l.txt",'-i',sys.argv[4],'-c:v','copy','-c:a','aac','-b:a','256k','-t','30','-movflags','+faststart',OUT],check=True)
print(sum(s[0] for s in S))
