const jar = document.querySelector('.jar');
const envelope = jar.querySelector('.jump');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

jar.disabled = false;
jar.addEventListener('click', () => {
  if (envelope.getAnimations().length) return;
  if (reduced.matches) {
    jar.animate({ opacity: [1, 0.8, 1] }, 220);
    return;
  }

  jar.querySelector('picture').animate({
    transform: ['rotate(0)', 'rotate(-2deg)', 'rotate(1deg)', 'rotate(0)']
  }, { duration: 480, easing: 'ease-in-out' });

  envelope.animate([
    { opacity: 0, transform: 'translateY(55%) rotate(12deg) scale(.65)' },
    { opacity: 1, offset: 0.18 },
    { opacity: 1, transform: 'translateY(-44%) rotate(-14deg)', offset: 0.46 },
    { opacity: 1, offset: 0.79 },
    { opacity: 0, transform: 'translateY(60%) rotate(-4deg) scale(.7)' }
  ], { duration: 680, easing: 'ease-in-out' });
});
