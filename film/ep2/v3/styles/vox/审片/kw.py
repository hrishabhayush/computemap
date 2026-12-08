import json,subprocess,sys,os
from PIL import Image,ImageDraw
d=json.load(open('../film.json'))
L={l['id']:l for l in d['lines']}
def wt(lid,sub,occ=0,end=False):
    k=[w for w in L[lid]['words'] if sub.lower() in str(list(w.values())).lower()]
    w=k[occ]; 
    nums=[v for v in w.values() if isinstance(v,(int,float))]
    return max(nums) if end else min(nums)
def grab(t,name):
    p=f'frames/{name}.jpg'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{t:.3f}','-i','../_tmp/cut1.mp4','-frames:v','1','-q:v','3',p],check=True)
    return p
def sheet(items,out,cols=2,w=960):
    ims=[]
    for lab,t in items:
        im=Image.open(grab(t,'tmp')).copy()
        im=im.resize((w,int(w*9/16)))
        dr=ImageDraw.Draw(im); dr.rectangle([0,0,330,14],fill='black'); dr.text((3,1),f'{t:.2f}s {lab}',fill='yellow')
        ims.append(im)
    h=int(w*9/16); rows=(len(ims)+cols-1)//cols
    S=Image.new('RGB',(cols*w,rows*h))
    for i,im in enumerate(ims): S.paste(im,((i%cols)*w,(i//cols)*h))
    S.save(out,quality=85)
