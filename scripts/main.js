(() => {
  "use strict";
  console.info("%cNEW HORIZON // LEGACY OF GERYON","color:#a78bfa;font-weight:bold");
  console.info("Recovery interface initialized. Welcome back, operator.");
  const selector=document.getElementById("language-select");
  if(selector){
    selector.value=window.I18n.language;
    selector.addEventListener("change",event=>window.I18n.setLanguage(event.target.value));
  }
})();