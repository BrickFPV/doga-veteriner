(() => {
  'use strict';
  const EMAIL = "dogaveterinerantalya@gmail.com";
  const WA = "905323459609";
  let choice = "Aşılama / Muayene / Mikroçip";
  const prefix = "Merhaba Doğa Veteriner Kliniği, {CHOICE} için randevu ve bilgi almak istiyorum.";
  const suffixLabel = "Not:";
  const subjectPrefix = "Randevu Talebi";

  const optBtns = Array.from(document.querySelectorAll('[data-choice]'));
  const pickBtns = Array.from(document.querySelectorAll('[data-pick]'));
  const noteInput = document.getElementById('note-input');
  const preview = document.getElementById('msg-preview');
  const waLink = document.getElementById('wa-link');
  const emailLink = document.getElementById('email-link');

  function sync() {
    const note = noteInput ? noteInput.value.trim() : '';
    const extra = note ? ' ' + suffixLabel + ' ' + note : '';
    const msg = prefix.replace('{CHOICE}', choice) + extra;
    if (preview) preview.textContent = msg;
    if (waLink && WA) waLink.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    if (emailLink) emailLink.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subjectPrefix + ': ' + choice) + '&body=' + encodeURIComponent(msg);
    for (const b of optBtns) b.setAttribute('aria-pressed', String(b.dataset.choice === choice));
  }

  for (const b of optBtns) b.addEventListener('click', () => { choice = b.dataset.choice; sync(); });
  for (const b of pickBtns) b.addEventListener('click', () => {
    choice = b.dataset.pick;
    sync();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });
  if (noteInput) noteInput.addEventListener('input', sync);
  sync();
})();
