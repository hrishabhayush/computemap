from kw import *
import glob, numpy as np
fs=sorted(glob.glob('frames/s1/*.jpg'))
A=[np.asarray(Image.open(f).convert('L').resize((160,90)),dtype=float) for f in fs]
d=[np.mean(np.abs(A[i+1]-A[i])) for i in range(len(A)-1)]
run=[];start=None
for i,x in enumerate(d):
    if x<1.2:
        if start is None: start=i
    else:
        if start is not None and i-start>=3: run.append((start,i,max(d[start:i])))
        start=None
print('low-motion runs (s):',run)
# dark fraction
dark=[(i,float(np.mean(a<45))) for i,a in enumerate(A)]
print('mostly dark:',[(i,round(v,2)) for i,v in dark if v>0.6])
def rng(a,b,st): 
    r=[];t=a
    while t<=b+1e-6: r.append(('',t)); t+=st
    return r
sheet(rng(319.2,320.6,0.2)+rng(217.0,218.2,0.2)+rng(127.0,128.2,0.2)+rng(116.8,118.0,0.3),'sheets/x1.jpg',cols=4,w=480)
sheet(rng(183.2,184.0,0.2)+rng(172.0,174.4,0.3)+rng(221.6,222.3,0.1)+rng(22.6,24.0,0.2),'sheets/x2.jpg',cols=4,w=480)
sheet([('',268.3),('',269.3),('',75.3),('',74.3),('',283.4),('',19.9)],'sheets/x3.jpg',cols=2,w=960)
