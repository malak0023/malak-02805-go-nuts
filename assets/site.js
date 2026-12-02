(() => {
  const controls = [...document.querySelectorAll('[data-filter]')];
  const articles = [...document.querySelectorAll('[data-category]')];
  if (controls.length) {
    controls.forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      controls.forEach(el => {el.classList.toggle('selected',el===button);el.setAttribute('aria-pressed',el===button?'true':'false')});
      articles.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
    }));
  }
  const bar = document.querySelector('.top-progress');
  if(bar) {
    const update = () => { const max = document.documentElement.scrollHeight - window.innerHeight; bar.style.width = max > 0 ? `${Math.max(0,Math.min(100,window.scrollY/max*100))}%` : '100%'; };
    document.addEventListener('scroll',update,{passive:true}); update();
  }
})();
