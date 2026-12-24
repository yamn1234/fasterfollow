/* ff guest-checkout — two modules.
   (1) LIVE for everyone: on the Salla guest checkout page, pre-select Apple Pay for Apple-capable devices only, so its button is ready for a single tap. Non-Apple devices keep the store default (mada). Re-checks capability each tick (ready ~2.5s after load), selects once, then stops so a later manual change is never fought. 8s cap.
   (2) TEST ONLY (?ap1=1): on a product page, make "اطلب الآن" route the guest straight to the phone-free Salla checkout page (checkout-next, where Apple Pay is pre-selected by module 1) instead of Salla's phone-first fast-checkout sheet. */
(function(w,d){try{
  /* ---- module 1: pre-select Apple Pay on checkout (LIVE) ---- */
  if(/^\/(checkout-next|checkout)(\/|$)/.test(location.pathname)){
    var until=Date.now()+8000;
    function canAP1(){try{return !!(w.ApplePaySession&&w.ApplePaySession.canMakePayments&&w.ApplePaySession.canMakePayments());}catch(e){return false;}}
    function tick1(){try{
      if(!canAP1())return false;
      var r=null,rs=d.querySelectorAll('input[type=radio]');
      for(var i=0;i<rs.length;i++){if(rs[i].value==='apple_pay'){r=rs[i];break;}}
      if(!r)return false;
      if(r.checked)return true;
      r.click();return false;
    }catch(e){return false;}}
    var iv1=setInterval(function(){if(tick1()||Date.now()>until)clearInterval(iv1);},350);
    if(d.readyState!=='loading')tick1();else d.addEventListener('DOMContentLoaded',tick1);
    return;
  }
  /* ---- module 2: route "اطلب الآن" to phone-free checkout (TEST ONLY) ---- */
  if(!/[?&]ap1=1/.test(w.location.search))return;
  if(!/[/]p[0-9]/.test(location.pathname))return;
  var navigating=false;
  d.addEventListener('click',function(ev){
    if(!ev.isTrusted)return;
    var b=ev.target&&ev.target.closest?ev.target.closest('[data-now]'):null;
    if(!b)return;
    var tries=0;
    var iv2=setInterval(function(){
      tries++;
      try{var fs=d.getElementById('faSheet');if(fs)fs.style.setProperty('display','none','important');}catch(e){}
      try{w.salla.api.cart.status().then(function(r){
        var u=r&&r.data&&r.data.next_step&&r.data.next_step.url;
        if(u&&!navigating){navigating=true;clearInterval(iv2);if(!/has_apple_pay/.test(u))u+=(u.indexOf('?')>-1?'&':'?')+'has_apple_pay=true';w.location.href=u;}
      }).catch(function(){});}catch(e){}
      if(tries>24)clearInterval(iv2);
    },300);
  },true);
}catch(e){}})(window,document);
