/* ff warm-up — on a product page, establish the Salla cart/checkout session as
   soon as the Salla SDK is ready, so a direct (cold) entry behaves like warm
   in-store navigation. Without this, a cold entry can fire the guest-checkout
   POST before Salla has a valid session, and Salla answers "حقول غير صالحة".
   Read-only touch of the cart session; no item is added, nothing is cleared,
   currency is left as-is. LIVE for everyone. */
(function(w,d){try{
  var p=location.pathname;
  if(!/p\d{3,}/.test(p)) return;              // product pages only (…/pNNN…)
  var warmed=false, until=Date.now()+25000;
  function warm(){
    if(warmed) return true;
    try{
      if(!(w.salla && salla.api && salla.api.cart && typeof salla.api.cart.getCurrentCartId==='function')) return false;
      warmed=true;
      salla.api.cart.getCurrentCartId().then(function(id){
        try{ if(id && salla.api.cart.status) salla.api.cart.status(id,true,true).catch(function(){}); }catch(e){}
      }).catch(function(){});
      return true;
    }catch(e){ return false; }
  }
  if(!warm()){
    var iv=setInterval(function(){ if(warm()||Date.now()>until) clearInterval(iv); },500);
  }
}catch(e){}})(window,document);

/* ff guest-checkout — on the Salla guest checkout page:
   (1) auto-fill the guest contact form (first/last name + store phone) and click "المتابعة كضيف", so the shopper never fills it;
   (2) pre-select Apple Pay for Apple-capable devices so its button is ready for a single tap.
   Runs only for the first ~10s of the checkout page load; never fights a later manual change. LIVE for everyone. */
(function(w,d){try{
  if(!/^\/(checkout-next|checkout)(\/|$)/.test(location.pathname))return;
  var STORE_FIRST="عميل",STORE_LAST="المتجر",STORE_PHONE="506032614";
  function nativeSet(el,v){
    try{
      var proto=el.tagName==="TEXTAREA"?w.HTMLTextAreaElement.prototype:w.HTMLInputElement.prototype;
      var setter=Object.getOwnPropertyDescriptor(proto,"value").set;
      setter.call(el,v);
      el.dispatchEvent(new Event("input",{bubbles:true}));
      el.dispatchEvent(new Event("change",{bubbles:true}));
      el.dispatchEvent(new Event("blur",{bubbles:true}));
    }catch(e){}
  }
  function canAP(){try{return !!(w.ApplePaySession&&w.ApplePaySession.canMakePayments&&w.ApplePaySession.canMakePayments());}catch(e){return false;}}
  function pickAP(){
    try{
      var rs=d.querySelectorAll('input[type=radio]');
      for(var i=0;i<rs.length;i++){if(rs[i].value==='apple_pay'){if(!rs[i].checked)rs[i].click();return;}}
    }catch(e){}
  }
  var until=Date.now()+10000, clickedGuest=false;
  function fillGuest(){
    try{
      var ins=d.querySelectorAll('input'), fn=null, ln=null, tel=null;
      for(var i=0;i<ins.length;i++){
        var el=ins[i]; if(el.type==='hidden') continue;
        if(el.offsetParent===null && el.type!=='tel') continue;
        var ph=(el.placeholder||'')+' '+(el.name||'')+' '+(el.getAttribute('aria-label')||'');
        if(!fn && /الأول|الاول|first/i.test(ph)) fn=el;
        else if(!ln && /الأخير|الاخير|last/i.test(ph)) ln=el;
        else if(!tel && (el.type==='tel' || /جوال|phone|mobile/i.test(ph))) tel=el;
      }
      if(fn && !fn.value) nativeSet(fn,STORE_FIRST);
      if(ln && !ln.value) nativeSet(ln,STORE_LAST);
      if(tel && !tel.value) nativeSet(tel,STORE_PHONE);
      if(!clickedGuest && fn && fn.value && tel && tel.value){
        var btns=d.querySelectorAll('button');
        for(var j=0;j<btns.length;j++){
          if(/المتابعة كضيف|متابعة كضيف/.test(btns[j].innerText||'') && btns[j].offsetParent!==null){
            btns[j].click(); clickedGuest=true; break;
          }
        }
      }
    }catch(e){}
  }
  var iv=setInterval(function(){
    try{ fillGuest(); if(canAP()) pickAP(); }catch(e){}
    if(Date.now()>until) clearInterval(iv);
  },400);
  if(d.readyState!=='loading'){fillGuest();} else d.addEventListener('DOMContentLoaded',fillGuest);
}catch(e){}})(window,document);
