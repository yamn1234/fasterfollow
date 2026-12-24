/* ff guest-checkout: on the Salla guest checkout page, pre-select Apple Pay for Apple-capable devices only, so its button is ready for a single tap. Non-Apple devices keep the store default (mada). Re-asserts the choice for the first 5s of page load only (the radio becomes clickable ~1.4s in and the checkout re-renders), then stops so a later manual change is never fought. */
(function(w,d){try{
  if(!/^\/(checkout-next|checkout)(\/|$)/.test(location.pathname))return;
  var canAP=false;try{canAP=!!(w.ApplePaySession&&w.ApplePaySession.canMakePayments&&w.ApplePaySession.canMakePayments());}catch(e){canAP=false;}
  if(!canAP)return;
  var until=Date.now()+5000;
  function tick(){try{
    var r=null,rs=d.querySelectorAll('input[type=radio]');
    for(var i=0;i<rs.length;i++){if(rs[i].value==='apple_pay'){r=rs[i];break;}}
    if(r&&!r.checked)r.click();
  }catch(e){}}
  var iv=setInterval(function(){tick();if(Date.now()>until)clearInterval(iv);},350);
  if(d.readyState!=='loading')tick();else d.addEventListener('DOMContentLoaded',tick);
}catch(e){}})(window,document);
