"""Example bikes to show the idea (ex=True puts an Example label on the photo). python3 tools/data.py writes js/data.js. The live list is edited in /admin.
price None = the site says the price is given on WhatsApp."""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
B=lambda en,ar:dict(en=en,ar=ar)
def bike(id,brand,name,cond,photos,den,dar): return dict(id=id,brand=brand,name=name,cond=cond,year='',km='',price=None,desc=B(den,dar),photos=['img/b/'+p+'.webp' for p in photos],tt='',ex=True,sold=False,hidden=False)
M=[bike('nmax','Yamaha','NMAX','new',['nmax','nmax-2'],'Grey with gold wheels. More than one in the shop.','رمادي مع جناط دهبي. في أكتر من وحدة بالمحل.'),
bike('bmw-rr','BMW','S 1000 RR','used',['bmw'],'White, blue and red. Parked right behind the window.','أبيض وأزرق وأحمر. مصفوفة ورا الواجهة.'),
bike('ntorq','TVS','NTORQ','new',['ntorq','ntorq-2'],'In neon yellow or turquoise.','بالأصفر الفوسفوري أو التركواز.'),
bike('scooter-white','','White scooter','new',['scooter'],'Classic shape, black wheels.','شكل كلاسيكي، جناط سودا.')]
M[-1]['nameAr']='سكوتر أبيض'
I=dict(wa='96171994444',phone='71 994 444',tiktok='platinum.motorslb',insta='',addr=B('Hamra, Beirut','الحمرا، بيروت'),map='https://maps.app.goo.gl/5XNCZ7HFRCpic4iJA',open=[10,18],off=[0],note=B('',''))
open('js/data.js','w').write('/* Platinum Motorcycles: starting bikes. The live list is edited in /admin. */\nwindow.PLT='+json.dumps(dict(menu=M,info=I),ensure_ascii=False,indent=0)+';\n')
