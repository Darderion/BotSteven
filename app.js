'use strict';
// Change these labels when the actual questions are ready.
const tasks = [
  { title: 'Task 1', hint: 'Enter your answer.', hash: 'fa8532b22fc03e5cb0ca7b0e1c8a418bb78c48b47f41c5a189504040aafa532e' },
  { title: 'Task 2', hint: 'Enter your answer.', hash: 'bbbd2de04475334f54bf3bf6327cda36acac1b178c1ec688900995d9631ba5a8' },
  { title: 'Task 3', hint: 'Enter your answer.', hash: '4be2e36e536816e7fe20b13274ea5a9d4879850a1218131231b723f43554cc9c' },
  { title: 'Task 4', hint: 'Enter a number greater than 10.', minimum: 10 },
  { title: 'Task 5', hint: 'Enter a number greater than 5.', minimum: 5 },
  { title: 'Task 6', hint: 'Enter your answer.', hash: 'd6cd231e5b3f9fa9b4d36262674a9169e7156987a3a7788d83e7f15909c21994' },
  { title: 'Task 7', hint: 'Enter your answer, including any punctuation or tags.', hash: '0e68fe5a667d0fe3e2bcbc92053dc9dee8efb8e793c782e1b9a5c0edacf2a81f' }
];
const storageKey = 'botsteven-completion-v1';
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
  if (task.minimum !== undefined) return Number.isFinite(Number(value)) && Number(value) > task.minimum;
  const bytes = new TextEncoder().encode(`botsteven-v1:${index + 1}:${value.toLowerCase()}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') === task.hash;
}
function render() {
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const card = document.createElement('article'); card.className = `task${completed[index] ? ' done' : ''}`;
    card.innerHTML = `<span class="task-number">${String(index+1).padStart(2,'0')} /</span><div><h3></h3><p class="hint"></p></div><form class="answer-form"><input aria-label="Answer for task ${index+1}" placeholder="Type your answer" autocomplete="off" ${completed[index] ? 'disabled' : ''}><button type="submit" ${completed[index] ? 'disabled' : ''}>${completed[index] ? 'Done ✓' : 'Check'}</button></form><div class="feedback" role="status">${completed[index] ? 'Nicely done. This one is complete.' : ''}</div>`;
    card.querySelector('h3').textContent = task.title; card.querySelector('.hint').textContent = task.hint;
    card.querySelector('form').addEventListener('submit', async event => {
      event.preventDefault(); const input = card.querySelector('input'), feedback = card.querySelector('.feedback');
      try { if (await checkAnswer(task,index,input.value)) { completed[index] = true; save(); updateProgress(); render(); const allDone = completed.every(Boolean); celebrate(allDone); showToast(allDone ? 'ALL SEVEN! You did the thing! ✨' : 'Correct! You absolutely nailed it ✨'); } else { feedback.textContent = 'Not quite! Give it another shot.'; input.setAttribute('aria-invalid','true'); } } catch (_) { feedback.textContent = 'Answer checking needs a secure connection. Open this site on GitHub Pages or localhost.'; }
    });
    list.append(card);
  });
}
document.querySelector('#clear').addEventListener('click', () => { if (!completed.some(Boolean)) { showToast('Nothing to clear yet!'); return; } if (!confirm('Clear all completed tasks and start over?')) return; completed = Array(tasks.length).fill(false); save(); updateProgress(); render(); showToast('Fresh start! Your progress has been cleared.'); });
updateProgress(); render();
