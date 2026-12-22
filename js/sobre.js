/* Apertura del sobre; independiente de app.js y rsvp.js */
(() => {
  const gate = document.getElementById('invitation-gate');
  const button = document.getElementById('open-invitation');
  const music = document.getElementById('wedding-music');
  if (!gate || !button) return;
  button.addEventListener('click', () => {
    if (gate.classList.contains('is-opening')) return;
    gate.classList.add('is-opening');
    button.disabled = true;
    // Intento de reproducción ligado al gesto del invitado; el navegador puede bloquearlo.
    if (music && music.paused) {
      music.play().then(() => {
        const icon = document.getElementById('music-icon');
        if (icon) icon.textContent = '♫';
      }).catch(() => {});
    }
    window.setTimeout(() => {
      gate.classList.add('is-done');
      document.body.classList.remove('invitation-locked');
      gate.setAttribute('aria-hidden','true');
      button.tabIndex = -1;
      const main = document.getElementById('inicio');
      if (main) main.scrollIntoView({behavior:'instant',block:'start'});
    }, 6000);
  });
})();
