// Products page: category filter (All / Materials / Blocks / Tools / Tiles)
// Supports direct links such as products.html#tiles
(function(){
 var btns=[].slice.call(document.querySelectorAll('#pfilters .nav-link')),
     items=[].slice.call(document.querySelectorAll('.p-item')),
     status=document.getElementById('pstatus');
 if(!btns.length)return;
 var names={all:'All products',materials:'Materials',blocks:'Blocks',tools:'Tools',tiles:'Tiles'};

 function apply(f,updateUrl){
  if(!names[f])f='all';
  var n=0;
  btns.forEach(function(b){
   var on=b.dataset.f===f;
   b.classList.toggle('active',on);
   b.setAttribute('aria-pressed',on?'true':'false');
  });
  items.forEach(function(it){
   var hide=f!=='all'&&it.dataset.cat!==f;
   it.classList.toggle('off',hide);
   if(!hide)n++;
  });
  if(status)status.textContent='Showing '+n+(n===1?' product':' products')+(f==='all'?'':' in '+names[f]);
  if(updateUrl&&window.history&&history.replaceState)
   history.replaceState(null,'',f==='all'?location.pathname+location.search:'#'+f);
 }

 btns.forEach(function(b){b.addEventListener('click',function(){apply(b.dataset.f,true)})});
 window.addEventListener('hashchange',function(){apply(location.hash.slice(1),false)});
 apply(location.hash.slice(1),false);
})();
