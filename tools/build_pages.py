"""Builds the service pages from pages.json, plus sitemap.xml and llms.txt. Run: python -X utf8 tools/build_pages.py"""
import json,re,datetime,hashlib
from html import escape as E
from urllib.parse import quote
from pathlib import Path
R=Path(__file__).resolve().parent.parent; T=R/'tools'
B='https://klip.updos.co.il/'; TODAY=datetime.date.today().isoformat(); WA='https://wa.me/972504228878?text='
P=json.loads((T/'pages.json').read_text(encoding='utf-8')); BY={p['slug']:p for p in P}
css=(T/'pages.css').read_text(encoding='utf-8'); (R/'pages.css').write_text(css,encoding='utf-8',newline='\n'); CV=hashlib.md5(css.encode()).hexdigest()[:8]
app=(R/'app.js').read_text(encoding='utf-8')
V={m[0]:(m[1],m[2]) for m in re.findall(r"\['(\w+)','(?:shop|client)','([^']*)','([^']*)'\]",app)}
SEC=dict(ad=30,edu70=218,eduday=200,mavrik=28,prodrive=30,skin=49,city=55,miwho=61,site=57,track=59,notme=53,theft=58,gaming=54,ps5=47,pov=57)
SEC['vs']=None
WIDE={'ad','edu70','eduday'}
def vid(k,hero=False):
    t,d=V[k]; w=k in WIDE; poster=f'media/{k}-w.webp' if w else f'media/{k}.jpg'
    dim='width="1280" height="720"' if w else 'width="720" height="1280"'
    return f'<figure class="vid {"l" if w else "t"}"><video controls playsinline preload="none" poster="{poster}" {dim} aria-label="{E(t)}"><source src="media/{k}.mp4" type="video/mp4"></video><figcaption><b>{E(t)}</b>{E(d)}</figcaption></figure>'
def vo(k):
    t,d=V[k]; o={"@type":"VideoObject","@id":f"{B}#video-{k}","name":t,"description":d,"thumbnailUrl":f"{B}media/{k}.jpg","contentUrl":f"{B}media/{k}.mp4","uploadDate":"2026-12-28T16:44:58+02:00","inLanguage":"he","publisher":{"@id":B+"#business"}}
    if SEC.get(k): o["duration"]=f"PT{SEC[k]//60}M{SEC[k]%60}S"
    return o
LOGO='<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbe3b0"/><stop offset="1" stop-color="#c98f3c"/></linearGradient></defs><path d="M4 4h7v32H4z" fill="#f6eee1"/><path d="M14 20 36 4v11.500L29.700 20 36 24.500V36z" fill="url(#kg)"/></svg>'
A11='<script>(()=>{let o={};try{o=JSON.parse(localStorage.getItem("klip-a11y")||"{}")}catch(e){}const c=document.documentElement.classList;for(const k of["hc","links","space","still"])c.toggle("a-"+k,!!o[k]);if(o.size)c.add("a-size"+o.size)})()</script>'
def page(p):
    url=f"{B}{p['slug']}.html"; wa=WA+quote(f"היי, הגעתי מהעמוד \"{p['nav']}\" ואני רוצה הצעת מחיר לעסק שלי")
    secs=''
    for s in p['sections']:
        body='<dl class="rows">'+''.join(f'<div><dt>{E(a)}</dt><dd>{E(b)}</dd></div>' for a,b in s['rows'])+'</dl>' if 'rows' in s else '<ul class="ls">'+''.join(f'<li>{E(x)}</li>' for x in s['list'])+'</ul>'
        secs+=f'<section><div class="w"><h2>{E(s["h2"])}</h2>{body}</div></section>\n'
    ld={"@context":"https://schema.org","@graph":[
      {"@type":"WebPage","@id":url,"url":url,"name":p['title'],"description":p['desc'],"inLanguage":"he","dateModified":TODAY,"isPartOf":{"@id":B+"#website"},"mainEntity":{"@id":url+"#service"}},
      {"@type":"Service","@id":url+"#service","name":p['service'],"serviceType":p['nav'],"description":p['desc'],"url":url,"areaServed":{"@type":"Country","name":"ישראל"},"provider":{"@type":"ProfessionalService","@id":B+"#business","name":"KLIP AI","url":B,"image":B+"og.jpg","telephone":"+972-50-422-8878","address":{"@type":"PostalAddress","streetAddress":"הרב קוק 18","addressLocality":"מעלות־תרשיחא","addressCountry":"IL"}}},
      {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"KLIP AI","item":B},{"@type":"ListItem","position":2,"name":p['nav'],"item":url}]},
      vo(p['hero'])]}
    foot=''.join(f'<a href="{q["slug"]}.html"{" aria-current=page" if q is p else ""}>{E(q["nav"])}</a>' for q in P)
    img=f"{B}media/{p['hero']}.jpg"
    return f'''<!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><title>{E(p['title'])}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{E(p['desc'])}"><link rel="canonical" href="{url}"><meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1">
<meta property="og:type" content="website"><meta property="og:locale" content="he_IL"><meta property="og:site_name" content="KLIP AI"><meta property="og:title" content="{E(p['title'])}"><meta property="og:description" content="{E(p['desc'])}"><meta property="og:url" content="{url}"><meta property="og:image" content="{B}og.jpg?r=6"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#06070d">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="apple-touch-icon.png?r=4"><link rel="preload" href="fonts/heebo-he.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="pages.css?v={CV}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False,separators=(',',':'))}</script></head>
<body>{A11}<a class="skip" href="#main">דילוג לתוכן</a>
<header class="top"><div class="w"><a class="logo" href="./" aria-label="KLIP AI, לעמוד הראשי">{LOGO}<span>KLIP <em>AI</em></span></a><nav aria-label="תפריט ראשי"><a href="./#try">הדגמה חיה</a><a href="./#offer">שירותים</a><a href="price.html">מחיר</a><a href="./#faq">שאלות</a><a href="./#end">יצירת קשר</a></nav><a class="btn" href="{wa}">דברו איתנו</a></div></header>
<main id="main"><div class="w"><div class="bc"><a href="./">KLIP AI</a><span aria-hidden="true">/</span>{E(p['nav'])}</div>
<div class="hero{' wide' if p['hero'] in WIDE else ''}"><div><h1>{E(p['h1'])}</h1><p class="lead">{E(p['lead'])}</p><div class="acts"><a class="btn" href="{wa}">רוצה הצעת מחיר</a><a class="btn b2" href="#examples">לדוגמאות</a></div></div>{vid(p['hero'],True)}</div></div>
<section><div class="w"><h2>מה מקבלים</h2><div class="g4">{''.join(f'<div class="card"><h3>{E(a)}</h3><p>{E(b)}</p></div>' for a,b in p['gets'])}</div></div></section>
{secs}<section id="examples"><div class="w"><h2>סרטונים שעשינו</h2><div class="ex">{''.join(vid(k) for k in p['examples'])}</div></div></section>
<section><div class="w"><h2>עובדים עם עסקים מכל הארץ</h2><ol class="how"><li><h3>שולחים בוואטסאפ</h3><p>שם העסק, מה רוצים לקדם ומה שיש לכם</p></li><li><h3>מקבלים רעיון ומחיר</h3><p>הצעה ברורה לפני שמתחילים</p></li><li><h3>מאשרים ומפרסמים</h3><p>רואים גרסה, מבקשים תיקונים ומקבלים קובץ מוכן</p></li></ol></div></section>
<section><div class="w"><h2>שאלות נפוצות</h2><div class="fq">{''.join(f'<details><summary>{E(a)}</summary><p>{E(b)}</p></details>' for a,b in p['faq'])}</div></div></section>
<section><div class="w"><h2>אולי יעניין אתכם גם</h2><div class="rel">{''.join(f'<a href="{s}.html">{E(BY[s]["nav"])}</a>' for s in p['related'])}</div></div></section>
<section class="cta"><div class="w"><h2>בואו נעשה לעסק שלכם סרטון</h2><p class="lead">כתבו לנו כמה מילים על העסק ונחזור עם רעיון והצעת מחיר</p><div class="acts"><a class="btn" href="{wa}">כתבו לנו בוואטסאפ</a><a class="btn b2" href="tel:+972504228878">התקשרו אלינו</a></div></div></section></main>
<footer><div class="w"><div class="fl">{foot}</div><div class="fl"><a href="https://updos.co.il">אתר אפדוס</a><a href="info.html#access">הצהרת נגישות</a><a href="info.html#privacy">מדיניות פרטיות</a><a href="info.html#terms">תנאי שימוש</a></div><p>KLIP AI מבית אפדוס, הרב קוק 18, <span class="nw">מעלות־תרשיחא</span> · <a href="tel:+972504228878"><bdi dir="ltr">050-4228878</bdi></a></p><p>חלק מהסרטונים באתר נוצרו בעזרת AI</p></div></footer>
<script>document.addEventListener("play",e=>document.querySelectorAll("video").forEach(v=>v!==e.target&&v.pause()),true)</script><script src="hit.js?v=2" defer></script></body></html>
'''
for p in P:
    assert len(p['title'])<=62 and len(p['desc'])<=165,(p['slug'],len(p['title']),len(p['desc']))
    for k in [p['hero'],*p['examples']]: assert (R/f'media/{k}.mp4').exists() and k in V,k
    (R/f"{p['slug']}.html").write_text(page(p),encoding='utf-8',newline='\n')
urls=['']+[p['slug']+'.html' for p in P]+['info.html']
(R/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{B}{u}</loc><lastmod>{TODAY}</lastmod></url>\n' for u in urls)+'</urlset>\n',encoding='utf-8',newline='\n')
(R/'llms.txt').write_text('# KLIP AI\n\n> סטודיו לסרטונים ופרסומות לעסקים, מבית אפדוס מחשבים וסלולר. עובדים עם עסקים מכל הארץ דרך וואטסאפ. הכתובת: הרב קוק 18, מעלות־תרשיחא.\n\n- מזמינים בוואטסאפ או בטלפון: 050-4228878\n- הצעת מחיר ברורה לפני שמתחילים. המחיר נקבע לפי סוג הסרטון והפרויקט\n- סרטון רגיל מוכן עד 24 שעות מאישור ההצעה וקבלת כל החומרים. בפרויקט גדול מסכמים תאריך בהצעה\n- אפשר להתחיל מסרטון אחד, בלי התחייבות\n- עבודות: שני סרטים למחלקת החינוך של עיריית מעלות־תרשיחא, פרסומות ל״המבריק״ ול־PRODRIVE, סרטון תדמית ל־MiWho\n\n## שירותים\n\n'+''.join(f"- [{p['nav']}]({B}{p['slug']}.html): {p['desc']}\n" for p in P)+f'\n## עוד\n\n- [עמוד הבית]({B})\n- [פרטיות, תנאים ונגישות]({B}info.html)\n',encoding='utf-8',newline='\n')
print('built',len(P))
