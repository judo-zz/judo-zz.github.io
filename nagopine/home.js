(() => {
  'use strict';

  const $ = (query, parent = document) => parent.querySelector(query);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const more = $('#detail');

  // Only available works link out. The others show a short description.
  for (const button of document.querySelectorAll('button.work')) {
    button.addEventListener('click', () => {
      $('.status', more).textContent = $('.kicker', button).textContent;
      $('#detail-title').textContent = $('.name', button).textContent;
      for (const selector of ['.lead', '.detail-text']) {
        $(selector, more).textContent = $(selector, button).textContent;
      }
      more.showModal();
    });
  }
  $('button', more).addEventListener('click', () => more.close());
  more.addEventListener('click', event => {
    if (event.target === more) more.close();
  });

  // One toast on arrival. A tap, Enter or Space repeats it.
  const bear = $('.kanpai');
  bear.disabled = false;
  function toast() {
    bear.classList.remove('cheers');
    void bear.offsetWidth;
    bear.classList.add('cheers');
  }
  const greeting = window.setTimeout(() => {
    if (!document.hidden && !reduce.matches && window.scrollY < 100) toast();
  }, 600);
  bear.addEventListener('click', () => {
    clearTimeout(greeting);
    toast();
  });
  bear.addEventListener('animationend', ev => {
    if (ev.animationName === 'raise' || ev.animationName === 'glint') {
      bear.classList.remove('cheers');
    }
  });
})();
