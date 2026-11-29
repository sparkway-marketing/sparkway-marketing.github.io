if(/static/.test(location.search))document.documentElement.classList.add('static');
(function(){
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
document.querySelectorAll('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});
var b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
m.addEventListener('click',function(e){if(e.target.tagName==='A')m.classList.remove('open')});
document.querySelectorAll('.more-btn').forEach(function(btn){btn.addEventListener('click',function(){var p=btn.closest('.svc').querySelector('.more');var h=p.hidden;p.hidden=!h;btn.setAttribute('aria-expanded',h);btn.textContent=h?'إخفاء':'اعرف المزيد'})});
var sel=document.getElementById('service');
document.querySelectorAll('[data-svc]').forEach(function(a){a.addEventListener('click',function(){for(var i=0;i<sel.options.length;i++)if(sel.options[i].text===a.dataset.svc)sel.selectedIndex=i})});
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();var f=e.target;
var t='مرحباً SparkWay، أريد طلب خدمة.\nالاسم: '+f.name.value+'\nالخدمة: '+f.service.value+'\nتفاصيل المشروع: '+f.details.value;
window.open('https://wa.me/201097842602?text='+encodeURIComponent(t),'_blank','noopener')});
document.getElementById('copy').addEventListener('click',function(){var b=this,u=location.href.split('#')[0];
function ok(){b.textContent='تم النسخ ✅'}
if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('انسخ الرابط',u)});else prompt('انسخ الرابط',u)});
})();
