let activeButton;
let player;
let request = 0;

function resetButton() {
  if (!activeButton) return;
  activeButton.setAttribute('aria-pressed', 'false');
  activeButton.title = activeButton.getAttribute('aria-label');
  activeButton = null;
}

export function stopNamePronunciation() {
  request++;
  if (player) {
    player.pause();
    player.remove();
    player = null;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  resetButton();
}

function speakName(button) {
  if (activeButton === button) {
    stopNamePronunciation();
    return;
  }
  stopNamePronunciation();
  const current = request;
  const {characterId, englishName} = button.dataset;
  activeButton = button;
  button.setAttribute('aria-pressed', 'true');
  button.title = '停止發音';
  const finish = () => {
    if (current === request) resetButton();
  };
  const fallback = () => {
    if (current !== request || !activeButton) return;
    if (!('speechSynthesis' in window)) {
      finish();
      button.title = '目前無法播放發音';
      return;
    }
    const utterance = new SpeechSynthesisUtterance(englishName);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.onend = finish;
    utterance.onerror = () => {
      finish();
      button.title = '目前無法播放發音';
    };
    window.speechSynthesis.speak(utterance);
  };
  player = document.createElement('audio');
  player.className = 'myths-pronunciation-audio';
  player.hidden = true;
  player.src = './pronunciation/' + encodeURIComponent(characterId) + '.wav?v=165';
  player.addEventListener('ended', finish, {once:true});
  document.body.append(player);
  player.play().catch(fallback);
}

export function attachNamePronunciation(element, id, name) {
  if (!element || !name) return;
  let row = element.parentElement;
  if (!row.classList.contains('myths-name-row')) {
    row = document.createElement('div');
    row.className = 'myths-name-row';
    element.before(row);
    row.append(element);
  }
  let button = row.querySelector('.myths-pronunciation-button');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'myths-pronunciation-button';
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';
    button.addEventListener('click', () => speakName(button));
    row.append(button);
  }
  button.dataset.characterId = id;
  button.dataset.englishName = name;
  button.setAttribute('aria-label', '聽 ' + name + ' 的英文發音');
  button.setAttribute('aria-pressed', 'false');
  button.title = button.getAttribute('aria-label');
}
