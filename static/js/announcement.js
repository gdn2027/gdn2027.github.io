'use strict';
(() => {
 const root=document.documentElement,main=document.getElementById('main'),nav=document.getElementById('navigation'),menu=document.getElementById('menu-toggle');
 const views=[...main.querySelectorAll('[data-view]')],routes=new Set(views.map(v=>v.dataset.view));
 const routeAliases=new Map([['overview','home'],['about','scope']]);
 function setLanguage(language){
  root.dataset.language=language;root.lang=language==='zh'?'zh-CN':'en';
  document.querySelectorAll('button[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
 }
 function render(){
  const lang=root.dataset.language;
  const requested=location.hash.slice(1).split('?')[0]||'home';
  const destination=routeAliases.get(requested)??requested;
  const route=lang==='en'&&routes.has(destination)?destination:'home';
  views.forEach(view=>view.hidden=view.dataset.view!==route);
  nav.querySelectorAll('[data-nav]').forEach(link=>{
   const selected=link.dataset.nav===route;link.classList.toggle('active',selected);
   if(selected)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  nav.querySelectorAll('details').forEach(detail=>{
   detail.open=false;
   detail.classList.toggle('active',Boolean(detail.querySelector('[aria-current="page"]')));
  });
  nav.classList.remove('open');menu.setAttribute('aria-expanded','false');
  const heading=views.find(v=>!v.hidden).querySelector('h1');
  document.title=(route==='home'?(lang==='zh'?'会议预通知（面向中国参会者）':'Preliminary Announcement'):heading.textContent.trim())+' · GDN 2027';
  window.scrollTo({top:0,behavior:'instant'});
 }
 document.querySelectorAll('button[data-language]').forEach(button=>button.addEventListener('click',()=>{
  const language=button.dataset.language,url=new URL(location.href);
  if(language==='zh')url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
  url.hash='';history.replaceState(null,'',url);setLanguage(language);render();
 }));
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
 document.addEventListener('click',event=>{
  const summary=event.target.closest('#navigation>details>summary');
  if(summary)nav.querySelectorAll('details[open]').forEach(detail=>{if(detail!==summary.parentElement)detail.open=false;});
  if(!event.target.closest('nav details'))nav.querySelectorAll('details[open]').forEach(detail=>detail.open=false);
  const link=event.target.closest('a[href="#main"]');
  if(link){event.preventDefault();main.setAttribute('tabindex','-1');main.focus();main.scrollIntoView();}
 });
 document.addEventListener('keydown',event=>{if(event.key==='Escape'){nav.querySelectorAll('details').forEach(detail=>detail.open=false);nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
 window.addEventListener('hashchange',render);
 setLanguage(new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en');render();
})();
