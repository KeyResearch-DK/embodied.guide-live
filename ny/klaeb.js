(function(){
var rod=document.documentElement;
if(!rod.hasAttribute('data-klaeb-js'))rod.setAttribute('data-klaeb-js','');
if(!('IntersectionObserver' in window))return;
var set=[],observere={};
function observer(top){
if(observere[top])return observere[top];
return(observere[top]=new IntersectionObserver(function(poster){
poster.forEach(function(p){
var kl=p.isIntersecting&&p.intersectionRatio<1&&p.boundingClientRect.top<=top+1;
if(kl)p.target.setAttribute('data-klaebet','');else p.target.removeAttribute('data-klaebet');
});
},{rootMargin:-(top+1)+'px 0px 10000px 0px',threshold:[0,1]}));
}
function start(){
var keys=Object.keys(observere);
if(keys.length){
for(var k=0;k<keys.length;k++)observere[keys[k]].disconnect();
observere={};
}
if(!set.length)return;
var maalt=[];
for(var i=0;i<set.length;i++){
var el=set[i];
if(!el.isConnected)continue;
var top=parseFloat(getComputedStyle(el).top);
if(!isNaN(top))maalt.push([el,top]);
}
for(var j=0;j<maalt.length;j++){
observer(maalt[j][1]).observe(maalt[j][0]);
}
}
function iagttag(fra){
var nye=(fra||document).querySelectorAll('[data-klaeb]');
var aendret=false;
for(var i=0;i<nye.length;i++){
if(set.indexOf(nye[i])<0){set.push(nye[i]);aendret=true;}
}
if(aendret)start();
}
var rt;
addEventListener('resize',function(){cancelAnimationFrame(rt);rt=requestAnimationFrame(start);});
document.addEventListener('click',function(e){
if(e.target.closest&&e.target.closest('.skip')){rod.style.scrollBehavior='auto';setTimeout(function(){rod.style.removeProperty('scroll-behavior');},100);}
if(e.target.closest&&e.target.closest('.til-top')){e.preventDefault();scrollTo(0,0);var oeverst=document.querySelector('.top a');if(oeverst)oeverst.focus({preventScroll:true});}
});
addEventListener('load',function(){
requestAnimationFrame(function(){
var ds=document.querySelectorAll('details');
for(var i=0;i<ds.length;i++)ds[i].style.setProperty('--fu','0');
});
});
window.klaeb={iagttag:iagttag};
if(document.readyState==='complete')iagttag();
else document.addEventListener('DOMContentLoaded',function(){iagttag();});
})();
