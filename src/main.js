import './styles.css';

const root = document.documentElement;
const openButton = document.querySelector('#begin');
const envelope = document.querySelector('#open-letter');
const letter = document.querySelector('#letter');
const replay = document.querySelector('#replay');

function openLetter() {
  root.classList.add('is-open');
  letter.setAttribute('aria-hidden', 'false');
  letter.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function resetLetter() {
  root.classList.remove('is-open');
  letter.setAttribute('aria-hidden', 'true');
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
openButton?.addEventListener('click', openLetter);
envelope?.addEventListener('click', openLetter);
replay?.addEventListener('click', resetLetter);
