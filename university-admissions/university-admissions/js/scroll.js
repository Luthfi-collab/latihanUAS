// scroll.js – IntersectionObserver reveal for .reveal and dynamic items
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve ribbon so stagger fires once
      }
    });
  }, { threshold: 0.12 });

  // Observe static .reveal elements
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Observe dynamically rendered timeline items & ribbon
  // Use a MutationObserver to catch items added after DOMContentLoaded
  const mo = new MutationObserver(() => {
    document.querySelectorAll('.tl-item, .steps-ribbon').forEach(el => {
      if (!el.dataset.observed) {
        io.observe(el);
        el.dataset.observed = '1';
      }
    });
  });

  mo.observe(document.body, { childList: true, subtree: true });

  // Run once immediately in case elements are already in DOM
  document.querySelectorAll('.tl-item, .steps-ribbon').forEach(el => {
    if (!el.dataset.observed) {
      io.observe(el);
      el.dataset.observed = '1';
    }
  });
})();
