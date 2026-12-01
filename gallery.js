var items=[].slice.call(document.querySelectorAll('.g-item')),cur=0;
var modal=new bootstrap.Modal(document.getElementById('viewer'));
var mi=document.getElementById('mImg'),mt=document.getElementById('mTitle'),md=document.getElementById('mDesc');
function vis(){return items.filter(function(i){return !i.classList.contains('off')})}
function show(l,i){cur=(i+l.length)%l.length;var c=l[cur].querySelector('.g-card');mi.style.opacity=0;
 setTimeout(function(){mi.src=c.dataset.src;mt.textContent=c.dataset.title;md.textContent=c.dataset.desc;mi.style.opacity=1},160)}
items.forEach(function(it){it.querySelector('.g-card').onclick=function(){var l=vis();show(l,l.indexOf(it));modal.show()}});
document.getElementById('mPrev').onclick=function(){show(vis(),cur-1)};
document.getElementById('mNext').onclick=function(){show(vis(),cur+1)};
document.addEventListener('keydown',function(e){if(!document.getElementById('viewer').classList.contains('show'))return;
 if(e.key==='ArrowRight')show(vis(),cur+1);if(e.key==='ArrowLeft')show(vis(),cur-1)});
mi.style.transition='opacity .3s';
document.querySelectorAll('#filters .nav-link').forEach(function(b){b.onclick=function(){
 document.querySelectorAll('#filters .nav-link').forEach(function(x){x.classList.remove('active')});b.classList.add('active');
 items.forEach(function(it){it.classList.toggle('off',b.dataset.f!=='all'&&it.dataset.cat!==b.dataset.f)})}});
