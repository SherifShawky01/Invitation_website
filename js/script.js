(() => {
  "use strict";
  const config = window.SITE_CONFIG;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function renderConfig() {
    $$('[data-field]').forEach(el => { el.textContent = config[el.dataset.field] || ""; });
    $('[data-media="hero"]').src = config.media.hero;
    $('[data-media="venue"]').src = config.media.venue;
    $('[data-link="map"]').href = config.mapUrl;
    $('#opening-video').src = config.media.openingVideo + '#t=0.001';
    $('#background-music').src = config.media.audio;
    $('[data-schedule]').replaceChildren(...config.schedule.map((item, index) => {
      const row = document.createElement('article'); row.className = 'timeline-item reveal';
      const num = document.createElement('span'); num.className = 'timeline-number'; num.textContent = String(index + 1).padStart(2, '0');
      const copy = document.createElement('div');
      const time = document.createElement('time'); time.textContent = item.time;
      const title = document.createElement('h3'); title.textContent = item.title;
      const note = document.createElement('p'); note.textContent = item.note;
      copy.append(time, title, note); row.append(num, copy); return row;
    }));
    $('[data-gallery]').replaceChildren(...config.gallery.map((item, index) => {
      const figure = document.createElement('figure'); if (index % 2) figure.className = 'offset';
      const img = document.createElement('img'); img.src = item.src; img.alt = item.alt; img.loading = 'lazy';
      figure.append(img); return figure;
    }));
  }

  function updateCountdown() {
    const remaining = Math.max(0, new Date(config.eventDate).getTime() - Date.now());
    const values = { days: Math.floor(remaining / 86400000), hours: Math.floor(remaining / 3600000) % 24, minutes: Math.floor(remaining / 60000) % 60, seconds: Math.floor(remaining / 1000) % 60 };
    Object.entries(values).forEach(([key, value]) => { $(`[data-count="${key}"]`).textContent = String(value).padStart(2, '0'); });
  }

  const audio = $('#background-music');
  function syncMusicButton() { const button = $('#music-toggle'); button.classList.toggle('playing', !audio.paused); button.setAttribute('aria-label', audio.paused ? 'تشغيل الموسيقى' : 'إيقاف الموسيقى'); }
  let opened = false;
  function revealSite() {
    $('#opening').classList.add('is-hidden');
    document.body.classList.remove('is-locked');
    audio.play().catch(() => {}).finally(syncMusicButton);
  }
  async function openInvitation() {
    if (opened) return; opened = true;
    const opening = $('#opening'), video = $('#opening-video');
    opening.classList.add('is-playing');
    video.addEventListener('ended', revealSite, { once: true });
    try { video.currentTime = 0; await video.play(); }
    catch (_) { revealSite(); return; }
    setTimeout(() => { if (!$('#opening').classList.contains('is-hidden')) revealSite(); }, 9000);
  }
  async function toggleMusic() { if (audio.paused) { try { await audio.play(); } catch (_) {} } else audio.pause(); syncMusicButton(); }

  renderConfig(); updateCountdown(); setInterval(updateCountdown, 1000);
  $('#opening').addEventListener('click', openInvitation);
  $('#opening').addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openInvitation(); } });
  $('#music-toggle').addEventListener('click', toggleMusic); audio.addEventListener('play', syncMusicButton); audio.addEventListener('pause', syncMusicButton);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    $$('.reveal').forEach(el => observer.observe(el));
  }
})();
