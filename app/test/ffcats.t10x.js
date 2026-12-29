
/* FF CATS v1: platform screen -> sub-categories (accounts, followers, likes ...) -> products, app-style */
(function(){ try{
  if(window.__ffCatsA) return; window.__ffCatsA=1;
  var W=window, D=document;
  var PL={
    1132220743:{k:'tt',re:/تيك ?توك|tiktok/i,x:[1832009303]},
    1248447987:{k:'ig',re:/انستقرام|انستا|instagram/i,x:[1729637814]},
    754093200:{k:'sc',re:/سناب|snap/i,x:[2124194603,417478195]},
    1990276475:{k:'yt',re:/يوتيوب|youtube/i,x:[]},
    405094608:{k:'x',re:/تويتر|twitter|اكس/i,x:[]},
    1678186289:{k:'jc',re:/جاكو|jaco/i,x:[]},
    2145707969:{k:'fb',re:/فيسبوك|فيس بوك|facebook/i,x:[]},
    425073274:{k:'tg',re:/تيليجرام|تليجرام|تليقرام|تلقرام|telegram/i,x:[]},
    873421506:{k:'tw',re:/تويتش|twitch/i,x:[]},
    1634679600:{k:'kk',re:/كيك|kick/i,x:[]},
    510159981:{k:'th',re:/ثريدز|threads/i,x:[]},
    1693755869:{k:'kw',re:/كواي|kwai/i,x:[]},
    290237265:{k:'lk',re:/لايكي|likee/i,x:[]},
    1593417633:{k:'sp',re:/سبوتيفاي|spotify/i,x:[]},
    1426957509:{k:'wa',re:/واتساب|whatsapp/i,x:[]}
  };
  var ACC_CATS=[1879903190,531407274];
  var PC={tt:'#FE2C55',ig:'#E1306C',sc:'#F5C400',yt:'#FF2D2D',x:'#1D9BF0',fb:'#1877F2',tg:'#229ED9',tw:'#9146FF',kk:'#3BD80F',th:'#8B8FF7',kw:'#FF7A00',lk:'#FF3E8E',sp:'#1DB954',wa:'#25D366',jc:'#FFAB01'};
  var PN={tt:'تيك توك',ig:'انستقرام',sc:'سناب شات',yt:'يوتيوب',x:'تويتر (X)',fb:'فيسبوك',tg:'تيليجرام',tw:'تويتش',kk:'كيك',th:'ثريدز',kw:'كواي',lk:'لايكي',sp:'سبوتيفاي',wa:'واتساب',jc:'جاكو'};
  var I={
    acc:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="10" r="3"/><path d="M6.8 18.2c1-2.2 2.9-3.4 5.2-3.4s4.2 1.2 5.2 3.4"/>',
    fol:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.7-3 2.8-4.7 5.5-4.7s4.8 1.7 5.5 4.7"/><path d="M15.5 5.6a3 3 0 0 1 0 5.8M17.5 14.6c1.6.6 2.6 2.1 3 4.4"/>',
    lik:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    view:'<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    live:'<circle cx="12" cy="12" r="2.2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
    cmt:'<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1-4.4A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 11h6M9 14h3.5"/>',
    shr:'<path d="M7 11V7.5A4.5 4.5 0 0 1 11.5 3h0M15 7l-3.5-4L8 7"/><path d="M5 13v5.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V13"/>',
    pkg:'<path d="M3.5 8.5 12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 8.5v7L12 20l8.5-4.5v-7M12 13v7"/>',
    oth:'<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',
    scr:'<path d="M13 3 5 13.5h6L10 21l9-11h-6.5z"/>',
    unb:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 6.8-1.2"/><circle cx="12" cy="15.5" r="1.4"/>',
    srv:'<path d="M12 3.2 5 6v5.6c0 4.3 3 7.6 7 9.2 4-1.6 7-4.9 7-9.2V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    star:'<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    chev:'<path d="m14.5 6-6 6 6 6"/>'
  };
  var G=[
    {k:'acc',t:'حسابات للبيع',s:'حسابات جاهزة بكامل بياناتها',re:null},
    {k:'fol',t:'متابعين',s:'زيادة متابعين ومشتركين',re:/متابع|مشترك|أعضاء|اعضاء/},
    {k:'lik',t:'لايكات',s:'لايكات وإعجابات',re:/لايك|اعجاب|إعجاب/},
    {k:'view',t:'مشاهدات',s:'مشاهدات وتشغيلات',re:/مشاهد|تشغيل|ساعات|ستوري|زوار/},
    {k:'live',t:'بث مباشر',s:'مشاهدات ولايكات اللايف',re:/لايف|بث|تكبيس|جولة|live/i},
    {k:'cmt',t:'تعليقات',s:'تعليقات من اختيارك',re:/تعليق|كومنت|منشن/},
    {k:'shr',t:'مشاركات وحفظ',s:'شير وحفظ ورتويت',re:/شير|مشارك|حفظ|رتويت|تصويت/},
    {k:'scr',t:'سكور ونقاط',s:'زيادة السكور والنقاط',re:null},
    {k:'unb',t:'فك الحظر وبلس',s:'حلول الحظر واشتراكات بلس',re:null},
    {k:'srv',t:'توثيق وخدمات الحساب',s:'توثيق ونقل وتعديل الحساب',re:null},
    {k:'pkg',t:'بكجات وعروض',s:'بكجات واشتراكات بسعر أوفر',re:/بكج|باقة|عروض|اشتراك|حملة/},
    {k:'oth',t:'خدمات إضافية',s:'رتويت وشير وحفظ وخدمات ثانية',re:null}
  ];
  function groupOf(n){ n=String(n||'');
    if(/لايف(?!ون)|بث |بث$|تكبيس|جولة|live/i.test(n)) return 'live';
    if(/فك حظر|فك الحظر|المحظورين|بلس/.test(n)) return 'unb';
    if(/توثيق|نقل يوزر|تحويل|حذف|استرجاع|استعادة/.test(n)) return 'srv';
    if(/سكور|نقاط/.test(n)&&!/^(يوزر|حساب)/.test(n)) return 'scr';
    if((/^(حساب|حسابين|يوزر|يوزرات|قناة)/.test(n)||/للبيع|انشاء قديم|إنشاء قديم/.test(n))&&!/^(زيادة|شراء|توثيق|حذف|تحويل|نقل)/.test(n)) return 'acc';
    if(/بكج|باقة|عروض|اشتراك|حملة/.test(n)) return 'pkg';
    if(/تعليق|كومنت|منشن/.test(n)) return 'cmt';
    if(/متابع|مشترك|أعضاء|اعضاء/.test(n)) return 'fol';
    if(/لايك|اعجاب|إعجاب/.test(n)) return 'lik';
    if(/مشاهد|تشغيل|ساعات|ستوري|زوار/.test(n)) return 'view';
    return 'oth';
  }
  function svg(p,c){ return '<svg viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function S(){ return W.salla; }
  function cur(){ var c='SAR'; try{ c=S().config.get('user.currency_code')||S().config.get('currency.code')||'SAR'; }catch(e){} return c; }
  function money(v){ var a=Math.round(100*(+v||0))/100, e=cur(), n=''; try{ var r=S().config.get('currencies.'+e); n=r&&String(r.symbol||'').trim(); }catch(x){} if(e==='SAR') n='ر.س'; n=n||e; var s=a.toLocaleString('en-US',{maximumFractionDigits:2}); return e==='SAR'?s+' '+n:'<span dir="ltr">'+s+'</span> '+n; }
  function rz(u,w){ try{ u=String(u||''); var m=u.match(/^(https:[/][/]cdn[.]salla[.](sa|network))([/].+[.](png|jpe?g|webp))([?].*)?$/i); if(!m) return u; return m[1]+'/cdn-cgi/image/fit=scale-down,width='+w+',format=auto,quality=85'+m[3]; }catch(x){ return u; } }
  function pmap(t){ var pr=t.price; if(pr&&typeof pr==='object') pr=pr.amount; var sp=t.sale_price; if(sp&&typeof sp==='object') sp=sp.amount;
    return {id:String(t.id),name:t.name||'',price:+pr||0,sale:+sp||0,onSale:!!t.is_on_sale,img:(t.image&&t.image.url)||t.thumbnail||'',rating:(t.rating&&(t.rating.stars||t.rating.rate))||0,count:(t.rating&&t.rating.count)||0,promo:t.promotion_title||'',out:!(!t.is_out_of_stock&&t.is_available!==false&&t.status!=='out')}; }
  function fetchCats(ids){
    return S().product.fetch({source:'categories',source_value:ids}).then(function(r){
      var a=(r&&r.data||[]).slice(), nx=r&&r.cursor&&r.cursor.next, n=0;
      function more(){ if(!nx||n++>=8) return a; return S().api.request(nx,null,'get').then(function(q){ var d=q&&q.data||[]; a=a.concat(d); nx=d.length&&q.cursor&&q.cursor.next; return more(); },function(){ return a; }); }
      return more();
    });
  }
  var MEM={};
  function ready(){ return new Promise(function(res,rej){ var n=0; (function chk(){ if(W.salla&&W.salla.product&&W.salla.api) return res(); if(++n>60) return rej(0); setTimeout(chk,300); })(); }); }
  function load(id){ return ready().then(function(){ return load0(id); }); }
  function load0(id){
    var key='ffcx2:'+id+':'+cur();
    if(MEM[key]) return Promise.resolve(MEM[key]);
    try{ var c=JSON.parse(sessionStorage.getItem(key)||'null'); if(c&&Date.now()-c.t<6e5){ MEM[key]=c.v; return Promise.resolve(c.v); } }catch(e){}
    var pl=PL[id]||{x:[]}, main=fetchCats([id]), extra=(pl.x||[]).concat(pl.re?ACC_CATS:[]);
    var ex=extra.length?fetchCats(extra).catch(function(){return [];}):Promise.resolve([]);
    return Promise.all([main,ex]).then(function(rs){
      var seen={}, out=[];
      rs[0].forEach(function(t){ if(t&&!seen[t.id]){ seen[t.id]=1; out.push(pmap(t)); } });
      rs[1].forEach(function(t){ if(t&&!seen[t.id]&&(!pl.re||pl.re.test(t.name||''))){ seen[t.id]=1; out.push(pmap(t)); } });
      MEM[key]=out; try{ sessionStorage.setItem(key,JSON.stringify({t:Date.now(),v:out})); }catch(e){}
      return out;
    });
  }
  function groups(list){
    var by={}; list.forEach(function(p){ var g=groupOf(p.name); (by[g]=by[g]||[]).push(p); });
    return G.filter(function(g){ return by[g.k]&&by[g.k].length; }).map(function(g){
      var ps=by[g.k].slice().sort(function(a,b){ return (a.out-b.out)||((b.count||0)-(a.count||0)); });
      var live=ps.filter(function(p){return !p.out;}), min=null;
      live.forEach(function(p){ var v=p.onSale&&p.sale?p.sale:p.price; if(v>0&&(min===null||v<min)) min=v; });
      return {g:g,ps:ps,live:live.length,min:min};
    }).sort(function(a,b){ return (!a.live)-(!b.live); });
  }
  function css(){
    if(D.getElementById('ffcx-cssA')) return;
    var st=D.createElement('style'); st.id='ffcx-cssA';
    st.textContent=[
      '.ffcx>*:not(.fa-top):not(.fa-ph):not(.ffcx-w){display:none!important}',
      '.ffcx-w{--cx-bg:#fff;--cx-bd:rgba(16,24,40,.07);--cx-tx:#171717;--cx-mu:#6B7280;--cx-gd:#C98500;--cx-ch:#F2F3F5;padding:0 0 calc(96px + env(safe-area-inset-bottom,0px));direction:rtl}',
      'html.ffdk .ffcx-w,html.dark .ffcx-w{--cx-bg:#151D33;--cx-bd:rgba(255,255,255,.07);--cx-tx:#F2F3F5;--cx-mu:#9AA3B5;--cx-gd:#FFC43D;--cx-ch:#1B2540}',
      '.ffcx-h{display:flex;align-items:baseline;justify-content:space-between;margin:4px 18px 12px;color:var(--cx-tx)}.ffcx-h b{font-size:18px;font-weight:800;letter-spacing:-.2px}.ffcx-h small{font-size:12.5px;color:var(--cx-mu);font-weight:600}',
      '.ffcx-feat{display:flex;align-items:center;gap:14px;margin:0 16px 12px;padding:16px;border-radius:24px;text-decoration:none;color:#fff;position:relative;overflow:hidden;background:linear-gradient(135deg,var(--pc,#222) 0%,#0b0b0c 120%);box-shadow:0 14px 30px -18px var(--pc,#000);isolation:isolate}',
      '.ffcx-feat:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 100% 0%,rgba(255,255,255,.22),transparent 55%);z-index:-1}',
      '.ffcx-feat .tx{flex:1;min-width:0}.ffcx-feat .tx b{display:block;font-size:17px;font-weight:800}.ffcx-feat .tx small{display:block;font-size:12.5px;opacity:.85;margin-top:3px;line-height:1.5}',
      '.ffcx-feat .pill{display:inline-flex;align-items:center;gap:6px;margin-top:9px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:700;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.ffcx-feat .pill i{width:7px;height:7px;border-radius:50%;background:#3EE0A0;box-shadow:0 0 8px #3EE0A0}',
      '.ffcx-stk{display:flex;flex:none;direction:ltr}.ffcx-stk img{width:54px;height:54px;border-radius:15px;object-fit:cover;border:2px solid rgba(255,255,255,.85);margin-left:-18px;box-shadow:0 6px 14px rgba(0,0,0,.35);background:#222}.ffcx-stk img:first-child{margin-left:0}',
      '.ffcx-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 16px 22px}',
      '.ffcx-tile{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:22px;background:var(--cx-bg);box-shadow:0 0 0 1px var(--cx-bd),0 8px 22px -16px rgba(16,24,40,.35);text-decoration:none;color:var(--cx-tx);transition:transform .14s ease;min-height:128px;position:relative}',
      '.ffcx-tile:active,.ffcx-feat:active,.ffcx-card:active{transform:scale(.97)}',
      '.ffcx-ic{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--pc,#FFAB01) 16%,transparent);color:var(--pi,var(--pc,#FFAB01))}.ffcx-ic svg{width:23px;height:23px}',
      '.ffcx-tile b{font-size:15px;font-weight:800;line-height:1.3}.ffcx-tile small{font-size:12px;color:var(--cx-mu);font-weight:600;line-height:1.45}',
      '.ffcx-tile .ft{margin-top:auto;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:var(--cx-gd)}.ffcx-tile .ft svg{width:16px;height:16px;color:var(--cx-mu)}',
      '.ffcx-tile .n{position:absolute;top:14px;left:14px;font-size:11px;font-weight:800;color:var(--cx-mu);background:var(--cx-ch);border-radius:999px;padding:3px 8px}',
      '.ffcx-row{display:flex;gap:10px;overflow-x:auto;padding:0 16px 4px;margin-bottom:22px;scroll-snap-type:x proximity;scrollbar-width:none}.ffcx-row::-webkit-scrollbar{display:none}.ffcx-row .ffcx-card{flex:0 0 46%;scroll-snap-align:start}',
      '.ffcx-chips{position:sticky;top:var(--ffcx-top,0px);z-index:5;display:flex;gap:8px;overflow-x:auto;padding:10px 16px;margin-bottom:6px;scrollbar-width:none;background:rgba(247,248,250,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}html.ffdk .ffcx-chips,html.dark .ffcx-chips{background:rgba(13,20,38,.86)}.ffcx-chips::-webkit-scrollbar{display:none}',
      '.ffcx-chips a{flex:none;display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;background:var(--cx-bg);box-shadow:0 0 0 1px var(--cx-bd);color:var(--cx-tx);font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap}.ffcx-chips a svg{width:16px;height:16px}.ffcx-chips a i{font-style:normal;font-size:11px;color:var(--cx-mu);font-weight:800}',
      '.ffcx-chips a.on{background:var(--pc,#FFAB01);color:var(--pf,#fff);box-shadow:0 8px 18px -10px var(--pc,#FFAB01)}.ffcx-chips a.on i{color:inherit;opacity:.75}',
      '.ffcx-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 16px 22px}',
      '.ffcx-card{display:flex;flex-direction:column;border-radius:22px;background:var(--cx-bg);box-shadow:0 0 0 1px var(--cx-bd),0 10px 24px -18px rgba(16,24,40,.45);overflow:hidden;text-decoration:none;color:var(--cx-tx);transition:transform .14s ease;position:relative}',
      '.ffcx-card .im{aspect-ratio:1;background:var(--cx-ch);position:relative}.ffcx-card .im img{width:100%;height:100%;object-fit:cover;display:block}',
      '.ffcx-card .bd{position:absolute;bottom:8px;right:8px;background:rgba(10,10,12,.72);color:#fff;font-size:10.5px;font-weight:800;border-radius:999px;padding:3px 8px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
      '.ffcx-card .tx{padding:10px 11px 12px;display:flex;flex-direction:column;gap:6px;flex:1}.ffcx-card b{font-size:13px;font-weight:700;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:37px}',
      '.ffcx-card .rt{display:flex;align-items:center;gap:3px;font-size:11.5px;color:var(--cx-mu);font-weight:700}.ffcx-card .rt svg{width:13px;height:13px;fill:#FFAB01;stroke:#FFAB01}',
      '.ffcx-card .pr{margin-top:auto;font-size:14px;font-weight:800;color:var(--cx-gd)}.ffcx-card .pr small{font-size:10.5px;color:var(--cx-mu);font-weight:700;margin-left:4px}',
      '.ffcx-card.out{opacity:.5}.ffcx-card.out .pr{color:var(--cx-mu);font-size:12px}',
      '.ffcx-sk{border-radius:22px;background:var(--cx-bg);box-shadow:0 0 0 1px var(--cx-bd);min-height:128px;position:relative;overflow:hidden}.ffcx-sk:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.06),transparent);animation:ffcxSh 1.2s infinite}@keyframes ffcxSh{from{transform:translateX(100%)}to{transform:translateX(-100%)}}',
      '.ffcx-em{text-align:center;color:var(--cx-mu);font-size:14px;font-weight:600;padding:30px 16px}',
      '.ffcx-web{margin:0 -10px 18px}.ffcx-web .ffcx-wt{display:flex;align-items:center;gap:12px;margin:6px 16px 16px;color:var(--cx-tx)}.ffcx-web .ffcx-wt .ffcx-ic{width:48px;height:48px;border-radius:16px}.ffcx-web .ffcx-wt b{display:block;font-size:20px;font-weight:800}.ffcx-web .ffcx-wt small{font-size:12.5px;color:var(--cx-mu);font-weight:600}html.ffcx-on #ff-qa{display:none!important}html.ffcx-on #ff-qa~.flex.items-start,html.ffcx-sub .ff-cat-intro{display:none!important}.ffcx-sec{scroll-margin-top:120px}'+'.ffcx-cards:not(.gr){grid-template-columns:1fr;gap:10px}.ffcx-cards:not(.gr) .ffcx-card{flex-direction:row;align-items:center;gap:12px;padding:10px;border-radius:20px}.ffcx-cards:not(.gr) .ffcx-card .im{width:84px;height:84px;aspect-ratio:auto;flex:none;border-radius:15px;overflow:hidden}.ffcx-cards:not(.gr) .ffcx-card .tx{padding:0 0 0 4px;gap:5px}.ffcx-cards:not(.gr) .ffcx-card b{min-height:0;font-size:13.5px}.ffcx-cards:not(.gr) .ffcx-card .bd{bottom:5px;right:5px;font-size:9.5px;padding:2px 6px}.ffcx-sec{margin-bottom:8px}'+'@media (min-width:700px){.ffcx-grid{grid-template-columns:repeat(3,1fr)}.ffcx-cards.gr{grid-template-columns:repeat(4,1fr)}.ffcx-cards:not(.gr){grid-template-columns:1fr 1fr}.ffcx-row .ffcx-card{flex-basis:23%}}'
    ].join('');
    (D.head||D.documentElement).appendChild(st);
  }
  function card(p){
    var pv=p.onSale&&p.sale?p.sale:p.price; var pr=p.out?'نفذت الكمية':(pv>0?'<small>يبدأ من</small>'+money(pv):'<small>اختر الباقة المناسبة</small>');
    return '<a class="ffcx-card'+(p.out?' out':'')+'" href="/-/p'+p.id+'"><div class="im">'+(p.img?'<img loading="lazy" decoding="async" src="'+esc(rz(p.img,420))+'" alt="">':'')+(p.promo&&!p.out?'<span class="bd">'+esc(p.promo)+'</span>':'')+'</div><div class="tx"><b>'+esc(p.name)+'</b>'+(p.rating?'<span class="rt">'+svg(I.star)+(+p.rating).toFixed(1)+(p.count?' ('+p.count+')':'')+'</span>':'')+'<span class="pr">'+pr+'</span></div></a>';
  }
  function base(){ return location.pathname; }
  function cnt(n,w1,w2,wp,ws){ return n==1?w1+' واحد'+(w1==='خدمة'?'ة':''):n==2?w2:(n<=10?n+' '+wp:n+' '+ws); }
  function plName(){ var m=location.pathname.match(/[/]c([0-9]+)/), pl=m&&PL[+m[1]]; return pl?PN[pl.k]||'':''; }
  function scroller(w){ return w.closest('.fa-scr')||null; }
  function goTo(w,el){ var sc=scroller(w), ch=w.querySelector('.ffcx-chips'), hi=sc?null:D.querySelector('.header-inner');
    var top=Math.max(parseFloat(getComputedStyle(w).getPropertyValue('--ffcx-top'))||0, hi?hi.offsetHeight:0), off=top+(ch?ch.offsetHeight:0)+8;
    var by=function(dy,sm){ if(sc) sc.scrollBy({top:dy,behavior:sm?'smooth':'auto'}); else W.scrollBy({top:dy,behavior:sm?'smooth':'auto'}); };
    by(el.getBoundingClientRect().top-(sc?sc.getBoundingClientRect().top:0)-off,1);
    setTimeout(function(){ if(!ch) return; var d=el.getBoundingClientRect().top-ch.getBoundingClientRect().bottom-8; if(Math.abs(d)>6) by(d,0); },750); }
  function renderHome(w,gs,pc){
    var h='', acc=null, rest=[];
    gs.forEach(function(x){ if(x.g.k==='acc') acc=x; else rest.push(x); });
    if(acc&&acc.live){
      var ims=acc.ps.filter(function(p){return p.img&&!p.out;}).slice(0,3).map(function(p){ return '<img src="'+esc(rz(p.img,160))+'" alt="" loading="lazy">'; }).join('');
      h+='<a class="ffcx-feat" href="'+base()+'?t=acc"><div class="tx"><b>'+acc.g.t+'</b><small>'+acc.g.s+'</small><span class="pill"><i></i>'+'متاح الحين '+cnt(acc.live,'حساب','حسابين','حسابات','حساب')+'</span></div>'+(ims?'<div class="ffcx-stk">'+ims+'</div>':'')+'</a>';
    }
    var anyLive=rest.some(function(x){return x.live;}); if(anyLive||(acc&&acc.live)) rest=rest.filter(function(x){return x.live;});
    if(rest.length>2){
      h+='<div class="ffcx-chips">'+rest.map(function(x,i){ return '<a href="#ffcx-'+x.g.k+'" data-s="'+x.g.k+'"'+(i?'':' class="on"')+'>'+svg(I[x.g.k])+x.g.t+'</a>'; }).join('')+'</div>';
    }
    rest.forEach(function(x){
      h+='<section class="ffcx-sec" id="ffcx-'+x.g.k+'"><div class="ffcx-h"><b>'+x.g.t+'</b><small>'+(x.live?cnt(x.live,'خدمة','خدمتين','خدمات','خدمة'):'غير متوفر حالياً')+'</small></div><div class="ffcx-cards">'+x.ps.map(card).join('')+'</div></section>';
    });
    w.innerHTML=h||'<div class="ffcx-em">ما فيه خدمات بهالقسم حالياً</div>';
    var ch=w.querySelector('.ffcx-chips'); if(!ch) return;
    var lock=0;
    ch.addEventListener('click',function(e){ var a=e.target.closest('a[data-s]'); if(!a) return; e.preventDefault(); e.stopPropagation(); var el=w.querySelector('#ffcx-'+a.getAttribute('data-s')); if(!el) return; [].forEach.call(ch.children,function(c){ c.classList.toggle('on',c===a); }); lock=Date.now(); goTo(w,el); },true);
    var secs=[].slice.call(w.querySelectorAll('.ffcx-sec')), sc=scroller(w)||W;
    var spy=function(){ if(Date.now()-lock<900) return; var lim=ch.getBoundingClientRect().bottom+30, cur=secs[0]; secs.forEach(function(s){ if(s.getBoundingClientRect().top<=lim) cur=s; }); var k=cur.id.slice(5); [].forEach.call(ch.children,function(c){ var on=c.getAttribute('data-s')===k; if(on!==c.classList.contains('on')){ c.classList.toggle('on',on); if(on&&c.scrollIntoView) try{ ch.scrollTo({left:c.offsetLeft-ch.clientWidth/2+c.offsetWidth/2,behavior:'smooth'}); }catch(x){} } }); };
    sc.addEventListener('scroll',function(){ clearTimeout(spy.t); spy.t=setTimeout(spy,60); },{passive:true});
  }
  function renderSub(w,gs,key){
    var cur=null; gs.forEach(function(x){ if(x.g.k===key) cur=x; }); if(!cur){ renderHome(w,gs); return; }
    var h='<div class="ffcx-chips"><a href="'+base()+'">'+svg(I.chev.replace('m14.5 6-6 6 6 6','m9.5 6 6 6-6 6'))+'كل خدمات '+plName()+'</a></div>';
    h+='<div class="ffcx-h"><b>'+cur.g.t+'</b><small>'+(cur.live?'متاح '+cnt(cur.live,cur.g.k==='acc'?'حساب':'خدمة',cur.g.k==='acc'?'حسابين':'خدمتين',cur.g.k==='acc'?'حسابات':'خدمات',cur.g.k==='acc'?'حساب':'خدمة'):'غير متوفر حالياً')+'</small></div><div class="ffcx-cards'+(cur.g.k==='acc'?' gr':'')+'">'+cur.ps.map(card).join('')+'</div>';
    w.innerHTML=h;
  }
  function activeScr(){ var l=D.querySelectorAll('#faStack .fa-scr, .fa-scr'); for(var i=l.length-1;i>=0;i--){ var r=l[i].getBoundingClientRect(); if(r.width>0&&r.height>0) return l[i]; } return null; }
  function runWeb(){
    try{
      if(W.FF_WEB===1) return;
      var m=location.pathname.match(/[/]c([0-9]+)[/]?$/); if(!m) return;
      var id=+m[1], pl=PL[id]; if(!pl) return;
      if(D.querySelector('.ffnew')) return;
      var qa=D.getElementById('ff-qa'), cont=qa?qa.parentElement:D.querySelector('.app-inner .container');
      if(!cont||!S()||!S().product) return;
      var t=(location.search.match(/[?&]t=([a-z]+)/)||[])[1]||'';
      css();
      var w=D.createElement('div'); w.className='ffcx-w ffcx-web ffnew';
      var col=PC[pl.k]||'#FFAB01'; w.style.setProperty('--pc',col); if(pl.k==='sc'||pl.k==='kk') w.style.setProperty('--pf','#111');
      if(qa) cont.insertBefore(w,qa); else cont.insertBefore(w,cont.firstChild);
      var upd=function(){ try{ var b=0; [].forEach.call(D.querySelectorAll('header.store-header,.header-inner'),function(hi){ var cs=getComputedStyle(hi); if(cs.position==='fixed'||cs.position==='sticky'){ var r=hi.getBoundingClientRect(); if(r.top<=5&&r.bottom>b&&r.height<220) b=r.bottom; } }); w.style.setProperty('--ffcx-top',Math.round(b)+'px'); }catch(x){} }, rq=0;
      upd(); W.addEventListener('scroll',function(){ if(rq) return; rq=requestAnimationFrame(function(){ rq=0; upd(); }); },{passive:true});
      D.documentElement.classList.add('ffcx-on'); if(t) D.documentElement.classList.add('ffcx-sub');
      var inner=D.createElement('div'); w.appendChild(inner);
      inner.innerHTML=t?'<div class="ffcx-cards">'+'<div class="ffcx-sk" style="min-height:230px"></div>'.repeat(4)+'</div>':'<div class="ffcx-grid">'+'<div class="ffcx-sk"></div>'.repeat(6)+'</div>';
      load(id).then(function(list){
        var gs=groups(list); if(!gs.length) throw 0;
        if(t) renderSub(inner,gs,t); else renderHome(inner,gs,col);
      }).catch(function(){ w.remove(); D.documentElement.classList.remove('ffcx-on','ffcx-sub'); });
    }catch(e){}
  }
  function run(){
    try{
      var m=location.pathname.match(/[/]c([0-9]+)[/]?$/); if(!m) return;
      var id=+m[1]; if(!PL[id]) return; var sc=activeScr(); if(!sc||!sc.querySelector('.fa-top')){ runWeb(); return; }
      var t=(location.search.match(/[?&]t=([a-z]+)/)||[])[1]||'', sig=id+'|'+t;
      if(sc.getAttribute('data-ffcx')===sig) return;
      sc.setAttribute('data-ffcx',sig); css();
      var ph=sc.querySelector('.fa-ph'), top=sc.querySelector('.fa-top'), w=sc.querySelector('.ffcx-w');
      if(!w){ w=D.createElement('div'); w.className='ffcx-w'; (ph||top).insertAdjacentElement('afterend',w); }
      var pk=PL[id]&&PL[id].k, col=PC[pk]||'#FFAB01';
      w.style.setProperty('--pc',col); if(pk==='sc'||pk==='kk') w.style.setProperty('--pf','#111');
      sc.classList.add('ffcx');
      try{ var tb=sc.querySelector('.fa-top'); if(tb&&/sticky|fixed/.test(getComputedStyle(tb).position)) w.style.setProperty('--ffcx-top',tb.offsetHeight+'px'); }catch(x){}
      if(t&&ph) ph.style.display='none'; else if(ph) ph.style.display='';
      w.innerHTML=t?'<div class="ffcx-cards">'+'<div class="ffcx-sk" style="min-height:230px"></div>'.repeat(4)+'</div>':'<div class="ffcx-grid">'+'<div class="ffcx-sk"></div>'.repeat(6)+'</div>';
      load(id).then(function(list){
        if(sc.getAttribute('data-ffcx')!==sig) return;
        var gs=groups(list);
        if(!gs.length){ w.innerHTML='<div class="ffcx-em">ما فيه خدمات بهالقسم حالياً</div>'; return; }
        if(t) renderSub(w,gs,t); else renderHome(w,gs,col);
      }).catch(function(){ sc.classList.remove('ffcx'); sc.removeAttribute('data-ffcx'); if(ph) ph.style.display=''; w.remove(); });
    }catch(e){}
  }
  var mo=null;
  function boot(){
    run();
    var st=D.getElementById('faStack')||D.getElementById('ffApp');
    if(st&&!mo){ mo=new MutationObserver(function(){ clearTimeout(boot.t); boot.t=setTimeout(run,30); }); mo.observe(st,{childList:true,subtree:false}); }
  }
  ['pushState','replaceState'].forEach(function(f){ var o=history[f]; history[f]=function(){ var r=o.apply(this,arguments); setTimeout(run,60); setTimeout(run,400); return r; }; });
  W.addEventListener('popstate',function(){ setTimeout(run,60); setTimeout(run,400); });
  var n=0, iv=setInterval(function(){ boot(); if(++n>80||mo) clearInterval(iv); },250);
}catch(e){} })();
