const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('header nav').classList.toggle('open'))
const hero=$('.hero'),cta=$('.float')
addEventListener('scroll',()=>cta.hidden=scrollY<450||$('.goal').getBoundingClientRect().top<innerHeight,{passive:true})
if(hero){
let index=0,t=0,last,visible=false,done=false
const imgs=all('.visual img'),tabs=all('[data-choice]'),motion=matchMedia('(prefers-reduced-motion: reduce)')
function show(i,stop=false){
index=(i+3)%3
$('.visual').dataset.choice=index
imgs.forEach((x,j)=>x.classList.toggle('on',j===index))
tabs.forEach(x=>x.setAttribute('aria-pressed',+x.dataset.choice===index))
all('.pick').forEach((x,j)=>x.hidden=j!==index)
$('.controls b').textContent='0'+(index+1)+' / 03'
$('.controls span').textContent=imgs[index].alt+'（イメージ）'
if(stop){done=true;hero.dataset.motion='finished'}
}
tabs.forEach(x=>x.onclick=()=>{show(+x.dataset.choice,true);if(x.closest('.hero'))$('#choose').scrollIntoView()})
all('[data-step]').forEach(x=>x.onclick=()=>show(index+Number(x.dataset.step),true))
function tick(now){if(done)return;if(visible&&!document.hidden&&last)t+=Math.min(now-last,80);last=now
let i=t<2450?0:t<5050?1:2
if(index!==i||t>=7500)show(i,t>=7500)
requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(hero)
if(motion.matches)show(2,true);else requestAnimationFrame(tick)
}
function filter(){let id=location.hash.slice(1)||'all';if(!all('[data-filter]').some(x=>x.dataset.filter===id))id='all'
all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.filter===id))
all('[data-cat]').forEach(x=>x.hidden=id!=='all'&&x.dataset.cat!==id)}
all('[data-filter]').forEach(x=>x.onclick=()=>location.hash=x.dataset.filter)
onhashchange=filter;filter()
