// ui.js – Rendering, History, Badges
import { COMBO_NAMES } from './score.js';

const FACE_EMOJI = ['','⚀','⚁','⚂','⚃','⚄','⚅'];

export function renderDice(container, dice, animate=false, duringSpin=false){
  container.innerHTML = '';
  for (const d of dice){
    const el = document.createElement('div');
    el.className = 'die' + (animate ? ' spin' : '');
    el.setAttribute('role','img');
    el.setAttribute('aria-label', `Würfel zeigt ${d}`);
    el.textContent = FACE_EMOJI[d] || '•';
    container.appendChild(el);
  }
}

export function renderHistoryItem(listEl, idx, s){
  const row = document.createElement('div');
  row.className = 'hist-item';

  const left = document.createElement('div');
  left.className = 'chips';
  for (const d of s.dice){
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.textContent = FACE_EMOJI[d];
    left.appendChild(chip);
  }

  const right = document.createElement('div');
  right.innerHTML = `<span class="badge">${COMBO_NAMES[s.combo]} ${s.bonus? '+'+s.bonus : ''}</span> &nbsp; <strong>${s.total}</strong>`;

  row.appendChild(left);
  row.appendChild(right);
  listEl.appendChild(row);
}

export function flashBadge(root, text){
  const el = document.createElement('div');
  el.className = 'flash';
  el.textContent = text;
  document.body.appendChild(el);
  requestAnimationFrame(()=>{
    el.classList.add('show');
    setTimeout(()=>{
      el.classList.remove('show');
      setTimeout(()=> el.remove(), 200);
    }, 1200);
  });
}
