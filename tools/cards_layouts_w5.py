# Fieldmark LinkedIn card layouts, week of 16-22 Dec 2026 (w5). 14 different layouts in the site style.
# Copy this file for a new week, change the text in each card, keep layouts varied. Run: python3 tools/cards_layouts_w5.py (writes html/), then node tools/cards_render.js (writes png/).
import os, math, json, random
D = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'tools', 'fonts')
OUT = os.path.join(os.getcwd(), 'html'); os.makedirs(OUT, exist_ok=True)

CSS = """
@font-face{font-family:Fr;src:url('file://%s/Fraunces.ttf')}
@font-face{font-family:In;src:url('file://%s/Inter.ttf')}
:root{--navy:#0F1E2B;--navy2:#152a3b;--paper:#F7F4EE;--brass:#C9A45C;--brass2:#9A7735;--cream:#F7F4EE;--mut:#8A96A3;--line:#DDD6C8;--ink:#0F1E2B}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1080px;overflow:hidden;font-family:In,sans-serif}
.card{position:relative;width:1080px;height:1080px;padding:88px 96px;display:flex;flex-direction:column}
.navy{background:var(--navy);color:var(--cream)}
.paper{background:var(--paper);color:var(--ink)}
.brand{display:flex;align-items:center;gap:16px;font-weight:600;font-size:22px;letter-spacing:5px;color:var(--brass)}
.paper .brand{color:var(--brass2)}
.brand svg{width:40px;height:40px}
.kicker{font-size:22px;letter-spacing:4px;font-weight:600;text-transform:uppercase;color:var(--brass)}
.paper .kicker{color:var(--brass2)}
.fr{font-family:Fr,serif;font-variation-settings:"opsz" 144}
h1{font-family:Fr,serif;font-weight:400;font-size:62px;line-height:1.08;letter-spacing:-0.5px}
h1 em{font-style:italic;color:var(--brass);padding-right:.12em}
.paper h1 em{color:var(--brass2)}
.sub{font-size:28px;line-height:1.4;opacity:.85}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding-top:28px;border-top:1px solid rgba(201,164,92,.35)}
.paper .foot{border-top:1px solid var(--line)}
.src{font-size:19px;line-height:1.4;color:var(--mut);max-width:640px}
.paper .src{color:#6d7780}
.url{font-weight:700;font-size:22px;white-space:nowrap}
"""%(FONTS,FONTS)

MARK = '<svg viewBox="0 0 120 120"><rect width="120" height="120" rx="26" fill="#0F1E2B" stroke="#C9A45C" stroke-opacity=".5" stroke-width="3"/><g transform="translate(-4,0)"><path d="M40 26h8v62l-4 8-4-8z" fill="#C9A45C"/><path d="M50 26h38l-8 10 8 10H50z" fill="#C9A45C"/><path d="M50 52h24l-6 8 6 8H50z" fill="#E3C98F"/></g></svg>'

def page(cls, body, src, extra_css=''):
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}{extra_css}</style></head><body>
<div class="card {cls}">
<div class="brand">{MARK}FIELDMARK CONSULTANCY</div>
{body}
<div class="foot"><div class="src">{src}</div><div class="url">fieldmarkconsultancy.com</div></div>
</div></body></html>"""

def globe(cx, cy, r, routes=True, opacity=.55):
    """abstract dotted sphere with brass route arcs"""
    random.seed(7); dots=[]
    for lat in range(-80, 81, 6):
        rr = math.cos(math.radians(lat)); n = max(4, int(70*rr))
        for k in range(n):
            lon = -180 + 360*k/n
            # rotate to view
            x = rr*math.sin(math.radians(lon+20)); z = rr*math.cos(math.radians(lon+20))
            y = math.sin(math.radians(lat))
            if z < 0: continue
            px = cx + r*x; py = cy - r*(y*math.cos(.35) + z*math.sin(.35)*0.0)
            s = 1.2 + 2.2*z
            dots.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{s:.1f}" fill="#F7F4EE" opacity="{opacity*(0.25+0.75*z):.2f}"/>')
    g = ''.join(dots)
    g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#C9A45C" stroke-opacity=".25"/>'
    if routes:
        pts = [(cx-r*.15, cy-r*.1), (cx+r*.35, cy-r*.3), (cx+r*.3, cy+r*.25), (cx-r*.45, cy+r*.3)]
        o = pts[0]
        for p in pts[1:]:
            mx, my = (o[0]+p[0])/2, min(o[1], p[1]) - r*.12
            g += f'<path d="M{o[0]:.0f} {o[1]:.0f} Q{mx:.0f} {my:.0f} {p[0]:.0f} {p[1]:.0f}" fill="none" stroke="#C9A45C" stroke-width="2.5"/>'
            g += f'<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="7" fill="#C9A45C"/>'
        g += f'<circle cx="{o[0]:.0f}" cy="{o[1]:.0f}" r="10" fill="#C9A45C"/><circle cx="{o[0]:.0f}" cy="{o[1]:.0f}" r="22" fill="none" stroke="#C9A45C" stroke-opacity=".5"/>'
    return g

cards = {}

def tick(color='#9A7735', size=22):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" fill="none" stroke="{color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

# 01 Wed am - countdown calendar with commodity chips, navy
chips = ['Cattle','Cocoa','Coffee','Oil palm','Rubber','Soya','Wood']
chiph = ''.join(f'<span style="border:1.5px solid var(--brass);border-radius:40px;padding:10px 22px;font-size:23px;font-weight:500">{c}</span>' for c in chips)
cards['w5-01'] = page('navy', f"""
<svg style="position:absolute;right:-230px;top:-150px;opacity:.55" width="640" height="640">{globe(320,320,290,routes=False,opacity=.35)}</svg>
<div style="position:relative;display:flex;gap:60px;align-items:center;margin-top:60px">
 <div style="position:relative;width:320px;flex:none;border-radius:22px;overflow:visible;background:var(--paper);color:var(--navy);box-shadow:0 40px 80px -30px rgba(0,0,0,.7)">
  <div style="background:var(--brass);color:var(--navy);text-align:center;padding:20px 0;font-weight:700;letter-spacing:6px;font-size:25px;border-radius:22px 22px 0 0">DEC 2026</div>
  <div class="fr" style="text-align:center;font-size:220px;line-height:1;padding:20px 0 34px;font-weight:500">30</div>
  <div style="position:absolute;right:-34px;top:-26px;background:var(--navy);color:var(--brass);border:2px solid var(--brass);border-radius:40px;padding:10px 20px;font-weight:700;font-size:22px;letter-spacing:2px;transform:rotate(6deg)">IN 14 DAYS</div>
 </div>
 <div>
  <div class="kicker">EU Deforestation Regulation</div>
  <h1 style="margin-top:18px;font-size:58px">The EUDR starts to <em>apply</em></h1>
  <p style="margin-top:20px;font-size:25px;line-height:1.45;color:#c9d0d6">Large and medium operators.<br>Micro and small: 30 June 2027</p>
 </div>
</div>
<div style="position:relative;margin-top:120px;border-top:1px solid rgba(201,164,92,.35);padding-top:34px">
 <div style="font-size:19px;letter-spacing:3px;font-weight:700;color:#8A96A3;margin-bottom:18px">7 COMMODITIES, PLUS PRODUCTS MADE FROM THEM</div>
 <div style="display:flex;flex-wrap:wrap;gap:14px">{chiph}</div>
</div>
""", 'Source: European Commission, "Regulation on deforestation-free products", December 2026')

# 02 Wed pm - buyer questionnaire form, cream
q = ['Covered ingredients','Supplier chain','Plot geolocation','Deforestation-free after 31 Dec 2020','Legal production','Codes matched to Annex I']
qrows = ''.join(f'<div style="display:grid;grid-template-columns:44px 1fr 150px;align-items:center;gap:18px;padding:14px 0;border-bottom:1px solid #e3ddd0"><span style="font-weight:700;color:var(--brass2);font-size:20px">Q{i+1}</span><span style="font-size:26px;font-weight:500">{t}</span><span style="display:flex;gap:14px;justify-content:flex-end;font-size:17px;color:#6d7780;font-weight:600"><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:24px;height:24px;border:2px solid var(--navy);border-radius:5px;display:inline-flex;align-items:center;justify-content:center">{tick("#9A7735",16) if i<2 else ""}</span>YES</span><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:24px;height:24px;border:2px solid var(--navy);border-radius:5px"></span>NO</span></span></div>' for i,t in enumerate(q))
cards['w5-02'] = page('paper', f"""
<div style="margin-top:34px"><div class="kicker">Checklist</div>
<h1 style="margin-top:12px;font-size:54px">What your <em>EU buyer</em> will ask under the EUDR</h1></div>
<div style="margin-top:34px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px 36px 18px;box-shadow:0 30px 60px -36px rgba(15,30,43,.5)">
 <div style="display:flex;justify-content:space-between;font-size:17px;letter-spacing:3px;font-weight:700;color:var(--brass2);padding-bottom:10px;border-bottom:2px solid var(--navy)"><span>SUPPLIER QUESTIONNAIRE - EUDR</span><span style="color:#6d7780">FROM: EU BUYER</span></div>
 {qrows}
</div>
""", 'Source: European Commission, EUDR page. Preparation checklist')

# 03 Thu am - struck-out tile grid, navy
nuts = ['Coconut','Chestnut','Shea nut','Ginkgo nut','Beech nut','Butternut','Chinquapin','Kola nut','Hickory nut','Palm nut','Pili nut','Lichee nut']
nt = ''
for i,n in enumerate(nuts):
    hl = i==0
    nt += f'<div style="position:relative;border-radius:12px;height:74px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:600;{"background:var(--brass);color:var(--navy)" if hl else "border:1.5px solid rgba(247,244,238,.22);color:#c9d0d6"}"><span style="text-decoration:line-through;text-decoration-thickness:2px">{n}</span></div>'
cards['w5-03'] = page('navy', f"""
<div style="display:flex;align-items:flex-end;gap:34px;margin-top:40px">
 <div class="fr" style="font-size:200px;line-height:.8;color:var(--brass);font-weight:500">12</div>
 <div style="padding-bottom:4px"><div class="kicker">United States - FDA</div>
 <h1 style="font-size:48px;margin-top:10px">nuts off the tree nut list, <em>coconut</em> included</h1></div>
</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:40px">{nt}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px">
 <div style="background:rgba(247,244,238,.06);border-left:4px solid var(--brass);padding:16px 20px;font-size:22px;line-height:1.35"><b style="color:var(--brass);letter-spacing:2px;font-size:16px;display:block;margin-bottom:4px">WIDENED</b>"Milk" now covers goats and sheep</div>
 <div style="background:rgba(247,244,238,.06);border-left:4px solid var(--brass);padding:16px 20px;font-size:22px;line-height:1.35"><b style="color:var(--brass);letter-spacing:2px;font-size:16px;display:block;margin-bottom:4px">WIDENED</b>"Eggs" now cover ducks and quail</div>
</div>
""", 'Source: U.S. FDA, "Frequently Asked Questions: Food Allergen Labeling Guidance for Industry", content current as of 29 October 2026')

# 04 Thu pm - market matrix, cream
rows = [('Wheat',1,1,1),('Milk',1,1,1),('Sesame',1,1,1),('Mustard',1,0,0),('Celery',1,0,0),('Lupin',1,0,1)]
def dot(on): return '<span style="display:inline-block;width:30px;height:30px;border-radius:50%;background:var(--brass2)"></span>' if on else '<span style="display:inline-block;width:30px;height:30px;border-radius:50%;border:2px solid #cfc6b4"></span>'
mrows = ''.join(f'<div style="display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)"><span style="font-size:27px;font-weight:600">{n}</span><span style="text-align:center">{dot(a)}</span><span style="text-align:center">{dot(b)}</span><span style="text-align:center">{dot(c)}</span></div>' for n,a,b,c in rows)
cards['w5-04'] = page('paper', f"""
<div style="margin-top:34px"><div class="kicker">Worked example</div>
<h1 style="margin-top:12px;font-size:56px">One cracker, three <em>allergen</em> lists</h1></div>
<div style="margin-top:34px">
 <div style="display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;padding-bottom:12px;border-bottom:2px solid var(--navy);font-size:20px;letter-spacing:3px;font-weight:700;color:#6d7780"><span>INGREDIENT</span><span style="text-align:center">EU</span><span style="text-align:center">US</span><span style="text-align:center">AU-NZ</span></div>
 {mrows}
 <div style="display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;align-items:center;margin-top:10px;background:var(--navy);color:var(--cream);border-radius:12px;padding:14px 0"><span style="font-size:20px;letter-spacing:3px;font-weight:700;padding-left:20px;color:var(--brass)">TO DECLARE</span><b class="fr" style="text-align:center;font-size:46px;font-weight:500">6</b><b class="fr" style="text-align:center;font-size:46px;font-weight:500">3</b><b class="fr" style="text-align:center;font-size:46px;font-weight:500">4</b></div>
</div>
""", 'Source: Fieldmark worked example. Rules: EU 1169/2011 Annex II; FDA; FSANZ')

# 05 Fri am - trade fair badge on lanyard, navy
cards['w5-05'] = page('navy', f"""
<svg style="position:absolute;left:0;top:0" width="1080" height="1080"><path d="M560 0 L640 230 M800 0 L700 230" stroke="#C9A45C" stroke-width="16" fill="none" opacity=".85"/></svg>
<div style="position:relative;display:flex;gap:50px;margin-top:40px">
 <div style="flex:1;padding-top:30px">
  <div class="kicker">Trade fair - Dubai</div>
  <h1 style="margin-top:16px;font-size:58px">Gulfood 2026 in <em>numbers</em></h1>
  <p style="margin-top:24px;font-size:25px;line-height:1.45;color:#c9d0d6">26-30 January 2026, two venues for the first time</p>
  <div style="margin-top:60px;border:1.5px solid var(--brass);border-radius:16px;padding:22px 26px">
   <div style="font-size:18px;letter-spacing:3px;font-weight:700;color:var(--brass)">NEXT EDITION</div>
   <div class="fr" style="font-size:44px;margin-top:6px">15-19 March 2027</div>
  </div>
 </div>
 <div style="position:relative;width:400px;flex:none;margin-top:160px;background:var(--paper);color:var(--navy);border-radius:22px;padding:30px 32px 30px;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);transform:rotate(3deg)">
  <div style="position:absolute;left:50%;top:-20px;width:110px;height:34px;margin-left:-55px;border-radius:10px;background:#c9cfd4;border:3px solid #9aa4ad"></div>
  <div style="display:flex;justify-content:space-between;font-size:17px;letter-spacing:3px;font-weight:700"><span style="color:var(--brass2)">EXHIBITORS</span><span>2026</span></div>
  <div class="fr" style="font-size:118px;line-height:1;font-weight:500;margin-top:10px">8,500+</div>
  <div style="margin-top:18px;border-top:2px solid var(--navy);font-size:24px">
   <div style="display:flex;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--line)"><span>Attendees</span><b>close to 300,000</b></div>
   <div style="display:flex;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--line)"><span>Countries</span><b>195+</b></div>
   <div style="display:flex;justify-content:space-between;padding:14px 0"><span>Products</span><b>1.5 million+</b></div>
  </div>
 </div>
</div>
""", 'Source: Gulfood organisers, "Gulfood 2026 Delivers Record Global Trade Impact", 10 February 2026')

# 06 Fri pm - index card, cream
mc = ['Who they are','3 products that fit','Data sheets','Price list with Incoterm, MOQ, pallet','Certificates in date','The next step to ask for']
mcl = ''.join(f'<div style="display:flex;gap:18px;align-items:baseline;height:62px;border-bottom:1.5px solid #b9cbe0;font-size:26px"><b style="color:var(--brass2);width:30px">{i+1}</b>{t}</div>' for i,t in enumerate(mc))
cards['w5-06'] = page('paper', f"""
<div style="margin-top:30px"><div class="kicker">Checklist - trade fairs</div>
<h1 style="margin-top:12px;font-size:58px">The buyer <em>meeting</em> card</h1>
<p class="sub" style="margin-top:10px;font-size:25px">One page per target buyer, before the fair</p></div>
<div style="margin-top:30px;background:#fff;border-radius:10px;box-shadow:0 30px 60px -30px rgba(15,30,43,.5);transform:rotate(-1deg);overflow:hidden;border:1px solid var(--line)">
 <div style="height:8px;background:var(--brass)"></div>
 <div style="padding:16px 34px 4px;border-bottom:2px solid #e3a3a3;display:grid;grid-template-columns:2fr 1fr 1fr;gap:18px;font-size:17px;letter-spacing:3px;font-weight:700;color:#6d7780">
  <span>BUYER ________</span><span>STAND ____</span><span>TIME ____</span></div>
 <div style="padding:2px 34px 14px">{mcl}</div>
</div>
""", 'Source: Fieldmark checklist')

# 07 Sat am - pack front with High in box + threshold scale, navy
cards['w5-07'] = page('navy', f"""
<div style="display:flex;gap:56px;margin-top:40px;align-items:flex-start">
 <div style="position:relative;width:330px;height:430px;flex:none;background:var(--paper);border-radius:18px;padding:28px;box-shadow:0 40px 80px -30px rgba(0,0,0,.7)">
  <div style="height:16px;width:65%;background:#c9cfd4;border-radius:4px"></div>
  <div style="height:10px;width:40%;background:#dcdfe2;border-radius:4px;margin-top:12px"></div>
  <div style="margin-top:30px;height:150px;border-radius:12px;background:linear-gradient(135deg,#e9e3d6,#d9cfbb)"></div>
  <div style="position:absolute;right:22px;bottom:24px;width:150px;border:3px solid #111;border-radius:6px;background:#fff;color:#111;padding:8px 10px;font-family:In">
   <div style="font-weight:800;font-size:20px;line-height:1">High in</div><div style="font-size:13px;color:#444">Élevé en</div>
   <div style="background:#111;color:#fff;font-weight:700;font-size:15px;padding:3px 6px;margin-top:6px">Sat fat</div>
   <div style="background:#111;color:#fff;font-weight:700;font-size:15px;padding:3px 6px;margin-top:4px">Sugars</div>
   <div style="font-size:10px;margin-top:5px;color:#444">Health Canada</div>
  </div>
  <div style="position:absolute;left:28px;bottom:26px;font-size:13px;letter-spacing:2px;color:#6d7780;font-weight:700">ILLUSTRATION</div>
 </div>
 <div style="flex:1">
  <div class="kicker">Canada</div>
  <div class="fr" style="font-size:150px;line-height:1;color:var(--brass);font-weight:500;margin-top:10px">15%</div>
  <h1 style="font-size:44px;margin-top:6px">"High in" threshold for <em>most</em> foods</h1>
  <p style="margin-top:16px;font-size:23px;color:#c9d0d6">In force since 1 January 2026</p>
 </div>
</div>
<div style="margin-top:40px">
 <div style="display:flex;height:16px;border-radius:8px;overflow:hidden"><div style="flex:10;background:rgba(201,164,92,.45)"></div><div style="flex:5;background:var(--brass)"></div><div style="flex:15;background:rgba(201,164,92,.25)"></div></div>
 <div style="display:grid;grid-template-columns:1fr 1fr 1fr;margin-top:18px;font-size:21px;line-height:1.35;color:#c9d0d6">
  <div><b class="fr" style="font-size:40px;font-weight:500;color:var(--cream)">10%</b><br>reference amount 30 g or less</div>
  <div style="padding-left:20px;border-left:1px solid rgba(201,164,92,.35)"><b class="fr" style="font-size:40px;font-weight:500;color:var(--brass)">15%</b><br>most prepackaged foods</div>
  <div style="padding-left:20px;border-left:1px solid rgba(201,164,92,.35)"><b class="fr" style="font-size:40px;font-weight:500;color:var(--cream)">30%</b><br>main dishes 200 g or more</div>
 </div>
</div>
""", 'Source: Health Canada, "Front-of-package nutrition symbol labelling guide for industry"; CFIA. Thresholds as % Daily Value')

# 08 Sat pm - staircase, cream
steps = [('Ex-works',2.00),('FOB',2.15),('CIF',2.35),('Landed',2.70),('Distributor',3.51),('Shelf',4.91)]
st = ''
x0, base, w = 0, 470, 136
for i,(n,v) in enumerate(steps):
    h = v/4.91*400
    last = i==5
    st += f'<div style="position:absolute;left:{i*(w+8)}px;bottom:0;width:{w}px;height:{h:.0f}px;background:{"var(--brass2)" if last else ("var(--navy)" if i==0 else "#2a3e50")};border-radius:8px 8px 0 0;color:var(--cream);display:flex;flex-direction:column;justify-content:flex-start;align-items:center;padding-top:14px"><b class="fr" style="font-size:36px;font-weight:500">{v:.2f}</b></div>'
    st += f'<div style="position:absolute;left:{i*(w+8)}px;bottom:-40px;width:{w}px;text-align:center;font-size:20px;font-weight:600">{n}</div>'
cards['w5-08'] = page('paper', f"""
<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:30px">
 <div><div class="kicker">Worked example</div>
 <h1 style="margin-top:12px;font-size:56px">From ex-works <em>to shelf</em></h1>
 <p class="sub" style="margin-top:10px;font-size:23px">EUR per pack, before tax</p></div>
 <div style="text-align:right"><div class="fr" style="font-size:120px;line-height:.9;color:var(--brass2);font-weight:500">2.45x</div><div style="font-size:20px;color:#6d7780">shelf vs ex-works</div></div>
</div>
<div style="position:relative;height:420px;margin-top:40px">{st}</div>
""", 'Source: Fieldmark worked example. All numbers are illustrative')

# 09 Sun am - bar chart, navy
cats = [('Fruits and vegetables',1572),('Dietetic foods, supplements, fortified foods',709),('Nuts, nut products and seeds',703)]
bb = ''.join(f'<div style="margin-top:22px"><div style="font-size:23px;color:#c9d0d6;margin-bottom:10px">{n}</div><div style="display:flex;align-items:center;gap:18px"><div style="height:46px;width:{v/1572*640:.0f}px;background:{"var(--brass)" if i==0 else "rgba(201,164,92,.55)"};border-radius:0 8px 8px 0"></div><b class="fr" style="font-size:38px;font-weight:500">{v:,}</b></div></div>' for i,(n,v) in enumerate(cats))
cards['w5-09'] = page('navy', f"""
<div style="margin-top:40px"><div class="kicker">EU Alert and Cooperation Network</div>
<div style="display:flex;align-items:flex-end;gap:30px;margin-top:14px">
 <div class="fr" style="font-size:170px;line-height:.85;color:var(--brass);font-weight:500">10,490</div>
 <div style="padding-bottom:10px;font-size:26px;font-weight:700;color:var(--cream)">+11%<div style="font-size:19px;font-weight:400;color:#8A96A3">on 2024</div></div>
</div>
<h1 style="margin-top:18px;font-size:46px">EU food safety notifications in 2025, a <em>record</em></h1></div>
<div style="margin-top:30px;border-top:1px solid rgba(201,164,92,.35);padding-top:6px">
 <div style="font-size:18px;letter-spacing:3px;font-weight:700;color:#8A96A3;margin-top:16px">TOP 3 PRODUCT CATEGORIES</div>{bb}
</div>
""", 'Source: Food Safety Magazine, "EU Report on Food Safety Alerts Highlights Top Hazards, Major Incidents in 2025", 30 June 2026')

# 10 Sun pm - parcel with tags, cream
tags = ['Units and formats agreed','Destination rules checked','Proforma invoice','Same label and data sheet','Fresh stock','Tracking sent, follow-up set']
tg = ''.join(f'<div style="display:flex;align-items:center;gap:14px;background:#fff;border:1.5px solid var(--line);border-radius:10px 30px 30px 10px;padding:12px 18px;font-size:23px;font-weight:600;box-shadow:0 10px 20px -14px rgba(15,30,43,.4)"><span style="width:14px;height:14px;border-radius:50%;border:2px solid var(--brass2);flex:none"></span>{t}<span style="margin-left:auto">{tick()}</span></div>' for t in tags)
box = """<svg width="380" height="400" viewBox="0 0 380 400">
 <polygon points="40,120 190,60 340,120 190,180" fill="#d7b679"/>
 <polygon points="40,120 190,180 190,370 40,310" fill="#c9a45c"/>
 <polygon points="190,180 340,120 340,310 190,370" fill="#b08c47"/>
 <polygon points="105,94 255,154 275,146 125,86" fill="#9A7735" opacity=".6"/>
 <polygon points="210,200 320,156 320,236 210,280" fill="#F7F4EE"/>
 <line x1="222" y1="214" x2="300" y2="182" stroke="#0F1E2B" stroke-width="5"/>
 <line x1="222" y1="232" x2="290" y2="204" stroke="#8A96A3" stroke-width="4"/>
 <line x1="222" y1="250" x2="305" y2="216" stroke="#8A96A3" stroke-width="4"/>
 <g stroke="#0F1E2B" stroke-width="3">""" + ''.join(f'<line x1="{224+k*7}" y1="{272-k*2.8:.1f}" x2="{224+k*7}" y2="{256-k*2.8:.1f}"/>' for k in range(12)) + """</g>
 <text x="70" y="250" font-family="In" font-weight="700" font-size="20" fill="#0F1E2B" transform="rotate(22 70 250)" letter-spacing="3">SAMPLES</text>
</svg>"""
cards['w5-10'] = page('paper', f"""
<div style="margin-top:30px"><div class="kicker">Checklist</div>
<h1 style="margin-top:12px;font-size:58px">Before your <em>samples</em> leave</h1>
<p class="sub" style="margin-top:10px;font-size:24px">The first shipment a buyer judges</p></div>
<div style="display:flex;gap:30px;align-items:center;margin-top:30px">
 <div style="flex:none">{box}</div>
 <div style="flex:1;display:flex;flex-direction:column;gap:12px">{tg}</div>
</div>
""", 'Source: Fieldmark checklist')

# 11 Mon am - routes into US hub, navy
def routes():
    hub = (300, 250)
    src = [((120,420),'Mexico','over USD 43bn'),((330,60),'Canada','over USD 41bn'),((560,150),'EU-27','nearly USD 29bn')]
    s = ''
    for (x,y),n,v in src:
        mx, my = (x+hub[0])/2 + (40 if x>hub[0] else -40), min(y,hub[1]) - 70
        s += f'<path d="M{x} {y} Q{mx} {my} {hub[0]} {hub[1]}" fill="none" stroke="#C9A45C" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'
        s += f'<circle cx="{x}" cy="{y}" r="9" fill="#C9A45C"/>'
        tx = x + (18 if x>hub[0]-50 else 18);
        s += f'<text x="{tx}" y="{y-14}" font-family="In" font-size="24" font-weight="700" fill="#F7F4EE">{n}</text><text x="{tx}" y="{y+16}" font-family="In" font-size="21" fill="#C9A45C">{v}</text>'
    s += f'<circle cx="{hub[0]}" cy="{hub[1]}" r="30" fill="none" stroke="#C9A45C" stroke-opacity=".5"/><circle cx="{hub[0]}" cy="{hub[1]}" r="15" fill="#C9A45C"/><text x="{hub[0]+40}" y="{hub[1]+8}" font-family="In" font-size="26" font-weight="700" fill="#C9A45C" letter-spacing="3">US</text>'
    return s
cards['w5-11'] = page('navy', f"""
<svg style="position:absolute;right:-120px;top:330px;opacity:.6" width="620" height="620">{globe(310,310,290,routes=False,opacity=.35)}</svg>
<div style="position:relative;margin-top:36px"><div class="kicker">United States - USDA</div>
<div class="fr" style="font-size:132px;line-height:1;color:var(--brass);font-weight:500;margin-top:14px">USD 213.5bn</div>
<h1 style="font-size:44px;margin-top:8px">forecast US agricultural imports, <em>fiscal 2027</em></h1>
<p style="margin-top:12px;font-size:23px;color:#c9d0d6">USD 204.5bn in fiscal 2026. Top suppliers in fiscal 2026:</p></div>
<svg style="position:relative;margin-top:6px" width="880" height="470" viewBox="0 0 880 470">{routes()}</svg>
""", 'Source: USDA ERS and FAS, "Outlook for U.S. Agricultural Trade: November 2026", 24 November 2026')

# 12 Mon pm - annotated data sheet, cream
secs = ['Product and ingredients','Allergens by market','Nutrition and shelf life','Weights, barcodes, carton and pallet','HS code and origin','Certificates and claims']
sheet_rows = ''
for i,s in enumerate(secs):
    sheet_rows += f'<div style="position:relative;padding:12px 0 14px;border-bottom:1px solid #e6e0d3"><div style="font-size:14px;letter-spacing:2px;font-weight:700;color:#6d7780">{s.upper()}</div><div style="height:8px;width:{[80,60,72,88,50,66][i]}%;background:#e8e3d8;border-radius:4px;margin-top:9px"></div><div style="height:8px;width:{[55,70,45,62,38,52][i]}%;background:#e8e3d8;border-radius:4px;margin-top:7px"></div><span style="position:absolute;right:-58px;top:16px;width:40px;height:40px;border-radius:50%;background:var(--brass2);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:18px">{i+1}</span></div>'
leg = ''.join(f'<div style="display:flex;gap:14px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line);font-size:23px"><b style="color:var(--brass2);width:24px">{i+1}</b>{s}</div>' for i,s in enumerate(secs))
cards['w5-12'] = page('paper', f"""
<div style="margin-top:30px"><div class="kicker">Checklist</div>
<h1 style="margin-top:12px;font-size:56px"><em>12 fields</em> an importer expects</h1>
<p class="sub" style="margin-top:10px;font-size:24px">On one data sheet, in English</p></div>
<div style="display:flex;gap:90px;margin-top:30px;align-items:flex-start">
 <div style="width:380px;flex:none;background:#fff;border:1px solid var(--line);border-radius:8px;padding:20px 26px 10px;box-shadow:0 30px 60px -30px rgba(15,30,43,.45)">
  <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid var(--navy);padding-bottom:10px"><b style="font-size:18px;letter-spacing:3px">PRODUCT DATA SHEET</b><span style="font-size:14px;color:#6d7780">EN</span></div>
  {sheet_rows}
 </div>
 <div style="flex:1;padding-top:6px">{leg}<p style="margin-top:16px;font-size:20px;color:#6d7780">2 fields in each group</p></div>
</div>
""", 'Source: Fieldmark checklist')

# 13 Tue am - magnifier over ingredient panel, navy
panel = """<div style="background:var(--paper);color:var(--navy);border-radius:14px;padding:30px 230px 30px 34px;font-size:27px;line-height:1.6;box-shadow:0 40px 80px -30px rgba(0,0,0,.7)">
 <div style="font-size:15px;letter-spacing:3px;font-weight:700;color:#6d7780">SAMPLE LABEL - ILLUSTRATION</div>
 <p style="margin-top:8px"><b>Ingredients:</b> <b>wheat</b> flour, sugar, cheese (<b>milk</b>), <b>sesame</b> seeds, <b>almond</b>, salt.</p>
 <div style="margin-top:12px;display:inline-block;border:2.5px solid var(--navy);border-radius:8px;padding:6px 16px;font-weight:800">Contains wheat, gluten, milk, sesame, almond</div>
</div>"""
cards['w5-13'] = page('navy', f"""
<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:36px;gap:30px">
 <div><div class="kicker">Australia and New Zealand</div>
 <h1 style="margin-top:14px;font-size:52px">Plain English <em>allergen</em> labels</h1></div>
 <div style="text-align:right;flex:none"><div style="font-size:17px;letter-spacing:3px;font-weight:700;color:#8A96A3">TRANSITION ENDED</div><div class="fr" style="font-size:60px;color:var(--brass);font-weight:500;line-height:1.1">25 Feb 2026</div></div>
</div>
<div style="position:relative;margin-top:36px">{panel}
 <svg style="position:absolute;right:10px;top:50%;margin-top:-105px" width="210" height="210" viewBox="0 0 230 230"><circle cx="95" cy="95" r="78" fill="rgba(201,164,92,.10)" stroke="#C9A45C" stroke-width="10"/><line x1="152" y1="152" x2="215" y2="215" stroke="#C9A45C" stroke-width="20" stroke-linecap="round"/></svg>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:36px;margin-top:44px;font-size:25px">
 <div style="padding:11px 0;border-bottom:1px solid rgba(201,164,92,.3)"><b style="color:var(--brass)">1</b>&nbsp; Required names in bold</div>
 <div style="padding:11px 0;border-bottom:1px solid rgba(201,164,92,.3)"><b style="color:var(--brass)">2</b>&nbsp; "Contains" summary statement</div>
 <div style="padding:11px 0;border-bottom:1px solid rgba(201,164,92,.3)"><b style="color:var(--brass)">3</b>&nbsp; "Gluten" named</div>
 <div style="padding:11px 0;border-bottom:1px solid rgba(201,164,92,.3)"><b style="color:var(--brass)">4</b>&nbsp; Tree nuts one by one</div>
 <div style="padding:11px 0"><b style="color:var(--brass)">5</b>&nbsp; Sulphites from 10 mg/kg</div>
</div>
""", 'Source: FSANZ, "Allergen labelling", updated 26 November 2025. Sample label is an illustration')

# 14 Tue pm - 2x2 matrix, cream
def quad(t, sub, hl=False):
    return f'<div style="border-radius:16px;padding:24px 26px;display:flex;flex-direction:column;justify-content:flex-end;{"background:var(--brass2);color:#fff" if hl else "background:#fff;border:1.5px solid var(--line)"}"><b class="fr" style="font-size:38px;font-weight:500">{t}</b><span style="font-size:19px;margin-top:6px;{"color:#f3ead7" if hl else "color:#6d7780"}">{sub}</span></div>'
cards['w5-14'] = page('paper', f"""
<div class="fr" style="position:absolute;right:80px;top:70px;font-size:300px;line-height:1;color:var(--brass);opacity:.18;font-style:italic">?</div>
<div style="position:relative;margin-top:30px"><div class="kicker">Discussion</div>
<h1 style="margin-top:12px;font-size:64px">Which market <em>first?</em></h1>
<p class="sub" style="margin-top:8px;font-size:24px">Fit against effort</p></div>
<div style="position:relative;display:flex;gap:18px;margin-top:30px;height:520px">
 <div style="width:40px;flex:none;position:relative"><div style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--navy)"></div><div style="position:absolute;left:-14px;top:50%;margin-top:-40px;writing-mode:vertical-rl;transform:rotate(180deg);font-size:18px;letter-spacing:4px;font-weight:700;color:#6d7780;background:var(--paper);padding:8px 0">FIT</div></div>
 <div style="flex:1;display:flex;flex-direction:column">
  <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:14px">
   {quad('Start here','High fit, low effort',True)}{quad('Plan for year two','High fit, high effort')}
   {quad('Test only if cheap','Low fit, low effort')}{quad('Park it','Low fit, high effort')}
  </div>
  <div style="height:2px;background:var(--navy);margin-top:16px"></div>
  <div style="font-size:18px;letter-spacing:4px;font-weight:700;color:#6d7780;text-align:center;margin-top:10px">EFFORT</div>
 </div>
</div>
""", 'Source: Fieldmark discussion')

for k, v in cards.items():
    open(os.path.join(OUT, k + '.html'), 'w').write(v)
print(len(cards))
