// steps.js – renders the horizontal ribbon chips from APP_DATA
(function () {
  const ribbon = document.querySelector('.steps-ribbon');
  if (!ribbon) return;

  const { steps } = window.APP_DATA;

  ribbon.innerHTML = steps.map(s => `
    <div class="step-chip color-${s.color}">
      <span class="chip-num">${s.num}</span>
      <span class="chip-icon">${s.icon}</span>
      <span class="chip-label">${s.label}</span>
    </div>
  `).join('');
})();
