from kw import *
sheet([(f'hook',i*0.5) for i in range(24)],'sheets/hook.jpg',cols=4,w=480)
c=[]
for a,b in [(49.5,53.5),(156.1,157.3),(222.0,223.2),(299.8,301.0),(361.0,362.4),(9.3,10.9),(24.6,25.4),(31.5,32.4),(192.9,193.9),(202.8,203.6)]:
    t=a
    while t<=b+1e-6: c.append(('cut',t)); t+=0.2 if b-a<2 else 0.34
for i in range(0,len(c),24): sheet(c[i:i+24],f'sheets/cuts_{i//24}.jpg',cols=4,w=480)
print(len(c))
