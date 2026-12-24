/* ff guest-checkout: on the Salla guest checkout page, pre-select Apple Pay for Apple-capable devices only, so its button is ready for a single tap. Non-Apple devices keep the store default (mada). Apple Pay support and the radio only become ready ~2.5s after load, so the capability is re-checked on every tick; it selects once the radio is confirmed checked, then stops so a later manual change is never fought. 8s safety cap. */
(function(w,d){try{
  if(!/^\/(checkout-next|checkout)(\/|$)/.test(location.pathname))return;
  var until=Date.now()+8000;
  function canAP(){try{return !!(w.ApplePaySession&&w.ApplePaySession.canMakePayments&&w.ApplePaySession.canMakePayments());}catch(e){return false;}}
  function tick(){
    try{
      if(!canAP())return false;
      var r=null,rs=d.querySelectorAll('input[type=radio]');
      for(var i=0;i<rs.length;i++){if(rs[i].value==='apple_pay'){r=rs[i];break;}}
      if(!r)return false;
      if(r.checked)return true;   /* confirmed selected -> done */
      r.click();
      return false;              /* clicked; verify on next tick */
    }catch(e){return false;}
  }
  var iv=setInterval(function(){if(tick()||Date.now()>until)clearInterval(iv);},350);
  tick();
}catch(e){}})(window,document);
