'use strict';
(function(){
  const supported = ['ka','en','ru'];
  function select(lang){
    if(!supported.includes(lang)) return;
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-lang]').forEach(el=>{el.hidden=el.dataset.lang!==lang;});
    document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===lang)));
    const titles={ka:'MOKRI SHOP — მზადების პროცესშია',en:'MOKRI SHOP — Under Construction',ru:'MOKRI SHOP — В разработке'};
    document.title=titles[lang];
    try{localStorage.setItem('mokri-lang',lang);}catch(e){}
  }
  let lang='ka';
  try{const saved=localStorage.getItem('mokri-lang');if(supported.includes(saved))lang=saved;}catch(e){}
  select(lang);
  document.querySelectorAll('[data-language]').forEach(el=>el.addEventListener('click',()=>select(el.dataset.language)));
})();
