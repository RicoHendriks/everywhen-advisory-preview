(()=>{
  'use strict';
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const clamp=n=>Math.max(-1,Math.min(1,n));
  const settings=[
    ['.hero','.hero .orbit','home',[[16,12,.022],[11,8,-.017]]],
    ['#services','#services .home-arc','home',[[9,7,.018],[6,5,-.014]]],
    ['#about','#about .home-arc','home',[[8,6,.016],[5,4,-.012]]],
    ['.accounting-hero','.accounting-orbit','arc',[[17,12,.025],[12,9,-.018],[8,6,.018]]],
    ['.accounting-fit-intro','.accounting-fit-orbit','fit',[[9,7,.022],[6,5,-.017]]],
    ['.accounting-paul','.accounting-paul-orbit','paul',[[15,11,.025],[11,8,-.018],[7,5,.015]]],
    ['.accounting-start','.accounting-start-orbit','start',[[16,11,.025],[11,8,-.018],[7,5,.015]]],
    ['.accounting-work-grid article','.scope-scene','scope',[[13,9,0]],true],
    ['.overview-hero','.overview-orbit','overview',[[14,10,0],[10,7,0],[6,4,0]]],
    ['.overview-combine','.overview-combine-orbit','overview',[[11,8,0],[7,5,0]],true],
    ['.overview-contact','.overview-contact-orbit','overview',[[14,10,0],[9,7,0]],true],
    ['.auto-hero','.auto-hero-orbits i','auto',[[17,17,0],[11,11,0],[7,7,0]]],
    ['.auto-why','.auto-why-orbits i','auto',[[17,17,0],[11,11,0],[7,7,0]]],
    ['.industry-card-wide','.industry-card-wide','wide',[[13,10,.012]]],
    ['.fees-hero','.fees-orbit','fees',[[42,30,.025]],true],
    ['.fees-quote','.fees-quote','motion',[[38,26,0]],true],
    ['.about-hero','.about-hero-orbits i','motion',[[18,13,0],[13,9,0],[8,6,0]]],
    ['.consult-hero','.consult-hero-orbits i','motion',[[17,12,0],[12,9,0],[8,6,0]],true],
    ['.how-hero','.how-orbits i','motion',[[16,12,0],[11,8,0],[7,5,0]],true],
    ['.how-contact','.how-contact','motion',[[38,26,0]],true],
    ['[data-arc-field]','.ambient-arc i','ambient',[[24,17,.015],[16,11,-.012],[24,17,.015],[16,11,-.012]],true]
  ];
  const write=(element,prefix,x,y,move)=>{
    const [horizontal,vertical,shape]=move;
    if(prefix==='overview'){
      element.style.setProperty('--ox',(x*horizontal).toFixed(1)+'px');
      element.style.setProperty('--oy',(y*vertical).toFixed(1)+'px');
    }else if(prefix==='auto'||prefix==='motion'){
      element.style.setProperty('--mx',(x*horizontal).toFixed(1)+'px');
      element.style.setProperty('--my',(y*vertical).toFixed(1)+'px');
    }else if(prefix==='wide'){
      element.style.setProperty('--wide-arc-x',(x*horizontal).toFixed(1)+'px');
      element.style.setProperty('--wide-arc-y',(y*vertical).toFixed(1)+'px');
      element.style.setProperty('--wide-arc-scale',(1+x*shape-y*.009).toFixed(3));
    }else if(prefix==='fees'){
      element.style.setProperty('--touch-x',(x*horizontal).toFixed(1)+'px');
      element.style.setProperty('--touch-y',(y*vertical).toFixed(1)+'px');
      element.style.setProperty('--touch-inner-x',(-x*28).toFixed(1)+'px');
      element.style.setProperty('--touch-inner-y',(-y*20).toFixed(1)+'px');
      element.style.setProperty('--touch-scale',(1+x*shape).toFixed(3));
    }else if(prefix==='scope'){
      element.style.setProperty('--scope-x',(x*horizontal).toFixed(1)+'px');
      element.style.setProperty('--scope-y',(y*vertical).toFixed(1)+'px');
      element.style.setProperty('--scope-inner-x',(-x*8).toFixed(1)+'px');
      element.style.setProperty('--scope-inner-y',(-y*6).toFixed(1)+'px');
    }else{
      element.style.setProperty('--'+prefix+'-x',(x*horizontal).toFixed(1)+'px');
      element.style.setProperty('--'+prefix+'-y',(y*vertical).toFixed(1)+'px');
      element.style.setProperty('--'+prefix+'-sx',(1+x*shape).toFixed(3));
      element.style.setProperty('--'+prefix+'-sy',(1-y*shape).toFixed(3));
    }
  };
  for(const [areaSelector,arcSelector,prefix,moves,pointer] of settings){
    for(const area of document.querySelectorAll(areaSelector)){
    const arcs=[...(area.matches(arcSelector)?[area]:[]),...area.querySelectorAll(arcSelector)];
    const mobileImage=area.querySelector('.hero-mobile-media');
    if(!arcs.length&&!mobileImage)continue;
    let frame=0;
    const apply=(x,y)=>{
      if(mobileImage){
        mobileImage.style.setProperty('--touch-x',(x*14).toFixed(1)+'px');
        mobileImage.style.setProperty('--touch-y',(y*11).toFixed(1)+'px');
        mobileImage.style.setProperty('--touch-x2',(x*9).toFixed(1)+'px');
        mobileImage.style.setProperty('--touch-y2',(y*7).toFixed(1)+'px');
        mobileImage.style.setProperty('--touch-shape',(1+x*.025-y*.015).toFixed(3));
      }
      arcs.forEach((arc,index)=>write(arc,prefix,x,y,moves[index]||moves[0]));
    };
    const respond=event=>{
      const touch=event.touches&&event.touches[0];
      if(!touch)return;
      const rect=area.getBoundingClientRect();
      const x=clamp(((touch.clientX-rect.left)/rect.width-.5)*2);
      const y=clamp(((touch.clientY-rect.top)/rect.height-.5)*2);
      if(frame)cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{apply(x,y);frame=0});
    };
    area.addEventListener('touchstart',respond,{passive:true});
    area.addEventListener('touchmove',respond,{passive:true});
    area.addEventListener('touchend',()=>{if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{apply(0,0);frame=0})},{passive:true});
    area.addEventListener('touchcancel',()=>apply(0,0),{passive:true});
    if(pointer){
      area.addEventListener('pointermove',event=>{
        if(event.pointerType==='touch')return;
        const rect=area.getBoundingClientRect();
        const x=clamp(((event.clientX-rect.left)/rect.width-.5)*2);
        const y=clamp(((event.clientY-rect.top)/rect.height-.5)*2);
        if(frame)cancelAnimationFrame(frame);
        frame=requestAnimationFrame(()=>{apply(x,y);frame=0});
      },{passive:true});
      area.addEventListener('pointerleave',()=>{
        if(frame)cancelAnimationFrame(frame);
        frame=requestAnimationFrame(()=>{apply(0,0);frame=0});
      });
    }
    }
  }
})();
