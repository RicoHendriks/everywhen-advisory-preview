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
