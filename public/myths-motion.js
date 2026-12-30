const greekNames = {
  hermes:'ΕΡΜΗΣ', athena:'ΑΘΗΝΑ', zeus:'ΖΕΥΣ', hera:'ΗΡΑ', apollo:'ΑΠΟΛΛΩΝ',
  poseidon:'ΠΟΣΕΙΔΩΝ', aphrodite:'ΑΦΡΟΔΙΤΗ', demeter:'ΔΗΜΗΤΗΡ', ares:'ΑΡΗΣ',
  artemis:'ΑΡΤΕΜΙΣ', hephaestus:'ΗΦΑΙΣΤΟΣ', hestia:'ΕΣΤΙΑ', dionysus:'ΔΙΟΝΥΣΟΣ',
  hades:'ΑΔΗΣ', persephone:'ΠΕΡΣΕΦΟΝΗ', chaos:'ΧΑΟΣ', nyx:'ΝΥΞ', erebus:'ΕΡΕΒΟΣ',
  gaia:'ΓΑΙΑ', uranus:'ΟΥΡΑΝΟΣ', cronus:'ΚΡΟΝΟΣ', rhea:'ΡΕΑ', oceanus:'ΩΚΕΑΝΟΣ',
  tethys:'ΤΗΘΥΣ', hyperion:'ΥΠΕΡΙΩΝ', theia:'ΘΕΙΑ', coeus:'ΚΟΙΟΣ', phoebe:'ΦΟΙΒΗ',
  crius:'ΚΡΙΟΣ', iapetus:'ΙΑΠΕΤΟΣ', themis:'ΘΕΜΙΣ', mnemosyne:'ΜΝΗΜΟΣΥΝΗ',
  achilles:'ΑΧΙΛΛΕΥΣ', hector:'ΕΚΤΩΡ', patroclus:'ΠΑΤΡΟΚΛΟΣ', agamemnon:'ΑΓΑΜΕΜΝΩΝ',
  odysseus:'ΟΔΥΣΣΕΥΣ', penelope:'ΠΗΝΕΛΟΠΗ', telemachus:'ΤΗΛΕΜΑΧΟΣ',
  circe:'ΚΙΡΚΗ', calypso:'ΚΑΛΥΨΩ', polyphemus:'ΠΟΛΥΦΗΜΟΣ', eurylochus:'ΕΥΡΥΛΟΧΟΣ'
};
const alphabet = 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const decodeTimers = new WeakMap();
const copyTimers = new WeakMap();

export function playInkReveal(element) {
  if (!element || reducedMotion()) return;
  element.classList.remove('myths-ink-play');
  void element.offsetWidth;
  element.classList.add('myths-ink-play');
  element.addEventListener('animationend', () => element.classList.remove('myths-ink-play'), {once:true});
}

export function decodeGreekName(element, id, name) {
  if (!element) return;
  clearInterval(decodeTimers.get(element));
  element.classList.remove('myths-greek-decoding');
  element.replaceChildren(document.createTextNode(name));
  const greek = greekNames[id];
  if (!greek || reducedMotion()) return;

  const original = document.createElement('span');
  original.className = 'myths-name-original';
  original.textContent = name;
  const overlay = document.createElement('span');
  overlay.className = 'myths-name-overlay';
  overlay.setAttribute('aria-hidden','true');
  overlay.textContent = greek;
  element.replaceChildren(original, overlay);
  element.classList.add('myths-greek-decoding');
  let frame = 0;
  const timer = setInterval(() => {
    if (!element.isConnected || overlay.parentElement !== element) {
      clearInterval(timer);
      return;
    }
    frame++;
    if (frame >= 14 || reducedMotion()) {
      clearInterval(timer);
      decodeTimers.delete(element);
      element.classList.remove('myths-greek-decoding');
      element.replaceChildren(document.createTextNode(name));
      return;
    }
    const settled = Math.floor(frame * name.length / 14);
    overlay.textContent = [...name].map((ch,i) =>
      i < settled || /\s|-/.test(ch) ? ch : alphabet[(i*5+frame*3)%alphabet.length]
    ).join('');
  }, 34);
  decodeTimers.set(element,timer);
}

export function bindOilLamp(root) {
  if (!root) return;
  const lamp = document.createElement('div');
  lamp.className = 'myths-oil-lamp';
  lamp.setAttribute('aria-hidden','true');
  root.append(lamp);
  root.addEventListener('pointermove', event => {
    if (reducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
    if (root.dataset.activeGraph && root.dataset.activeGraph !== 'gods') return;
    if (!['','0','1'].includes(root.dataset.scene || '')) return;
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    root.style.setProperty('--lamp-x', `${(event.clientX-rect.left)/rect.width*100}%`);
    root.style.setProperty('--lamp-y', `${(event.clientY-rect.top)/rect.height*100}%`);
  });
}

export function animateTimeline(scope) {
  if (reducedMotion()) return;
  scope.querySelectorAll('.tl-card').forEach((card,index) => {
    card.style.setProperty('--tl-i',String(index));
    card.classList.add('myths-tl-stagger');
  });
}

export function updateTimelineProgress(root, index, count) {
  const bar = root.querySelector('.myths-tl-progress-bar');
  if (bar) bar.style.width = `${(index+1)/count*100}%`;
}

export function animatePaperDrop(card) {
  if (!card || reducedMotion()) return;
  card.classList.add('myths-paper-land');
  card.addEventListener('animationend', () => card.classList.remove('myths-paper-land'), {once:true});
}

export function showSwatchCopied(button) {
  if (!button) return;
  clearTimeout(copyTimers.get(button));
  button.classList.add('myths-swatch-copied');
  copyTimers.set(button,setTimeout(() => button.classList.remove('myths-swatch-copied'),1200));
}
