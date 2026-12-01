// scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
// animated counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,t=+el.dataset.count,n=0;
 var id=setInterval(function(){n++;el.textContent=n;if(n>=t)clearInterval(id)},900/t);co.unobserve(el)})},{threshold:.6});
document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)});
// quote form validation (empty-field checks) + messages
var f=document.getElementById('quoteForm');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();var ok=true;
 f.querySelectorAll('[required]').forEach(function(i){var bad=!i.value.trim();i.classList.toggle('is-invalid',bad);if(bad)ok=false});
 var box=document.getElementById('formMsg');
 if(!ok){box.innerHTML='<div class="alert alert-danger mt-3"><i class="bi bi-exclamation-triangle"></i> Please fill in every field before sending.</div>';return}
 box.innerHTML='';f.reset();new bootstrap.Toast(document.getElementById('okToast')).show();alert('Thank you! Your quote request was received. We will call you back soon.')});
 f.querySelectorAll('[required]').forEach(function(i){i.addEventListener('input',function(){i.classList.remove('is-invalid')})})}
