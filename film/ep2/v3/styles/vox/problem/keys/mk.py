import sys,glob
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f).convert('RGB').resize((960,540)) for f in fs]
W=Image.new('RGB',(1920,540*((len(ims)+1)//2))); [W.paste(im,((i%2)*960,(i//2)*540)) for i,im in enumerate(ims)]; W.save(sys.argv[1],quality=85)
