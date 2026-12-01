# Sincroniza palavra a palavra: pausas do audio (ffmpeg silencedetect) + duracao estimada por espeak-ng (pt-br) + programacao dinamica.
# Uso: python3 ferramentas/sincronizar_palavras.py "EPxx - Nome" "EPxx - Nome/EPxx.mpeg" "EPxx - Nome/video/words.json"
# Requer: ffmpeg, espeak-ng, numpy. Confira os trechos impressos contra o audio.
import re,subprocess,json,io,wave,sys,numpy as np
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
res=[]
for k,j,(a,b) in R[::-1]:
    sc=(b-a)/(C[j]-C[k]);t=a
    print(f"{a:6.2f}-{b:6.2f} x{sc:.2f} | "+" ".join(words[k:j]))
    for q in range(k,j):
        res.append({"w":words[q],"a":round(t,3),"b":round(t+L[q]*sc,3)});t+=L[q]*sc
json.dump({"dur":dur,"words":res},open(out,"w"),ensure_ascii=False)
