"""Builds the pages. Run after editing: python3 tools/build.py. Raise V when css or js change."""
import os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=3; SITE='https://platinummotorslb.vercel.app/'
e=lambda s:html.escape(s,quote=True)
def T(tag,en,ar,cls='',x=''): return f'<{tag}{f" class={chr(34)}{cls}{chr(34)}" if cls else ""}{" "+x if x else ""} data-en="{e(en)}" data-ar="{e(ar)}">{html.escape(en)}</{tag}>'
S=lambda en,ar:T('span',en,ar)
WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300a.5.500 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.600 11.600 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .1-1.200c0-.1-.2-.2-.5-.3z"/></svg>'
BTN=lambda en,ar,h,c='',x='':f'<a class="btn {c}" href="{h}" {x}>{S(en,ar)}</a>'
TEL='<bdi>71 994 444</bdi>'
def page(path,title,desc,body,cur='',noindex=False,cls=''):
    R='../' if '/' in path else ''
    if path=='404.html': R='/'
    nav=''.join(f'<a href="{R}{h}"{" aria-current=page" if k==cur else ""}>{S(a,b)}</a>' for k,h,a,b in (('showroom','showroom/','Bikes for sale','للبيع'),('sell','sell/','Sell yours','بيع موتوسيكلك'),('visit','#visit','Find us','وين نحنا')))
    out=f'''<!DOCTYPE html>
<html lang="en" dir="ltr" data-r="{R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{SITE}{path.replace("index.html","")}">'}
<meta name="theme-color" content="#0e1016">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}img/og.jpg?v={V}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{R}img/icon.png">
<link rel="preload" as="font" type="font/woff2" href="{R}fonts/marcellus.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="{R}fonts/redhat.woff2" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('plt-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}if(!sessionStorage.getItem('plt-in')||sessionStorage.getItem('plt-down')){{h.classList.add('open');sessionStorage.setItem('plt-in','1');sessionStorage.removeItem('plt-down')}}}}catch(e){{}}}})(document.documentElement);window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}}</script>
</head>
<body class="{cls}">
<a class="skip" href="#main">{S('Skip to the page','روح عالصفحة')}</a>
<header class="sign"><a href="{R or './'}" aria-label="Platinum Motorcycles"><b aria-hidden="true">PLATINUM</b><img src="{R}img/badge.webp" width="640" height="564" alt=""><b aria-hidden="true">MOTORCYCLES</b></a></header>
<nav class="bar" aria-label="Main"><div>{nav}<button type="button" class="lang" id="lang" aria-label="العربية">عربي</button></div></nav>
<p class="nt" id="nt" hidden></p>
<main id="main">{body}</main>
<footer class="ft"><div class="wrap"><img src="{R}img/badge.webp" width="640" height="564" alt="Platinum Motorcycles" loading="lazy">
<div class="fl"><a href="{R}showroom/">{S('Bikes for sale','للبيع')}</a><a href="{R}sell/">{S('Sell yours','بيع موتوسيكلك')}</a><a data-tt target="_blank" rel="noopener" href="https://www.tiktok.com/@platinum.motorslb">TikTok</a><a data-map target="_blank" rel="noopener" href="https://maps.app.goo.gl/5XNCZ7HFRCpic4iJA">{S('Directions','كيف بوصل')}</a><a data-tel href="tel:+96171994444">{TEL}</a></div>
<p>{S('Hamra, Beirut.','الحمرا، بيروت.')} <a href="https://yalawebsite.com" target="_blank" rel="noopener">{S('Website by Yalla Website','الموقع من يلا ويبسايت')}</a></p></div></footer>
<a class="wa" id="wa" data-wa target="_blank" rel="noopener" href="https://wa.me/96171994444">{WA}<span class="vh">WhatsApp</span></a>
<div class="shut" id="shut" aria-hidden="true"></div>
<p class="vh" id="say" aria-live="polite"></p>
<script src="{R}js/data.js?v={V}"></script>
<script src="{R}js/app.js?v={V}"></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(path) or '.',exist_ok=True); open(path,'w').write(out)

home=f'''<section class="hero"><picture class="win"><source media="(max-width:760px)" srcset="img/window-m.webp"><img src="img/window.webp" width="2000" height="1215" alt="A BMW sport bike and a full row of motorcycles behind the window at Platinum" fetchpriority="high"></picture>
<div class="ht"><h1 data-en="Your next bike is parked inside." data-ar="موتوسيكلك الجاي مصفوف جوّا.">Your next bike is parked inside.</h1>
<p>{S('New and used motorcycles, bought and sold in Hamra, Beirut.','موتوسيكلات جديدة ومستعملة، بيع وشرا بالحمرا، بيروت.')} <b class="st" data-st></b></p>
<div class="cta">{BTN('See bikes for sale','شوف يلي للبيع','showroom/','big')}{BTN('Sell us yours','بيعنا موتوسيكلك','sell/','big line')}</div></div></section>

<section class="now"><div class="wrap"><div class="hd rv">{T('h2','For sale right now','للبيع هلّق')}<a class="tx" href="showroom/">{S('See all','شوف الكل')}</a></div><div class="row" id="row"></div></div></section>

<section class="sell"><div class="wrap"><div class="rv">{T('h2','Want to sell your motorcycle?','بدّك تبيع موتوسيكلك؟')}<p>{S('Tell us what you have. We answer on WhatsApp.','خبّرنا شو عندك. منردّ عليك عالواتساب.')}</p></div>
<form class="q rv" id="q" action="sell/"><label class="vh" for="qm">{S('Which bike do you have?','أي موتوسيكل عندك؟')}</label><input id="qm" name="bike" maxlength="60" autocomplete="off" data-pen="For example NMAX 2021" data-par="مثلاً NMAX 2021"><button class="btn big">{S('Continue','كمّل')}</button></form></div></section>

<section class="slo"><div class="wrap rv"><p class="big3" dir="ltr">Sheyfak 3laya.</p><p>{S('Know someone who belongs on one of these? Open a bike and send it to them.','بتعرف حدا بيلبقلو وحدة منهن؟ افتح موتوسيكل وبعتلو ياها.')}</p></div></section>

<section class="vis" id="visit"><img src="img/front.webp" width="1900" height="1185" loading="lazy" alt="Platinum Motorcycles shop front with new scooters parked outside">
<div class="vb"><div class="rv">{T('h2','Come see them in Hamra.','تعا شوفهن بالحمرا.')}<dl><div><dt>{S('Open','الدوام')}</dt><dd><span data-hrs></span> <b class="st" data-st></b></dd></div><div><dt>{S('Phone','الهاتف')}</dt><dd><a data-tel href="tel:+96171994444">{TEL}</a></dd></div><div><dt>{S('On the sign','عاللوحة')}</dt><dd dir="ltr">Yamaha, Honda, Suzuki, BMW</dd></div></dl>
<div class="cta">{BTN('Get directions','كيف بوصل','https://maps.app.goo.gl/5XNCZ7HFRCpic4iJA','big','data-map target="_blank" rel="noopener"')}{BTN('Watch on TikTok','تفرّج عالتيك توك','https://www.tiktok.com/@platinum.motorslb','big line','data-tt target="_blank" rel="noopener"')}</div></div></div></section>'''
page('index.html','Platinum Motorcycles, new and used bikes in Hamra, Beirut','Buy a new or used motorcycle, or sell yours, at Platinum Motorcycles in Hamra, Beirut. Yamaha NMAX, NTORQ, BMW and more. Call or WhatsApp 71 994 444.',home,cls='home')

show=f'''<div class="wrap sh"><div class="shh"><h1 data-en="Bikes for sale" data-ar="موتوسيكلات للبيع">Bikes for sale</h1><div class="fi"><div class="sg" id="fc" role="radiogroup" aria-label="Condition"></div><label class="sb"><span class="vh">{S('Brand','الماركة')}</span><select id="fb"></select></label></div></div><div id="li"></div>
<div class="miss rv"><div>{T('h2','Looking for another bike?','عم تفتّش عموتوسيكل تاني؟')}<p>{S('Bikes come and go every day. Tell us the model and your budget.','كل يوم بيفوت وبيضهر غيرها. خبّرنا أي موديل وقدّيش ميزانيتك.')}</p></div><a class="btn big dark" data-want target="_blank" rel="noopener" href="https://wa.me/96171994444">{WA}{S('Ask on WhatsApp','اسأل عالواتساب')}</a></div></div>'''
page('showroom/index.html','Motorcycles for sale in Beirut, new and used, Platinum Motorcycles','New and used motorcycles for sale at Platinum in Hamra, Beirut, with photos. Ask about any bike on WhatsApp.',show,cur='showroom',cls='show')

R2=lambda n,L:''.join(f'<label><input type="radio" name="{n}" value="{v}">{S(en,ar)}</label>' for v,en,ar in L)
sell=f'''<form class="sf" id="sf" novalidate><div class="si">{T('h1','Sell us your motorcycle','بيعنا موتوسيكلك')}<p>{S('Fill this in and send it. Then add your photos in the same WhatsApp chat.','عبّي هيدا وبعتو. وبعدين زيد الصور بنفس محادثة الواتساب.')}</p>
<label class="fd">{S('Which bike?','أي موتوسيكل؟')}<input name="bike" maxlength="60" autocomplete="off"></label>
<div class="g2"><label class="fd">{S('Year','السنة')}<input name="year" inputmode="numeric" maxlength="4"></label><label class="fd">{S('Kilometres','الكيلومتراج')}<input name="km" inputmode="numeric" maxlength="9"></label></div>
<fieldset><legend>{S('How is it?','كيف حالتها؟')}</legend><div class="sg wide">{R2('state',[('like new','Like new','متل الجديدة'),('good','Good','منيحة'),('needs work','Needs work','بدها شغل')])}</div></fieldset>
<fieldset><legend>{S('Papers','الأوراق')}</legend><div class="sg wide">{R2('papers',[('yes','In order','جاهزة'),('no','Not yet','بعد لأ')])}</div></fieldset>
<label class="fd">{S('Price you want in $ (optional)','السعر يلي بدّك ياه بالدولار (إذا بدّك)')}<input name="price" inputmode="numeric" maxlength="8"></label>
<div class="g2"><label class="fd">{S('Name','الاسم')}<input name="n" autocomplete="name" maxlength="60"></label><label class="fd">{S('Phone','الرقم')}<input name="p" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="20"></label></div>
<p class="er" id="er" role="alert"></p><button class="btn big full">{WA}{S('Send it on WhatsApp','ابعتها عالواتساب')}</button></div>
<div class="sp"><img src="../img/front.webp" width="1900" height="1185" alt="Platinum Motorcycles shop front in Hamra"></div></form>'''
page('sell/index.html','Sell your motorcycle in Beirut, Platinum Motorcycles','Platinum Motorcycles in Hamra buys used motorcycles. Send the model, year and photos on WhatsApp.',sell,cur='sell',cls='sellp')
page('404.html','Page not found, Platinum Motorcycles','This page does not exist.',f'''<div class="wrap nf">{T('h1','This one is gone.','هيدي راحت.')}<p>{S('The page is not here, but the bikes are.','الصفحة مش هون، بس الموتوسيكلات هون.')}</p>{BTN('See bikes for sale','شوف يلي للبيع','/showroom/','big')}</div>''',noindex=True)
open('robots.txt','w').write('User-agent: *\nDisallow: /admin/\n'); open('vercel.json','w').write('{"trailingSlash":true}\n')
print('built v',V)
