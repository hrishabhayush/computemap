from kw import *
K={'s2a':['Terence','famous','mathematician','progress','2050'],'s2b':['thirty','proof'],'s2c':['Levent','Claude','believed','Lean','every'],'s2d':['hypothesis','Lean'],
's3a':['two','three','five','seven','eleven','divide','forever','pattern'],'s3b':['how','ten','four','hundred','twenty','Plot','staircase','prime.'],
's3c':['smooth','exactly','1859','Riemann','formula','zeros','wave','matches','note','chord','primes'],'s3d':['hunch','line','strays','orderly'],
's3e':['Nobody','million','2000','twelve','trillion','examples','infinitely','every'],'s4a':['chipped','1974','third','fifty','forty','August','sixty','day'],'s4b':['November','whole'],
's5a':['Lean','experts','years','programming','single',"accept"],'s5b':['seventeen','person','checked','independent','states','Peer','come'],
's6a':['why','strange'],'s6b':['learn','scorekeeper','try','score,','more','reinforcement','perfect','yes','seconds','nothing'],
's7a':['catch','brute','one','huge','Karpathy','OpenAI','sucking','straw','compute','xAI','Grok','scale','first'],'s7b':['free','costs'],
's7c':['Robots','estimate','hundred','years','nothing','cameras','hands','factory','training'],'s7d':['Self','miles','rare'],'s7e':['economic','years','never','else'],'s7f':['judge','please','better'],
's8a':['cheap','math','code','games','next','instantly'],'s8b':['slow','medicine','robots','economy','loop','finding','checking'],
's9a':['grading','Stanford','gold','clock','half'],'s9b':['easy','place','right'],'s10a':['2050','thirty'],'s10b':['math','scorekeeper','yours'],'s10c':['Subscribe','one']}
items=[]
for lid,ws in K.items():
    for w in ws:
        try: items.append((f'{lid} {w}',wt(lid,"'"+w)+0.15))
        except Exception as e:
            try: items.append((f'{lid} {w}',wt(lid,w)+0.15))
            except Exception as e: print('miss',lid,w)
print(len(items))
for i in range(0,len(items),12): sheet(items[i:i+12],f'sheets/kw_{i//12:02d}.jpg',cols=3,w=640)
