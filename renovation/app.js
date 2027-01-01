
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%6*70)+'ms'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){loadImg(e.target);io2.unobserve(e.target)}}),{rootMargin:'300px'});
document.querySelectorAll('img[data-img]').forEach(el=>{if(!el.closest('.detail'))io2.observe(el)});
setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in')),2500);
document.querySelectorAll('.stat b[data-n]').forEach(el=>{let t=+el.dataset.n,c=0,s=Math.max(1,Math.round(t/40));let iv=setInterval(()=>{c+=s;if(c>=t){c=t;clearInterval(iv)}el.textContent=c},30)});
