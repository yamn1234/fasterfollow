# Builds app/ff-app.v77.js from app/ff-app.v76.js.  Run from the repo root:  python3 -I dev-debug/build-app-v77.py
# Category page: service chooser becomes a tile grid with live price and rating; compact header card.
import io

SRC, OUT, CSS = "app/ff-app.v76.js", "app/ff-app.v77.js", "app/ff-app.v77.cat.src.css"
s = io.open(SRC, encoding="utf8").read()


def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, "expected %d, found %d: %s" % (count, n, old[:70])
    s = s.replace(old, new)


# 1) Header card: icon beside the title (shorter, so the services are on the first screen).
rep('+b[e.k]+"</span><b>خدمات "+e.n+"</b><small>"+v(e.d)+"</small></div>")',
    '+b[e.k]+\'</span><span class="t"><b>خدمات \'+e.n+"</b><small>"+v(e.d)+"</small></span></div>")')

# 2) Service chooser: tiles instead of a long list.
rep('<div class="fa-h">اختر الخدمة</div><div class="fa-sl">\'+e.s.map(function(t){return\'<a class="fa-sr" href="\'+l(t[3])+\'"><span class="e">\'+(g[t[0]]||g.star)+\'</span><span class="tx"><b>\'+v(t[1])+"</b><small>"+v(t[2])+\'</small></span><span class="ch">\'+g.chev+"</span></a>"}).join("")+"</div>")',
    '<div class="fa-h">اختر الخدمة<span class="n">\'+e.s.length+\' خدمات</span></div><div class="fa-sg\'+(e.s.length%2?" od":"")+\'">\'+e.s.map(function(t){return\'<a class="fa-st" data-sp="\'+t[3]+\'" href="\'+l(t[3])+\'"><span class="e">\'+(g[t[0]]||g.star)+"</span><b>"+v(t[1])+"</b><small>"+v(t[2])+\'</small><span class="ft"></span></a>\'}).join("")+"</div>")')

# 3) Full list heading names the platform and shows the count.
rep('<div class="fa-h">كل الخدمات</div><div class="fa-chips" id="faTy">',
    '<div class="fa-h">\'+(e?"كل خدمات "+e.n:"كل الخدمات")+\'<span class="n" data-an></span></div><div class="fa-chips" id="faTy">')

# 4) Once the products load: price + rating on each tile, badge on the most reviewed one.
rep('I(a.id).then(function(a){i=a;var e=Tt.filter(',
    'I(a.id).then(function(a){i=a;!function(){var m={},bt=null,an=t.querySelector("[data-an]");an&&(an.textContent=a.length+" خدمة");a.forEach(function(p){m[p.id]=p});[].forEach.call(t.querySelectorAll(".fa-st"),function(el){var p=m[el.getAttribute("data-sp")],f=el.querySelector(".ft");if(!p||!f)return;el.classList.toggle("out",!!p.out);f.innerHTML=Et(p)+(p.rating?\'<span class="fa-rt">\'+g.star+(+p.rating).toFixed(1)+"</span>":"");!p.out&&p.count>(bt?bt.c:19)&&(bt={c:p.count,el:el})});bt&&bt.el.insertAdjacentHTML("afterbegin",\'<i class="bd">الأكثر تقييمًا</i>\')}();var e=Tt.filter(')

# 5) CSS.
css = io.open(CSS, encoding="utf8").read().replace("\n", "")
assert '"' not in css and "\\" not in css and css.count("{") == css.count("}")
anchor = '#faCD{position:absolute;inset:0;z-index:45'
rep(anchor, css + anchor)

io.open(OUT, "w", encoding="utf8").write(s)
print("wrote", OUT, len(s))
