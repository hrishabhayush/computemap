from PIL import Image, ImageDraw
import glob,os
fs=sorted(glob.glob('frames/s1/*.jpg'))
per=30;cols=5
for i in range(0,len(fs),per):
    ch=fs[i:i+per]
    W=384;H=216
    sh=Image.new('RGB',(cols*W,((len(ch)+cols-1)//cols)*(H+18)),'black')
    d=ImageDraw.Draw(sh)
    for j,f in enumerate(ch):
        im=Image.open(f).resize((W,H))
        x=(j%cols)*W;y=(j//cols)*(H+18)
        sh.paste(im,(x,y+18))
        t=i+j+0.5  # fps=1 filter samples mid-ish; label approx
        d.text((x+4,y+3),f"{i+j}s",fill='yellow')
    sh.save(f'sheets/sheet_{i:03d}.jpg',quality=80)
