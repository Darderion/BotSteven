'use strict';
// Answers are stored as SHA-256 digests. See README for the limits of client-side obscurity.
const tasks = [
  {
    "title": "Задание 1",
    "question": "Сколько людей могут гордо говорить о том, что играют в команде, которая включала или ещё включает ЛеБрона Джеймса? (Не включая, конечно же, самого ЛеБрона Джеймса)",
    "hint": "Пример ответа: 50",
    "hashes": [
      "124aa63580c126288718803c727f81d852df1416e7c17515f600bcb67f3864fa"
    ]
  },
  {
    "title": "Задание 2",
    "question": "Сколько было Леброну, когда он играл свои лучшие сезоны по забитым мячам? Выведите возраста для Top-3 сезонов",
    "hint": "Пример ответа: 21, 20, 23",
    "hashes": [
      "4f90c0dfd793435d34879aa05b260095e87b1d31f7f6b700dadff061ec2e6bdc"
    ]
  },
  {
    "title": "Задание 3",
    "question": "Сколько людей в NBA могут похвастаться тем, что они из той же страны, что и ЛеБрон Джеймс?",
    "hint": "Пример ответа: 250",
    "hashes": [
      "4f1ac5aba4a7583c6e2b85e083a3a0f42f78b25d672dc0d42552fbd537de3337"
    ]
  },
  {
    "title": "Задание 4",
    "question": "Среди всех выпускников колледжа \"Coppin_State\", какой заработал больше всего ассистов в играх?",
    "hint": "Пример ответа: Larry_Bird",
    "hashes": [
      "228a1021b1a5dae970f5a78499b84ffee91c1e6b1db5456816329faf5def0299"
    ]
  },
  {
    "title": "Задание 5",
    "question": "\"Once is happenstance. Twice is coincidence. Three times is enemy action.\"\n\nНайдите страны, которые, по мнению процитированного персонажа из Джеймса Бонда, попали в NBA в качестве \"совпадения\" (эти страны представлены двумя игроками). Какая из них имеет самое короткое название?",
    "hint": "Пример ответа: USA",
    "hashes": [
      "e01b664522b1dd074cd86d81b412846ad8ef7543b37197609b63a7cd7b61cfe0"
    ]
  },
  {
    "title": "Задание 6",
    "question": "Какой игрок из этой страны имеет наименьшее среднее значение \"rebounds\"?",
    "hint": "Пример ответа: Somali_pirate",
    "hashes": [
      "3a57f81d2ca180812cc15020c540bb8ee54a230a3be119d4cbd53c20ec931463"
    ]
  },
  {
    "title": "Задание 7",
    "question": "ЛеБрон Джеймс узнал о том, что в такой мало представленной на профессиональной сцене стране есть человек, который в одном из сезонов смог получить значение, близкое к минимальному значению у ЛеБрона. Изумленный таким талантом, ЛеБрон решил найти общего знакомого- человека, который бы играл и с ЛеБроном, и с тем малоизвестным талантом, чтобы тот мог познакомить их. Зная, что в NBA не одна сотня игроков, ЛеБрон приготовился к тому, что одного знакомого может не хватить- может понадобится целая цепочка знакомых. Напишите эту цепочку в том порядке, в котором игроки будут узнавать о необходимости организации такой встречи",
    "hint": "Пример ответа: Larry_Bird, Michael_Jordan, Mike_Tyson",
    "hashes": [
      "7ece051b8621b02fc4f986627665067f85821383d98a75df9fd9ebef52a5e8b8",
      "a195df232e09febd97a961a6347dd56b9267220a05201784abba06ca6e776ee5",
      "436254c023885533388a42ccf841b650d3a67b2eb1487534a39f95f84a1c9853",
      "afaf84022a1d8cda31d3fdfd2c57a467d7e5602467ee4a37ae1e9ce98a89a7b7",
      "a85c8283de9a906cb7bb2da3726f62ec7558893e53a067607792b9f31062dcce"
    ]
  }
];
const storageKey = 'botsteven-completion-v2';
let completed = Array(tasks.length).fill(false);
try { const saved = JSON.parse(localStorage.getItem(storageKey)); if (Array.isArray(saved)) completed = tasks.map((_, i) => saved[i] === true); } catch (_) { /* Storage can be unavailable or contain invalid data. */ }
const list = document.querySelector('#tasks-list');
const count = document.querySelector('#progress-count');
const fill = document.querySelector('#progress-fill');
const message = document.querySelector('#progress-message');
const toast = document.querySelector('#toast');
let toastTimer;
function save() { try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch (_) { showToast('Progress saved for this visit only.'); } }
function updateProgress() {
  const total = completed.filter(Boolean).length;
  count.innerHTML = `${total} <small>/ 7</small>`;
  fill.style.width = `${total / tasks.length * 100}%`;
  document.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', total);
  message.textContent = total === 7 ? 'All seven. You absolute legend.' : total === 0 ? 'Every great run starts somewhere.' : `${7 - total} more ${total === 6 ? 'win' : 'wins'} to go. Keep it up!`;
}
function showToast(text) { toast.textContent = text; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3500); }
function celebrate(big) {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const container = document.querySelector('#confetti');
    const colors = ['#d8ff72', '#bca5ff', '#ff96bd', '#ffffff', '#75d9ed'];
    for (let i = 0; i < (big ? 100 : 45); i++) { const piece = document.createElement('span'); piece.className = 'confetti-piece'; piece.style.cssText = `left:${Math.random()*100}%;width:${5+Math.random()*7}px;height:${7+Math.random()*10}px;background:${colors[i%colors.length]};--duration:${2+Math.random()*2}s;--drift:${Math.random()*240-120}px;animation-delay:${Math.random()*.4}s`; container.append(piece); setTimeout(() => piece.remove(), 5000); }
  }
  try { const Audio = window.AudioContext || window.webkitAudioContext; if (!Audio) return; const audio = new Audio(); [523.25,659.25,783.99,1046.5].forEach((frequency,i) => { const oscillator = audio.createOscillator(), gain = audio.createGain(), start = audio.currentTime + i*.12; oscillator.type = 'triangle'; oscillator.frequency.value = frequency; gain.gain.setValueAtTime(.0001,start); gain.gain.exponentialRampToValueAtTime(.09,start+.02); gain.gain.exponentialRampToValueAtTime(.0001,start+.25); oscillator.connect(gain); gain.connect(audio.destination); oscillator.start(start); oscillator.stop(start+.26); }); setTimeout(() => audio.close(), 1500); } catch (_) { /* Sound is a bonus, not a requirement. */ }
}
async function checkAnswer(task, index, input) {
  const value = input.trim();
  if (!value) return false;
  const normalized = value.toLowerCase().split(',').map(part => part.trim()).join(',');
  const bytes = new TextEncoder().encode(`botsteven-v2:${index + 1}:${normalized}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  return task.hashes.includes(hash);
}
function render() {
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const card = document.createElement('article'); card.className = `task${completed[index] ? ' done' : ''}`;
    card.innerHTML = `<span class="task-number">${String(index+1).padStart(2,'0')} /</span><div class="task-copy"><h3></h3><p class="question"></p><p class="hint"></p></div><form class="answer-form"><input aria-label="Answer for task ${index+1}" placeholder="Type your answer" autocomplete="off" ${completed[index] ? 'disabled' : ''}><button type="submit" ${completed[index] ? 'disabled' : ''}>${completed[index] ? 'Done ✓' : 'Check'}</button></form><div class="feedback" role="status">${completed[index] ? 'Nicely done. This one is complete.' : ''}</div>`;
    card.querySelector('h3').textContent = task.title; card.querySelector('.question').textContent = task.question; card.querySelector('.hint').textContent = task.hint;
    card.querySelector('form').addEventListener('submit', async event => {
      event.preventDefault(); const input = card.querySelector('input'), feedback = card.querySelector('.feedback');
      try { if (await checkAnswer(task,index,input.value)) { completed[index] = true; save(); updateProgress(); render(); const allDone = completed.every(Boolean); celebrate(allDone); showToast(allDone ? 'ALL SEVEN! You did the thing! ✨' : 'Correct! You absolutely nailed it ✨'); } else { feedback.textContent = 'Not quite! Give it another shot.'; input.setAttribute('aria-invalid','true'); } } catch (_) { feedback.textContent = 'Answer checking needs a secure connection. Open this site on GitHub Pages or localhost.'; }
    });
    list.append(card);
  });
}
document.querySelector('#clear').addEventListener('click', () => { if (!completed.some(Boolean)) { showToast('Nothing to clear yet!'); return; } if (!confirm('Clear all completed tasks and start over?')) return; completed = Array(tasks.length).fill(false); save(); updateProgress(); render(); showToast('Fresh start! Your progress has been cleared.'); });
updateProgress(); render();
