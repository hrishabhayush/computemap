from kw import *
S=Image.new('RGB',(1920,1620))
for i,(t,x,y) in enumerate([(12.5,600,200),(192.7,0,0),(257.5,500,300),(199.0,700,250),(64.5,0,150),(360.6,0,540)]):
    im=Image.open(grab(t,'tmp')).crop((x,y,x+960,y+540)); S.paste(im,((i%2)*960,(i//2)*540))
S.save('sheets/x4.jpg',quality=88)
