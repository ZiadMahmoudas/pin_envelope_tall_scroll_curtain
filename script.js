const sealButton = document.getElementById('sealButton');
const envelope = document.getElementById('envelope');
const openingScene = document.getElementById('openingScene');
const site = document.getElementById('site');

let locked = false;

// Timeline واضح: النص يختفي، الختم يطلع، الظرف يفتح طبيعي، الرسالة تظهر، الستارة، ثم الموقع.
const timeline = [
  { time: 0, className: 'front-text-out' },
  { time: 750, className: 'seal-leave' },
  { time: 1700, className: 'open-top' },
  { time: 3350, className: 'remove-top' },
  { time: 4000, className: 'open-bottom' },

  // الرسالة تبدأ وهي لسه غاطسة جوه الظرف، وبعدها تطلع لقدام بهدوء.
  { time: 5750, className: 'letter-peek' },
  { time: 7600, className: 'letter-lift' },

  // نخلي الرسالة ثابتة لحظة، بعدين ننظف أجزاء الظرف قبل الستارة.
  { time: 9500, className: 'clear-envelope' },
  { time: 11100, className: 'curtain-close' },

  // الصفحة تجهز وهي متغطية بالستارة بالكامل، عشان مفيش تهنيج أو تداخل.
  { time: 12350, className: 'site-ready' },
  { time: 12550, className: 'scene-switched' },
  { time: 12900, className: 'curtain-open' },
  { time: 14300, className: 'intro-done' }
];

function startReveal() {
  if (locked) return;
  locked = true;
  sealButton.disabled = true;

  timeline.forEach((step) => {
    setTimeout(() => {
      document.body.classList.add(step.className);

      if (step.className === 'site-ready') {
        site.setAttribute('aria-hidden', 'false');
      }

      if (step.className === 'intro-done') {
        document.body.classList.remove('is-locked');
        openingScene.setAttribute('aria-hidden', 'true');
      }
    }, step.time);
  });
}

sealButton.addEventListener('click', startReveal);

window.addEventListener('pointermove', (event) => {
  if (locked || window.innerWidth < 850) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 6;
  const y = (event.clientY / window.innerHeight - 0.5) * 6;
  envelope.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});

window.addEventListener('pointerleave', () => {
  if (!locked) envelope.style.transform = '';
});
