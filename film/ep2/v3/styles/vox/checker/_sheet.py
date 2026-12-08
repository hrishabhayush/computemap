import sys,glob,os
from PIL import Image, ImageDraw, ImageFont
d=sys.argv[1]
fs=sorted(glob.glob(d+'/t*.png')); cols=4; cw=640; ch=360; rows=(len(fs)+cols-1)//cols
sh=Image.new('RGB',(cols*cw,rows*(ch+30)),'#222'); dr=ImageDraw.Draw(sh)
try: fnt=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
except Exception: fnt=None
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB').resize((cw,ch),Image.LANCZOS); x=(i%cols)*cw; y=(i//cols)*(ch+30); sh.paste(im,(x,y))
    dr.text((x+6,y+ch+5),f"shot {i+1:02d}  t={os.path.basename(f)[1:-4]}s",fill='white',font=fnt)
sh.save(d+'/sheet.jpg',quality=88)
