(function(){
'use strict';
var NOEGLE='quad-sammenligning:';
var KLASSER=['humanoid','quadruped','ai_model','stationary_arm','robot_hand','mobile_robot','data_capture'];
var telefon=window.matchMedia?window.matchMedia('(max-width: 699.98px)'):{matches:false};
function laes(klasse){
try{
var a=JSON.parse(localStorage.getItem(NOEGLE+klasse)||'[]');
return Object.prototype.toString.call(a)==='[object Array]'
?a.filter(function(s){return typeof s==='string'&&s;}).slice(0,maks())
:[];
}catch(e){
return[];
}
}
function skriv(klasse,liste){
try{
localStorage.setItem(NOEGLE+klasse,JSON.stringify(liste));
localStorage.setItem(NOEGLE+'sidst',JSON.stringify(klasse));
}catch(e){}
}
function maks(){return telefon.matches?2:3;}
function taeller(){
var el=document.querySelector('.cmptal');
if(!el)return;
var lister={},total=0,sidst=null;
KLASSER.forEach(function(k){lister[k]=laes(k);total+=lister[k].length;});
try{sidst=JSON.parse(localStorage.getItem(NOEGLE+'sidst'));}catch(e){}
var liste=lister[sidst]&&lister[sidst].length?lister[sidst]:(KLASSER.map(function(k){return lister[k];}).filter(function(l){return l.length;})[0]||[]);
el.href=el.getAttribute('data-href')+(liste.length?'#r='+liste.map(encodeURIComponent).join(','):'');
el.classList.toggle('cmptal--n',total>0);
var tal=el.querySelector('b');
if(total&&!tal){tal=document.createElement('b');el.appendChild(tal);}
if(tal){if(total)tal.textContent=String(total);else tal.remove();}
el.setAttribute('aria-label',total?el.getAttribute('data-aria').replace('{n}',total):el.querySelector('.cmptal__ord').textContent);
}
function fyld(b){
var c=document.querySelector('.cmptal');
if(b.hasAttribute('aria-label')||!c)return;
var navn=function(){return b.getAttribute('data-saml-navn')||'';};
b.setAttribute('aria-label',c.getAttribute('data-kort-label').replace('{robot}',navn));
b.setAttribute('data-saml-valgt-navn',c.getAttribute('data-kort-valgt-label').replace('{robot}',navn));
b.setAttribute('data-saml-valgt-ord',c.getAttribute('data-kort-valgt-ord'));
var ic=document.createElement('span');ic.className='ret-cmp__ic';ic.setAttribute('aria-hidden','true');
var ordEl=document.createElement('span');ordEl.className='ret-cmp__ord kort__saml-ord';ordEl.textContent=c.getAttribute('data-kort-ord');
b.appendChild(ic);b.appendChild(ordEl);
}
function omregning(){
var m=document.getElementById('hoved'),tekst=m&&m.getAttribute('data-omr-tekst');
if(!tekst)return;
[].forEach.call(document.querySelectorAll('[data-omr]'),function(e){
e.textContent=tekst.replace('{figur}',function(){return e.getAttribute('data-omr');});
e.removeAttribute('data-omr');
});
}
function tegnKnap(b,valgt,af,liste){
if(b.samlValgt===undefined){
fyld(b);
b.samlOrd=b.querySelector('.ret-cmp__ord');
b.samlHvileNavn=b.getAttribute('aria-label')||'';
b.samlHvileOrd=b.samlOrd?b.samlOrd.textContent:'';
b.removeAttribute('hidden');
}
var ord=b.samlOrd;
if(b.samlValgt!==valgt){
b.samlValgt=valgt;
b.setAttribute('aria-pressed',valgt?'true':'false');
b.classList.toggle('ret-cmp--valgt',valgt);
b.setAttribute('aria-label',valgt?b.getAttribute('data-saml-valgt-navn'):b.samlHvileNavn);
if(ord)ord.textContent=valgt?b.getAttribute('data-saml-valgt-ord'):b.samlHvileOrd;
}
if(b.samlAf!==af){
b.samlAf=af;
b.classList.toggle('ret-cmp--af',af);
if(af)b.setAttribute('aria-disabled','true');else b.removeAttribute('aria-disabled');
}
if(b.hasAttribute('data-saml-se')){
var se=b.nextElementSibling&&b.nextElementSibling.classList.contains('ret-cmp-se')?b.nextElementSibling:null;
if(valgt&&!se){se=document.createElement('a');se.className='ret-cmp-se';b.after(se);}
if(valgt){
se.textContent=b.getAttribute('data-saml-se').replace('{n}',liste.length);
se.href=b.getAttribute('data-saml-href')+'#r='+liste.map(encodeURIComponent).join(',');
}else if(se)se.remove();
}
}
function opdater(){
var lister={};
KLASSER.forEach(function(k){lister[k]=laes(k);});
[].forEach.call(document.querySelectorAll('button[data-saml]'),function(b){
var liste=lister[b.getAttribute('data-saml-klasse')]||[];
var valgt=liste.indexOf(b.getAttribute('data-saml'))>=0;
tegnKnap(b,valgt,!valgt&&liste.length>=maks(),liste);
});
taeller();
}
function sigGraense(b,vis){
var el=document.querySelector('[data-saml-graense][data-tekst]');
if(!el)return;
el.hidden=!vis;
if(!vis)return;
var n=String(maks()),knap=document.querySelector('button[data-saml-href]');
el.textContent=el.getAttribute('data-tekst').replace('{max}',n).replace(/\b3\b/,n);
if(el.hasAttribute('data-link')&&knap){
var a=document.createElement('a');
a.href=knap.getAttribute('data-saml-href')+'#r='+laes(b.getAttribute('data-saml-klasse')).map(encodeURIComponent).join(',');
a.textContent=el.getAttribute('data-link');
el.append(' ',a);
}
}
var katalog=!!document.querySelector('[data-saml-taeller]');
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button[data-saml]');
if(b&&!katalog)sigGraense(b,b.getAttribute('aria-disabled')==='true');
if(b&&!katalog&&b.getAttribute('aria-disabled')!=='true'){
var klasse=b.getAttribute('data-saml-klasse'),liste=laes(klasse),p=liste.indexOf(b.getAttribute('data-saml'));
if(p>=0)liste.splice(p,1);else liste.push(b.getAttribute('data-saml'));
skriv(klasse,liste);
opdater();
return;
}
setTimeout(taeller,60);
});
omregning();
window.quadSaml={opdater:opdater,maks:maks,skriv:skriv};
window.addEventListener('storage',opdater);
window.addEventListener('pageshow',opdater);
window.addEventListener('hashchange',function(){setTimeout(taeller,60);});
if(telefon.addEventListener)telefon.addEventListener('change',opdater);
opdater();
})();
