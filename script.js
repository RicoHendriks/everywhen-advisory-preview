const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
const mobileScrim=document.querySelector('.mobile-nav-scrim');
function setMobileNav(open){
  nav?.classList.toggle('open',open);
  document.body.classList.toggle('mobile-nav-open',open);
  if(toggle){toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');toggle.textContent=open?'×':'☰';}
  if(mobileScrim)mobileScrim.hidden=!open;
  if(!open)nav?.querySelectorAll('details').forEach(item=>item.open=false);
}
toggle?.addEventListener('click',()=>setMobileNav(toggle.getAttribute('aria-expanded')!=='true'));
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMobileNav(false)));
mobileScrim?.addEventListener('click',()=>setMobileNav(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav?.classList.contains('open')){setMobileNav(false);toggle?.focus()}});
window.addEventListener('resize',()=>{if(window.innerWidth>700&&nav?.classList.contains('open'))setMobileNav(false)});
const chatButton=document.querySelector('.float-chat');const chatPanel=document.querySelector('#chat-panel');function setChat(open){chatPanel.hidden=!open;chatButton?.setAttribute('aria-expanded',String(open))}chatButton?.addEventListener('click',()=>setChat(chatPanel.hidden));document.querySelector('.chat-close')?.addEventListener('click',()=>setChat(false));document.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{const answers={services:'Paul helps with business accounting and tax, bookkeeping, BAS and payroll, tax planning and structure, catch-up and ATO matters, and business advisory. The right scope depends on your business.',fees:'Starting fees are shown on this page. Paul confirms eligibility, scope, any extra costs and the final fee in a written proposal after your free first consultation.',meeting:'Most services can be delivered online across Australia. In-person meetings may be available by arrangement at the Bundall office on the Gold Coast.'};document.querySelector('.chat-answer').textContent=answers[button.dataset.answer]||''}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chatPanel.hidden)setChat(false)});
const reviewWidgetButton=document.querySelector('.review-widget-toggle');
const reviewWidgetPanel=document.querySelector('#review-widget-panel');
function setReviewWidget(open){reviewWidgetPanel.hidden=!open;reviewWidgetButton?.setAttribute('aria-expanded',String(open));if(open&&chatPanel&&!chatPanel.hidden)setChat(false)}
reviewWidgetButton?.addEventListener('click',()=>setReviewWidget(reviewWidgetPanel.hidden));
document.querySelector('.review-widget-close')?.addEventListener('click',()=>{setReviewWidget(false);reviewWidgetButton?.focus()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&reviewWidgetPanel&&!reviewWidgetPanel.hidden){setReviewWidget(false);reviewWidgetButton?.focus()}});

const cookieBanner=document.querySelector('.cookie-banner');
const noticeKey='everywhen-cookie-notice-v1';
let noticeSeen=false;
try{noticeSeen=localStorage.getItem(noticeKey)==='seen'}catch{}
if(cookieBanner)cookieBanner.hidden=noticeSeen;
document.querySelectorAll('[data-cookie-dismiss]').forEach(button=>button.addEventListener('click',()=>{
  try{localStorage.setItem(noticeKey,'seen')}catch{}
  if(cookieBanner)cookieBanner.hidden=true;
}));
document.querySelectorAll('.cookie-settings').forEach(button=>button.addEventListener('click',()=>{
  if(cookieBanner){cookieBanner.hidden=false;cookieBanner.querySelector('button')?.focus()}
}));

if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const imageObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');imageObserver.unobserve(entry.target)}
    });
  },{threshold:.12,rootMargin:'0px 0px -20px 0px'});
  document.querySelectorAll('.statement-image,.approach-image,.about-img').forEach(image=>{
    image.classList.add('image-enter');imageObserver.observe(image);
  });
}


const enquiryForm=document.querySelector('#enquiry-form');
enquiryForm?.addEventListener('submit',event=>{
  event.preventDefault();
  const status=document.querySelector('#enquiry-status');
  if(status){status.hidden=false;status.textContent='This is a website preview. Your enquiry has not been sent. Please call Paul or use WhatsApp below.';}
});

const navDropdowns=[...document.querySelectorAll('.nav-dropdown')];
navDropdowns.forEach(dropdown=>dropdown.addEventListener('toggle',()=>{
  if(dropdown.open)navDropdowns.forEach(other=>{if(other!==dropdown)other.open=false});
}));
document.addEventListener('click',event=>{
  navDropdowns.forEach(dropdown=>{if(dropdown.open&&!dropdown.contains(event.target))dropdown.open=false});
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')navDropdowns.forEach(dropdown=>{if(dropdown.open){dropdown.open=false;dropdown.querySelector('summary')?.focus()}});
});

// Gentle, pointer-responsive arcs on the homepage.
(function(){
  if(!window.matchMedia('(pointer:fine)').matches||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  function attachArcs(areaSelector,arcSelector,moves){
    const area=document.querySelector(areaSelector);
    const arcs=[...document.querySelectorAll(arcSelector)];
    if(!area||!arcs.length)return;
    let frame=0;
    function place(x,y){
      arcs.forEach((arc,index)=>{
        const [horizontal,vertical,shape]=moves[index]||moves[0];
        arc.style.setProperty('--home-x',(x*horizontal).toFixed(1)+'px');
        arc.style.setProperty('--home-y',(y*vertical).toFixed(1)+'px');
        arc.style.setProperty('--home-sx',(1+x*shape).toFixed(3));
        arc.style.setProperty('--home-sy',(1-y*shape).toFixed(3));
      });
    }
    area.addEventListener('pointermove',event=>{
      if(event.pointerType==='touch')return;
      const bounds=area.getBoundingClientRect();
      const x=Math.max(-1,Math.min(1,((event.clientX-bounds.left)/bounds.width-.5)*2));
      const y=Math.max(-1,Math.min(1,((event.clientY-bounds.top)/bounds.height-.5)*2));
      if(frame)cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{place(x,y);frame=0});
    },{passive:true});
    area.addEventListener('pointerleave',()=>place(0,0));
  }
  attachArcs('.hero','.hero .orbit',[[16,12,.022],[11,8,-.017]]);
  attachArcs('#services','#services .home-arc',[[9,7,.018],[6,5,-.014]]);
  attachArcs('#about','#about .home-arc',[[8,6,.016],[5,4,-.012]]);
  const wideCard=document.querySelector('.industry-card-wide');
  if(wideCard){
    let frame=0;
    const setArc=(x,y)=>{
      wideCard.style.setProperty('--wide-arc-x',(x*13).toFixed(1)+'px');
      wideCard.style.setProperty('--wide-arc-y',(y*10).toFixed(1)+'px');
      wideCard.style.setProperty('--wide-arc-scale',(1+x*.012-y*.009).toFixed(3));
    };
    wideCard.addEventListener('pointermove',event=>{
      if(event.pointerType==='touch')return;
      const bounds=wideCard.getBoundingClientRect();
      const x=Math.max(-1,Math.min(1,((event.clientX-bounds.left)/bounds.width-.5)*2));
      const y=Math.max(-1,Math.min(1,((event.clientY-bounds.top)/bounds.height-.5)*2));
      if(frame)cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{setArc(x,y);frame=0});
    },{passive:true});
    wideCard.addEventListener('pointerleave',()=>setArc(0,0));
  }
})();
