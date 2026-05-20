// timeline.js – renders the vertical timeline from APP_DATA
(function () {
  const container = document.getElementById('timeline');
  if (!container) return;

  const { steps } = window.APP_DATA;

  container.innerHTML = steps.map((s, i) => `
    <div class="tl-item color-${s.color}">
      <div class="tl-dot color-${s.color}">${s.icon}</div>
      <div class="tl-body">
        <p class="tl-step-label">Tahap ${s.num} · ${s.subtitle}</p>
        <h3 class="tl-title">${s.titleID}</h3>
        <p class="tl-desc">${s.desc}</p>
        <div class="tl-tags">
          ${s.tags.map(t => `<span class="tl-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
})();
