# Builds app/ff-app.v75.js from app/ff-app.v74.js.
# Run from the repo root:  python3 -I dev-debug/build-app-v75.py
# Every edit is an exact, asserted string replacement so a changed base file fails loudly.
import io

SRC, OUT, CSS = "app/ff-app.v74.js", "app/ff-app.v75.js", "app/ff-app.v75.desktop.src.css"
s = io.open(SRC, encoding="utf8").read()


def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, "expected %d, found %d: %s" % (count, n, old[:70])
    s = s.replace(old, new)


# 1) Currency button: one label per currency everywhere (was the code "EGP" until Salla's list loaded, then the symbol).
rep('e=a&&a.symbol&&String(a.symbol).length<=4?a.symbol:t;return\'<button class="fa-ib fa-cu"',
    'e="SAR"===t?"ر.س":y[t]||(a&&a.symbol&&String(a.symbol).length<=4?a.symbol:t);return\'<button class="fa-ib fa-cu"')

# 2) Cart discount tiers: thresholds were hardcoded in SAR; show them in the customer's currency.
rep("<small>'+x[0]+' ر.س</small>", "<small>'+k(Math.round(x[0]/f))+'</small>")
rep("(حتى 30 ر.س). ينطبق", "(حتى '+k(Math.round(30/f))+'). ينطبق")
rep('"<b>خصم السلة يبدأ من 100 ريال</b>"', '"<b>خصم السلة يبدأ من "+k(Math.round(100/f))+"</b>"', 2)

# 3) Home: trust strip under the search box.
BN_OLD = '<div class="fa-bn"><div style="background:linear-gradient(135deg,#171717,#3A2A05)"><div><b>خصم 10% على أول طلب</b><small>استخدم الكود عند الدفع</small></div><em data-copy="FA10">انسخ الكود FA10</em></div>'
BN_NEW = ('<div class="fa-ts"><span>\'+g.star+\'4.8 (+2,500 تقييم)</span><span>\'+g.shield+\'ضمان تعويض</span>'
          '<span class="dk">\'+g.bolt+\'تنفيذ تلقائي</span><span>\'+g.lock+\'دفع آمن</span></div>'
          # 4) Home: first banner states the offer; the coupon becomes its button.
          '<div class="fa-bn"><div style="background:linear-gradient(135deg,#1B2540,#0D1426);box-shadow:inset 0 0 0 1px rgba(255,171,1,.4)">'
          '<div><b>متابعين وتفاعل عربي <span style="color:#FFAB01">بضمان تعويض</span></b>'
          '<small>تنفيذ تلقائي يبدأ بعد الدفع مباشرة</small></div>'
          '<em data-copy="FA10" style="background:#FFAB01;color:#171717">خصم 10% لأول طلب · انسخ FA10</em></div>')
rep(BN_OLD, BN_NEW)

# 5) Home: one palette. Platform colour stays as an accent behind the platform icon only.
rep('style="background:linear-gradient(135deg,#D62976,#962FBF)"><div><b>متابعين انستقرام',
    'style="background:linear-gradient(225deg,#1B2540 52%,#A62C8E)"><div><b>متابعين انستقرام')
rep('style="background:linear-gradient(135deg,#F5C400,#FF9F0A);color:#171717"><div><b>زيادة سكور سناب',
    'style="background:linear-gradient(225deg,#1B2540 52%,#B58A00)"><div><b>زيادة سكور سناب')
rep('background:linear-gradient(135deg,rgb(124,58,237),rgb(219,39,119));color:rgb(255,255,255);text-decoration:none;box-shadow:0 10px 24px -12px rgba(124,58,237,.7)"',
    'background:rgba(255,171,1,.08);border:1px dashed rgba(255,171,1,.55);color:inherit;text-decoration:none"')
rep('<b style="display:block;font-size:16px;color:rgb(255,255,255)">جرّب مجاناً</b><small style="display:block;font-size:12.5px;line-height:1.6;color:rgba(255,255,255,.85)">',
    '<b style="display:block;font-size:16px;color:inherit">جرّب مجاناً</b><small style="display:block;font-size:12.5px;line-height:1.6;color:inherit;opacity:.75">')
rep('background:rgb(255,255,255);color:rgb(124,58,237);font-weight:800;font-size:13px;padding:8px 12px;border-radius:12px">جرّب الحين</em>',
    'background:#FFAB01;color:#171717;font-weight:800;font-size:13px;padding:8px 12px;border-radius:12px">جرّب الحين</em>')

# 6) Product cards on the home page show the rating, like the list cards already do.
rep('"<div><b>"+v(t.name)+"</b>"+Et(t)+"</div></a>"}function Lt(t)',
    '"<div><b>"+v(t.name)+"</b>"+(t.rating?\'<span class="fa-rt">\'+g.star+(+t.rating).toFixed(1)+(t.count?" ("+t.count+")":"")+"</span>":"")+Et(t)+"</div></a>"}function Lt(t)')

# 7) Home "آخر طلباتك": skip orders with a zero total (old cancelled/free orders looked broken).
rep('S().api.order.fetch().then(function(a){var e=(a.data||[]).slice(0,2);e.length&&(t.querySelector("#faRecent")',
    'S().api.order.fetch().then(function(a){var e=(a.data||[]).filter(function(o){return+(o.total&&(null!=o.total.amount?o.total.amount:o.total)||o.amount||0)>0}).slice(0,2);e.length&&(t.querySelector("#faRecent")')

# 8) CSS layer (desktop layout + the new elements). Goes through ffDk() with the rest of the sheet.
css = io.open(CSS, encoding="utf8").read().replace("\n", "")
assert '"' not in css and "\\" not in css and css.count("{") == css.count("}")
anchor = '#faBest .fa-pc img,#faBest .fa-pc .im{aspect-ratio:1/1;height:auto;max-height:220px;object-fit:cover}}'
rep(anchor, anchor + css)

io.open(OUT, "w", encoding="utf8").write(s)
print("wrote", OUT, len(s))
