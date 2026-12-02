import re,subprocess,json,io,wave,sys,numpy as np,librosa
d=sys.argv[1]; aud=sys.argv[2]; out=sys.argv[3]
words=open(d+"/narracao.txt",encoding="utf-8-sig").read().split()
x=subprocess.run(["ffmpeg","-v","error","-i",aud,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout
dur=len(x)/32000
e=subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",aud,"-af","silencedetect=n=-35dB:d=0.12","-f","null","-"],capture_output=True,text=True).stderr
S=[float(v) for v in re.findall(r"silence_start: ([\d.]+)",e)];E=[float(v) for v in re.findall(r"silence_end: ([\d.]+)",e)]
seg=[];t=0
for s,en in zip(S,E):
    if s-t>0.08: seg.append((t,s))
    t=en
if dur-t>0.1: seg.append((t,dur))
def wl(w):
    p=subprocess.run(["espeak-ng","-v","pt-br","--stdout",re.sub(r"[^\wÀ-ú ]","",w)],capture_output=True).stdout
    a=np.frombuffer(p[44:],np.int16); nz=np.where(np.abs(a)>300)[0]
    return (nz[-1]-nz[0])/22050 if len(nz) else .1
L=np.array([wl(w) for w in words]); L*=sum(b-a for a,b in seg)/L.sum()
C=np.r_[0,L.cumsum()];n=len(words);m=len(seg)
def pen(j): 
    w=words[j-1][-1]; return 0 if w in ".?!" else (0.15 if w in ",:" else 0.8)
D=np.full((m+1,n+1),1e9);B=np.zeros((m+1,n+1),int);D[0,0]=0
for i in range(1,m+1):
    sd=seg[i-1][1]-seg[i-1][0]
    for j in range(1,n+1):
        for k in range(max(0,j-25),j):
            c=D[i-1,k]+((C[j]-C[k]-sd)**2)/(0.3+0.15*sd)+(pen(j) if j<n else 0)
            if c<D[i,j]: D[i,j]=c;B[i,j]=k
j=n;R=[]
for i in range(m,0,-1):
    k=B[i,j];R.append((k,j,seg[i-1]));j=k
assert j==0

SRr=16000;HOPr=160
xr=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",aud,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
def synth(w):
    p=subprocess.run(["espeak-ng","-v","pt-br","-s","150","--stdout",re.sub(r"[^\wÀ-ú\-]","",w) or "a"],capture_output=True).stdout
    a=np.frombuffer(p[44:],np.int16).astype(np.float32)/32768; a=librosa.resample(a,orig_sr=22050,target_sr=SRr)
    nz=np.where(np.abs(a)>0.01)[0]; return a[nz[0]:nz[-1]+1] if len(nz) else a[:200]
def feat(a):
    m=librosa.feature.mfcc(y=a,sr=SRr,n_mfcc=20,hop_length=HOPr,n_fft=400,n_mels=40)[1:]
    return ((m-m.mean(1,keepdims=True))/(m.std(1,keepdims=True)+1e-6)).astype(np.float32)
def refine(k,j,a,b):
    seg_audio=xr[int(a*SRr):int(b*SRr)+1]
    if len(seg_audio)<SRr*0.15 or j-k<2: return None
    ch=[];bd=[];pos=0
    for w in words[k:j]:
        sy=synth(w); bd.append((pos,pos+len(sy))); ch.append(sy); pos+=len(sy)
        g=np.zeros(int((0.12 if w[-1] in ",;:" else 0.0)*SRr),np.float32); ch.append(g); pos+=len(g)
    y=np.concatenate(ch); A=feat(y); Bf=feat(seg_audio)
    if A.shape[1]<3 or Bf.shape[1]<3: return None
    D,wp=librosa.sequence.dtw(X=A,Y=Bf,metric="euclidean"); wp=wp[::-1]
    mp={}
    for ia,ib in wp: mp.setdefault(int(ia),[]).append(int(ib))
    def tof(sm):
        ia=min(int(sm/HOPr),max(mp))
        while ia not in mp: ia-=1
        return a+float(np.median(mp[ia]))*HOPr/SRr
    return [(tof(s0),tof(max(s0,e0-1))) for s0,e0 in bd]
res=[]
for k,j,(a,b) in R[::-1]:
    sc=(b-a)/(C[j]-C[k]);t=a
    print(f"{a:6.2f}-{b:6.2f} x{sc:.2f} | "+" ".join(words[k:j]))
    rf=refine(k,j,a,b); loc=[]
    for q in range(k,j):
        loc.append([t,t+L[q]*sc]);t+=L[q]*sc
    if rf:
        for q,(s0,e0) in enumerate(rf):
            loc[q][0]=a if q==0 else s0; loc[q][1]=b if q==len(rf)-1 else e0
        for q in range(1,len(loc)): loc[q][0]=max(loc[q][0],loc[q-1][0]+0.07)
        for q in range(len(loc)-1): loc[q][1]=max(loc[q][0]+0.07,min(loc[q][1],loc[q+1][0]-0.01))
    for q in range(k,j): res.append({"w":words[q],"a":round(loc[q-k][0],3),"b":round(loc[q-k][1],3)})
json.dump({"dur":dur,"words":res},open(out,"w"),ensure_ascii=False)
