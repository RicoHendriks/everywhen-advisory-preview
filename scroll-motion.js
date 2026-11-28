(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sections = [...document.querySelectorAll('main section')].filter(section => !section.classList.contains('hero') && !section.className.includes('hero'));
  const items = [];
  for (const section of sections) {
    const heading = section.querySelector('h2');
    if (!heading) continue;
    const targets = [heading];
    const parent = heading.closest('.section-heading, .section-head, .intro, header') || heading.parentElement;
    const intro = parent?.querySelector('p');
    if (intro && intro.textContent.trim().length > 20) targets.push(intro);
    items.push(...targets);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('ew-motion-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  for (const item of items) {
    if (item.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
    item.classList.add('ew-motion-pending');
    observer.observe(item);
  }
})();
