
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%6*70)+'ms'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.stat b[data-n]').forEach(el=>{let t=+el.dataset.n,c=0,s=Math.max(1,Math.round(t/40));let iv=setInterval(()=>{c+=s;if(c>=t){c=t;clearInterval(iv)}el.textContent=c},30)});
function filterPhase(p,btn){document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
document.querySelectorAll('.step').forEach(s=>{s.style.display=(p==0||s.dataset.phase==p)?'':'none'})}
function toggleStep(el){el.classList.toggle('open')}
