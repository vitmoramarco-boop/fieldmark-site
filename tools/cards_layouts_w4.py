# Fieldmark LinkedIn card layouts, week of 9-15 Dec 2026 (w4). 14 different layouts in the site style.
# Copy this file for a new week, change the text in each card, keep layouts varied. Run: python3 tools/cards_layouts_w4.py (writes html/), then node tools/cards_render.js (writes png/).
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

# 01 Wed am - calendar tile, paper
cards['w4-01'] = page('paper', """
<div style="display:flex;gap:64px;align-items:center;margin-top:70px">
 <div style="width:330px;flex:none;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px -30px rgba(15,30,43,.45);background:#fff;border:1px solid var(--line)">
  <div style="background:var(--navy);color:var(--brass);text-align:center;padding:22px 0;font-weight:700;letter-spacing:6px;font-size:26px">DEC 2026</div>
  <div class="fr" style="text-align:center;font-size:230px;line-height:1;padding:24px 0 36px;color:var(--navy);font-weight:500">31</div>
 </div>
 <div>
  <div class="kicker">US market - FDA</div>
  <h1 style="margin-top:18px;font-size:56px">Food facility registrations must be <em>renewed</em> by this date</h1>
 </div>
</div>
<div style="margin-top:64px;font-size:27px">
 <div style="padding:20px 0;border-top:1px solid var(--line);display:flex;gap:24px"><b style="color:var(--brass2);width:44px">01</b>Every two years, 1 October to 31 December of even years</div>
 <div style="padding:20px 0;border-top:1px solid var(--line);display:flex;gap:24px"><b style="color:var(--brass2);width:44px">02</b>Domestic and foreign facilities, unique facility identifier (DUNS)</div>
 <div style="padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:flex;gap:24px"><b style="color:var(--brass2);width:44px">03</b>Not renewed = expired</div>
</div>
""", 'Source: U.S. FDA, "FDA Reminds Food Facilities of Biennial Renewal Requirements", 29 September 2026')

# 02 Wed pm - paper sheet on navy, checkboxes
items = ['FDA registration renewed','US agent named','Prior notice for each shipment','Importer ready for FSVP','US label: Nutrition Facts and allergens','Extra filing for low-acid canned foods']
rows = ''.join(f'<div style="display:flex;align-items:center;gap:22px;padding:15px 0;border-bottom:1px dashed #cfc6b4"><span style="width:34px;height:34px;border:2.5px solid var(--navy);border-radius:7px;display:inline-flex;align-items:center;justify-content:center;flex:none"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" fill="none" stroke="#9A7735" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>{t}</div>' for t in items)
cards['w4-02'] = page('navy', f"""
<svg style="position:absolute;right:-200px;top:-200px;opacity:.7" width="620" height="620">{globe(310,310,280,routes=True,opacity=.4)}</svg>
<h1 style="margin-top:46px;position:relative;font-size:60px;max-width:640px">Before your first shipment to the <em>US</em></h1>
<div style="position:relative;margin-top:44px;background:var(--paper);color:var(--navy);border-radius:18px;padding:30px 44px 26px;transform:rotate(-1.2deg);box-shadow:0 40px 80px -30px rgba(0,0,0,.6);font-size:27px;font-weight:500">
 <div style="display:flex;justify-content:space-between;font-size:18px;letter-spacing:4px;font-weight:700;color:var(--brass2);padding-bottom:8px">EXPORT FILE - USA<span>CHECKLIST</span></div>
 {rows}
</div>
""", 'Source: Fieldmark checklist')

# 03 Thu am - 14 allergen grid
al = ['Cereals with gluten','Crustaceans','Eggs','Fish','Peanuts','Soybeans','Milk','Tree nuts','Celery','Mustard','Sesame','Sulphites','Lupin','Molluscs']
tiles = ''.join(f'<div style="border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:16px 18px;height:104px;display:flex;flex-direction:column;justify-content:space-between"><span style="font-size:16px;color:var(--brass2);font-weight:700">{i+1:02d}</span><b style="font-size:23px;font-weight:600">{a}</b></div>' for i,a in enumerate(al))
cards['w4-03'] = page('paper', f"""
<div style="display:flex;align-items:flex-end;gap:36px;margin-top:40px">
 <div class="fr" style="font-size:210px;line-height:.8;color:var(--brass2);font-weight:500">14</div>
 <h1 style="font-size:50px;padding-bottom:6px">Allergens that must <em>stand out</em> on EU labels</h1>
</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:44px">{tiles}
 <div style="grid-column:span 2;background:var(--navy);color:var(--cream);border-radius:14px;padding:18px 22px;font-size:21px;line-height:1.35;display:flex;align-items:center">Emphasised in the ingredients list by font, style or background colour</div>
</div>
""", 'Source: Regulation (EU) No 1169/2011, Article 21 and Annex II')

# 04 Thu pm - before / after split
cards['w4-04'] = page('paper', """
<div style="position:absolute;left:0;right:0;top:540px;bottom:0;background:var(--navy)"></div>
<div style="position:relative;margin-top:36px">
 <div class="kicker">Worked example</div>
 <h1 style="margin-top:14px;font-size:54px">An ingredients list made ready for the <em>EU</em></h1>
 <div style="margin-top:40px;display:flex;gap:26px;align-items:flex-start">
  <span style="flex:none;background:#e7e1d4;color:#6d7780;font-weight:700;font-size:18px;letter-spacing:3px;padding:8px 14px;border-radius:30px">BEFORE</span>
  <p style="font-size:27px;line-height:1.5;color:#55606a">Ingredients: rice flour, sugar, almonds (12%), eggs, skimmed milk powder, sunflower oil, raising agent: sodium bicarbonate, salt.</p>
 </div>
 <div style="margin-top:96px;display:flex;gap:26px;align-items:flex-start;color:var(--cream)">
  <span style="flex:none;background:var(--brass);color:var(--navy);font-weight:700;font-size:18px;letter-spacing:3px;padding:8px 14px;border-radius:30px">AFTER</span>
  <p style="font-size:29px;line-height:1.5">Ingredients: rice flour, sugar, <b style="color:var(--brass)">ALMONDS</b> (12%), <b style="color:var(--brass)">EGGS</b>, skimmed <b style="color:var(--brass)">MILK</b> powder, sunflower oil, raising agent: sodium bicarbonate, salt.</p>
 </div>
 <p style="margin-top:34px;margin-left:122px;font-size:23px;color:#c9d0d6">Each allergen emphasised. The data sheet says the same.</p>
</div>
""", 'Source: Regulation (EU) No 1169/2011, Article 21 and Annex II', '.card .foot{position:relative;color:var(--cream);border-top-color:rgba(201,164,92,.35)!important}.card .src{color:#8A96A3!important}')

# 05 Fri am - timeline
cards['w4-05'] = page('navy', """
<div class="kicker" style="margin-top:48px">US Food Traceability Rule</div>
<h1 style="margin-top:16px">New compliance date: <em>20 July 2028</em></h1>
<div style="position:relative;margin-top:90px;height:200px">
 <div style="position:absolute;left:0;right:0;top:60px;height:2px;background:rgba(247,244,238,.25)"></div>
 <div style="position:absolute;left:300px;right:0;top:59px;height:4px;background:var(--brass)"></div>
 <div style="position:absolute;left:40px;top:44px;width:34px;height:34px;border-radius:50%;border:2px solid #8A96A3;background:var(--navy)"></div>
 <div style="position:absolute;left:0;top:104px;font-size:24px;color:#8A96A3"><s>January 2026</s><br><span style="font-size:19px">original date</span></div>
 <div style="position:absolute;left:300px;top:44px;width:34px;height:34px;border-radius:50%;background:var(--paper)"></div>
 <div style="position:absolute;left:250px;top:104px;font-size:24px;text-align:center;width:140px">Today</div>
 <div style="position:absolute;right:30px;top:30px;width:64px;height:64px;border-radius:50%;background:var(--brass);box-shadow:0 0 0 16px rgba(201,164,92,.18)"></div>
 <div style="position:absolute;right:0;top:118px;font-size:27px;font-weight:700;color:var(--brass);text-align:right">20 July 2028</div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;margin-top:40px;border-top:1px solid rgba(201,164,92,.35)">
 <div style="padding:26px 24px 0 0;font-size:23px;line-height:1.4"><b class="fr" style="display:block;font-size:44px;color:var(--brass);font-weight:500">24 h</b>Records to the FDA after a request</div>
 <div style="padding:26px 24px 0;border-left:1px solid rgba(201,164,92,.35);font-size:23px;line-height:1.4">Foods on the Food Traceability List</div>
 <div style="padding:26px 0 0 24px;border-left:1px solid rgba(201,164,92,.35);font-size:23px;line-height:1.4">Foreign and US firms: shipping, receiving, transformation</div>
</div>
""", 'Source: U.S. FDA, "FSMA Final Rule on Requirements for Additional Traceability Records for Certain Foods", content current as of 4 November 2026')

# 06 Fri pm - carton label sticker
checks = ['Lot code on unit, carton, pallet','Lot linked to raw materials','Records searchable by lot','Date next to lot code','Written recall procedure','Recent mock recall on file']
bars = ''.join(f'<span style="display:inline-block;width:{w}px;height:110px;background:var(--navy);margin-right:{g}px"></span>' for w,g in [(4,5),(2,4),(6,3),(2,6),(4,3),(8,4),(2,5),(4,3),(2,4),(6,6),(2,3),(4,5),(8,3),(2,4),(4,6),(2,3),(6,4),(2,5),(4,3),(2,0)])
li = ''.join(f'<div style="display:flex;gap:18px;padding:13px 0;border-bottom:1px solid rgba(201,164,92,.25);font-size:25px"><span style="color:var(--brass);font-weight:700;width:34px">{i+1}</span>{t}</div>' for i,t in enumerate(checks))
cards['w4-06'] = page('navy', f"""
<h1 style="margin-top:42px;font-size:56px">Lot codes and traceability: what a <em>buyer</em> checks</h1>
<div style="display:flex;gap:48px;margin-top:46px;align-items:flex-start">
 <div style="flex:none;width:340px;background:#fff;color:var(--navy);border-radius:10px;padding:24px 24px 20px;transform:rotate(-2deg);box-shadow:0 30px 60px -25px rgba(0,0,0,.7);font-family:In">
  <div style="font-size:15px;letter-spacing:3px;font-weight:700;color:#6d7780">CARTON LABEL</div>
  <div style="margin-top:14px;border:2.5px solid var(--brass2);border-radius:6px;padding:10px 12px"><div style="font-size:14px;letter-spacing:2px;color:var(--brass2);font-weight:700">LOT</div><div style="font-size:30px;font-weight:700;letter-spacing:2px">L-XXXXX</div></div>
  <div style="margin-top:10px;border:1px solid #d5d5d5;border-radius:6px;padding:10px 12px"><div style="font-size:14px;letter-spacing:2px;color:#6d7780;font-weight:700">BEST BEFORE</div><div style="font-size:26px;font-weight:600">DD/MM/YYYY</div></div>
  <div style="margin-top:16px;line-height:0;white-space:nowrap">{bars}</div>
 </div>
 <div style="flex:1">{li}</div>
</div>
""", 'Source: Fieldmark checklist')

# 07 Sat am - SIAL globe
cards['w4-07'] = page('navy', f"""
<svg style="position:absolute;right:-150px;top:250px" width="560" height="560">{globe(280,280,250,routes=True,opacity=.45)}</svg>
<div style="position:relative;margin-top:70px">
 <div class="kicker">SIAL Paris 2026</div>
 <div class="fr" style="font-size:190px;line-height:1;color:var(--brass);font-weight:500;margin-top:20px">305,000</div>
 <h1 style="font-size:52px;margin-top:6px;max-width:560px">professionals in <em>five days</em></h1>
 <p class="sub" style="margin-top:20px">72% of visitors international</p>
</div>
<div style="position:relative;margin-top:62px;display:grid;grid-template-columns:repeat(3,1fr);background:rgba(15,30,43,.82);border-top:1px solid rgba(201,164,92,.35);border-bottom:1px solid rgba(201,164,92,.35)">
 <div style="padding:24px 20px 24px 0"><b class="fr" style="font-size:46px;font-weight:500;color:var(--cream)">8,000</b><div style="font-size:21px;color:#c9d0d6">exhibitors</div></div>
 <div style="padding:24px 20px;border-left:1px solid rgba(201,164,92,.35)"><b class="fr" style="font-size:46px;font-weight:500">192</b><div style="font-size:21px;color:#c9d0d6">countries and regions</div></div>
 <div style="padding:24px 20px;border-left:1px solid rgba(201,164,92,.35)"><b class="fr" style="font-size:46px;font-weight:500">15,000+</b><div style="font-size:21px;color:#c9d0d6">business meetings</div></div>
</div>
""", 'Source: SIAL Paris via Business Wire, "Diplomacy, Business, Innovation: SIAL Paris 2026 at the Heart of Global Food Challenges", 5 November 2026. Next edition: October 2028')

# 08 Sat pm - vertical timeline
steps = [('Day 1','Sort hot, warm and cold'),('Day 2','Email hot contacts with data sheet and price list'),('Day 3','Confirm samples and dispatch dates'),('Day 5','Email warm contacts one fitting product'),('Day 7','Chase hot contacts who have not replied'),('Day 10','Log every next step and due date')]
tl = ''.join(f'<div style="display:flex;gap:30px;align-items:center;position:relative;height:96px"><div style="width:128px;flex:none;text-align:right;font-weight:700;font-size:24px;color:var(--brass2)">{d}</div><div style="width:24px;height:24px;flex:none;border-radius:50%;background:{"var(--navy)" if i in (0,5) else "var(--paper)"};border:3px solid var(--navy);position:relative;z-index:1"></div><div style="font-size:27px">{t}</div></div>' for i,(d,t) in enumerate(steps))
cards['w4-08'] = page('paper', f"""
<div style="margin-top:44px"><div class="kicker">Worked example</div>
<h1 style="margin-top:14px;font-size:58px">After the fair: a <em>10-day</em> follow-up plan</h1></div>
<div style="position:relative;margin-top:44px">
 <div style="position:absolute;left:169px;top:42px;bottom:42px;width:3px;background:var(--line)"></div>
 {tl}
</div>
""", 'Source: Fieldmark worked example')

# 09 Sun am - donut
def donut(pct, r, w, color, track):
    c = 2*math.pi*r; d = c*pct/100
    return f'<circle r="{r}" cx="0" cy="0" fill="none" stroke="{track}" stroke-width="{w}"/><circle r="{r}" cx="0" cy="0" fill="none" stroke="{color}" stroke-width="{w}" stroke-dasharray="{d:.1f} {c:.1f}" transform="rotate(-90)" stroke-linecap="butt"/>'
cards['w4-09'] = page('navy', f"""
<div style="display:flex;align-items:center;gap:56px;margin-top:64px">
 <svg width="430" height="430" viewBox="-215 -215 430 430" style="flex:none">{donut(38.7,180,48,'#C9A45C','rgba(247,244,238,.1)')}
  <text x="0" y="22" text-anchor="middle" font-family="Fr" font-size="96" fill="#C9A45C" font-weight="500">38.7%</text>
  <text x="0" y="70" text-anchor="middle" font-family="In" font-size="20" fill="#c9d0d6" letter-spacing="3">VALUE SHARE</text></svg>
 <div><div class="kicker">Private label in Europe</div>
 <h1 style="margin-top:16px;font-size:50px">Private label value share across <em>17 European markets</em></h1>
 <p class="sub" style="margin-top:18px">Up 0.28 points on the year before</p></div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;margin-top:56px;border-top:1px solid rgba(201,164,92,.35)">
 <div style="padding:28px 24px 0 0;display:flex;gap:22px;align-items:center">
  <svg width="96" height="96" viewBox="-48 -48 96 96">{donut(52.3,38,12,'#C9A45C','rgba(247,244,238,.12)')}</svg>
  <div><b class="fr" style="font-size:44px;font-weight:500">52.3%</b><div style="font-size:22px;color:#c9d0d6">Switzerland, the highest</div></div></div>
 <div style="padding:28px 0 0 28px;border-left:1px solid rgba(201,164,92,.35);display:flex;gap:22px;align-items:center">
  <svg width="96" height="96" viewBox="0 0 96 96"><path d="M14 70 L40 50 L56 58 L84 26" fill="none" stroke="#C9A45C" stroke-width="5" stroke-linecap="round"/><path d="M70 26h14v14" fill="none" stroke="#C9A45C" stroke-width="5" stroke-linecap="round"/></svg>
  <div><b class="fr" style="font-size:44px;font-weight:500">+1.1 pts</b><div style="font-size:22px;color:#c9d0d6">Spain, the biggest gain</div></div></div>
</div>
""", 'Source: PLMA International, "Private label sales and shares surge across Europe" (data: NielsenIQ, 52 weeks to week 40 2025)')

# 10 Sun pm - discussion, big question mark
qs = ['Spare capacity?','Spec, cost and volume?','Right certificates?','Competes with your brand?','Too much with one customer?','Artwork and audits?']
qg = ''.join(f'<div style="border-top:2px solid var(--navy);padding:16px 0 22px;font-size:27px;font-weight:600"><span style="display:block;font-size:17px;letter-spacing:3px;color:var(--brass2);margin-bottom:6px">Q{i+1}</span>{q}</div>' for i,q in enumerate(qs))
cards['w4-10'] = page('paper', f"""
<div class="fr" style="position:absolute;right:70px;top:60px;font-size:520px;line-height:1;color:var(--brass);opacity:.22;font-style:italic">?</div>
<div style="position:relative;margin-top:60px"><div class="kicker">Discussion</div>
<h1 style="margin-top:16px;font-size:68px;max-width:720px">Your brand, <em>private label</em>, or both?</h1>
<p class="sub" style="margin-top:18px">6 questions before you answer a retailer</p></div>
<div style="position:relative;display:grid;grid-template-columns:1fr 1fr;column-gap:48px;margin-top:48px">{qg}</div>
""", 'Source: Fieldmark checklist')

# 11 Mon am - bar chart
mk = [('Germany',10.9,'+5.5%'),('France',7.8,'+6.1%'),('United States',7.4,'-4.5%'),('United Kingdom',4.8,'+2.9%'),('Spain',3.2,'+12.3%')]
bars2 = ''.join(f'<div style="display:grid;grid-template-columns:230px 1fr 120px;align-items:center;gap:20px;padding:13px 0"><div style="font-size:25px;font-weight:600">{n}</div><div style="position:relative;height:40px"><div style="height:40px;width:{v/10.9*100:.1f}%;background:{"var(--navy)" if ch.startswith("+") else "#8A96A3"};border-radius:0 6px 6px 0;display:flex;align-items:center;justify-content:flex-end;padding-right:12px;color:var(--cream);font-weight:700;font-size:21px">EUR {v}bn</div></div><div style="font-size:23px;font-weight:700;color:{"var(--brass2)" if ch.startswith("+") else "#8A96A3"}">{ch}</div></div>' for n,v,ch in mk)
cards['w4-11'] = page('paper', f"""
<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:46px;gap:30px">
 <div><div class="kicker">Italian agri-food exports, 2025</div>
 <div class="fr" style="font-size:150px;line-height:1;color:var(--navy);font-weight:500;margin-top:14px">EUR <span style="color:var(--brass2)">70.9</span>bn</div></div>
 <div style="text-align:right;padding-bottom:18px"><b style="font-size:40px;color:var(--brass2)">+5.2%</b><div style="font-size:22px;color:#6d7780">on 2024</div></div>
</div>
<div style="margin-top:40px;border-top:1px solid var(--line);padding-top:16px">
 <div style="font-size:19px;letter-spacing:3px;font-weight:700;color:#6d7780;margin-bottom:8px">TOP 5 MARKETS</div>{bars2}
</div>
""", 'Source: MAECI Economic Observatory on Istat data, "Il sapore dell\'Italia nel mondo - Agroalimentare", May 2026')

# 12 Mon pm - pallet diagram
def pallet():
    s = ''; bw, bh = 52, 34
    for layer in range(7):
        for col in range(5):
            x = 40 + col*bw; y = 300 - (layer+1)*bh
            s += f'<rect x="{x}" y="{y}" width="{bw-3}" height="{bh-3}" rx="3" fill="{"#C9A45C" if layer==6 else "#F7F4EE"}" opacity="{1 if layer==6 else .9}"/>'
    s += '<rect x="34" y="302" width="268" height="12" fill="#9A7735"/><rect x="40" y="314" width="20" height="16" fill="#9A7735"/><rect x="158" y="314" width="20" height="16" fill="#9A7735"/><rect x="276" y="314" width="20" height="16" fill="#9A7735"/>'
    s += '<path d="M322 64 V300" stroke="#C9A45C" stroke-width="2"/><path d="M314 64h16M314 300h16" stroke="#C9A45C" stroke-width="2"/><text x="340" y="190" fill="#C9A45C" font-family="In" font-size="22" font-weight="700">7 layers</text>'
    s += '<path d="M40 40 H298" stroke="#C9A45C" stroke-width="2"/><text x="40" y="28" fill="#C9A45C" font-family="In" font-size="20" font-weight="700">top layer: 10 cartons</text>'
    return s
cards['w4-12'] = page('navy', f"""
<div style="margin-top:40px"><div class="kicker">Worked example</div>
<h1 style="margin-top:14px;font-size:54px">An importer does not buy packs. They buy <em>pallets.</em></h1></div>
<div style="display:flex;gap:30px;align-items:center;margin-top:40px">
 <svg width="470" height="340" viewBox="0 0 470 340" style="flex:none">{pallet()}</svg>
 <div style="flex:1">
  <div class="fr" style="font-size:150px;line-height:.9;color:var(--brass);font-weight:500">840</div>
  <div style="font-size:26px;margin-top:8px">packs per pallet</div>
  <div style="margin-top:26px;font-size:24px;line-height:1.7;color:#c9d0d6">12 packs per carton<br>10 cartons per layer<br>7 layers = 70 cartons</div>
 </div>
</div>
<div style="margin-top:34px;display:flex;gap:14px;flex-wrap:wrap">
 <span style="border:1.5px solid var(--brass);border-radius:40px;padding:10px 22px;font-size:22px">Price per pack</span>
 <span style="border:1.5px solid var(--brass);border-radius:40px;padding:10px 22px;font-size:22px">per carton</span>
 <span style="border:1.5px solid var(--brass);border-radius:40px;padding:10px 22px;font-size:22px">per pallet</span>
 <span style="background:var(--brass);color:var(--navy);border-radius:40px;padding:10px 22px;font-size:22px;font-weight:700">Incoterm stated</span>
</div>
""", 'Source: Fieldmark worked example. All quantities are illustrative')

# 13 Tue am - Japan 9 tiles
jp = ['Shrimp','Crab','Eggs','Milk','Peanuts','Buckwheat','Walnuts','Wheat']
jt = ''.join(f'<div style="border:1.5px solid rgba(247,244,238,.25);border-radius:14px;height:112px;display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:600">{a}</div>' for a in jp)
jt += '<div style="background:var(--brass);color:var(--navy);border-radius:14px;height:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30px;font-weight:700"><span style="font-size:15px;letter-spacing:3px">NEW</span>Cashew</div>'
cards['w4-13'] = page('navy', f"""
<svg style="position:absolute;right:96px;top:150px" width="190" height="190"><circle cx="95" cy="95" r="62" fill="#C9A45C" opacity=".9"/><circle cx="95" cy="95" r="94" fill="none" stroke="#C9A45C" stroke-opacity=".4"/></svg>
<div style="margin-top:52px;position:relative;max-width:640px"><div class="kicker">Japan</div>
<div style="display:flex;align-items:flex-end;gap:28px;margin-top:10px"><div class="fr" style="font-size:180px;line-height:.85;color:var(--brass);font-weight:500">9</div>
<h1 style="font-size:46px;padding-bottom:6px">mandatory allergens on labels, now with <em>cashew</em></h1></div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:46px">{jt}</div>
<p style="margin-top:24px;font-size:23px;color:#c9d0d6">In effect from 1 April 2026, two-year transition for cashew</p>
""", 'Sources: ChemLinked, 23 April 2026; FoodNavigator, 28 January 2026')

# 14 Tue pm - pack mock with numbered pins
pins = [('1','Language'),('2','Allergen list'),('3','Nutrition table'),('4','Date marking'),('5','Importer name and address'),('6','Claims and origin')]
leg = ''.join(f'<div style="display:flex;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);font-size:25px"><span style="width:38px;height:38px;border-radius:50%;background:var(--navy);color:var(--brass);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:19px;flex:none">{n}</span>{t}</div>' for n,t in pins)
def pin(n,x,y): return f'<div style="position:absolute;left:{x}px;top:{y}px;width:42px;height:42px;border-radius:50%;background:var(--brass);color:var(--navy);font-weight:700;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 0 0 6px rgba(201,164,92,.25)">{n}</div>'
pack = f"""<div style="position:relative;width:360px;height:470px;flex:none;background:var(--navy);border-radius:18px;padding:26px;color:var(--cream);box-shadow:0 30px 60px -30px rgba(15,30,43,.6)">
 <div style="height:16px;width:60%;background:rgba(247,244,238,.85);border-radius:4px"></div>
 <div style="height:10px;width:40%;background:rgba(247,244,238,.4);border-radius:4px;margin-top:12px"></div>
 <div style="margin-top:26px;height:80px;border:1.5px dashed rgba(201,164,92,.6);border-radius:8px"></div>
 <div style="margin-top:14px;height:110px;border:1.5px solid rgba(247,244,238,.35);border-radius:8px;padding:10px">{''.join('<div style="height:6px;background:rgba(247,244,238,.3);margin:8px 0;border-radius:3px"></div>' for _ in range(5))}</div>
 <div style="display:flex;gap:10px;margin-top:14px"><div style="flex:1;height:40px;border:1.5px solid rgba(247,244,238,.35);border-radius:8px"></div><div style="flex:1;height:40px;border:1.5px solid rgba(247,244,238,.35);border-radius:8px"></div></div>
 <div style="margin-top:14px;height:46px;border:1.5px solid rgba(247,244,238,.35);border-radius:8px"></div>
 {pin(1,290,14)}{pin(2,290,94)}{pin(3,290,196)}{pin(4,-20,312)}{pin(5,290,368)}{pin(6,-20,90)}
</div>"""
cards['w4-14'] = page('paper', f"""
<div style="margin-top:40px"><div class="kicker">Same product, new market</div>
<h1 style="margin-top:14px;font-size:56px">What changes on your label from <em>one market to the next</em></h1></div>
<div style="display:flex;gap:56px;align-items:center;margin-top:44px">{pack}<div style="flex:1">{leg}</div></div>
""", 'Source: Fieldmark checklist')

for k, v in cards.items():
    open(os.path.join(OUT, k + '.html'), 'w').write(v)
print(len(cards))
