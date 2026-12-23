'use strict';
const $ = selector => document.querySelector(selector);
const root = $('#screen');
const pages = {
  carte: ['Carte', 'Carte du royaume', renderMap],
  profil: ['Personnage', 'Fiche de personnage', renderProfile],
  quetes: ['Quêtes', 'Journal de quêtes', renderQuests],
  talents: ['Compétences', 'Arbre de compétences', () => window.renderTalents(root, game)],
  sac: ['Inventaire', 'Inventaire', renderBag],
  contact: ['Contact', 'Messagerie', renderContact],
  boss: ['Dragon', 'Le dragon des régressions', () => window.renderBoss(root, game)]
};
const game = {go, done, stats, win() {
  state.won = true;
  save();
  chime([392, 523, 659, 784, 1046]);
}};
let active = '';
let lastTrigger;
const sprite = id => `<span aria-hidden="true" class="sprite" style="--x:${id%4};--y:${Math.floor(id/4)}"></span>`;
const num = i => String(i+1).padStart(2, '0');
const cta = (page, label, id = '') => `<button data-page="${page}" data-id="${id}">${label}</button>`;
const menu = Object.keys(pages).slice(0,6).map((page, id) => cta(page, sprite(id) + pages[page][0]));
$('#title nav').innerHTML = menu.slice(1).join('');
$('#game nav').innerHTML = menu.join('');
const start = $('.start');
function save() {
  persist();
  updateHud();
}
function updateHud() {
  const count = state.completed.length;
  start.textContent = count || state.location ? 'Reprendre l’aventure' : 'Explorer la carte';
  $('#hud').innerHTML = `${sprite(state.won ? 15 : 1)}
    <div><div class="hud-text">Niv. ${1 + count} <span>${count * 100} / 600 XP</span></div>
    <div class="meter"><div style="width:${count*100/6}%"></div></div></div>`;
  $('#counter').textContent = (persistent ? '' : 'Sans sauvegarde · ') +
    (state.won ? 'Dragon vaincu' : 'Quêtes · ' + count + '/6');
}
updateHud();

function go(page, id) {
  if (page === 'boss' && !allDone()) return;
  if (!active) lastTrigger = document.activeElement;
  active = page;
  $('#title').hidden = true;
  $('#game').hidden = false;
  $('#game header').append($('#actions'));
  $('#page-title').textContent = pages[page][1];
  $('#game nav').querySelectorAll('button').forEach(button => {
    if (button.dataset.page === page) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  root.replaceChildren();
  pages[page][2](id);
  $('#page-title').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function home() {
  active = '';
  $('#title header').append($('#actions'));
  $('#game').hidden = true;
  $('#title').hidden = false;
  root.replaceChildren();
  lastTrigger?.focus({preventScroll:true});
  window.scrollTo(0,0);
}
$('#home').onclick = home;
document.addEventListener('keydown', event => {
  if (active && event.key === 'Escape' && !event.defaultPrevented) home();
});

// Les sons sont activés uniquement à la demande du visiteur.
let audio;
const sound = $('#sound');
sound.hidden = !window.AudioContext;
sound.onclick = () => {
  audio ??= new AudioContext();
  sound.setAttribute('aria-pressed', sound.getAttribute('aria-pressed') !== 'true');
};
function chime(notes) {
  if (!audio || sound.getAttribute('aria-pressed') !== 'true') return;
  if (audio.state === 'suspended') audio.resume();
  notes.forEach((note,i) => {
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    const time = audio.currentTime + i * .095;
    tone.type = 'triangle';
    tone.frequency.value = note;
    gain.gain.setValueAtTime(.11, time);
    gain.gain.exponentialRampToValueAtTime(.001, time + .22);
    tone.connect(gain).connect(audio.destination);
    tone.start(time);
    tone.stop(time + .23);
  });
}
document.addEventListener('click', event => {
  const button = event.target.closest('button,a');
  if (!button) return;
  if (button.id !== 'claim') chime(button === start ? [392,494,587,784] : [659]);
  const {page, id} = button.dataset;
  if (page) go(page, id ? Number(id) : undefined);
});

const bossButton = () => allDone() ?
  `<button class="gold" id="challenge" data-page="boss">${state.won ? 'Rejouer le combat' : 'Défier le dragon'} →</button>` : '';

function renderMap() {
  root.innerHTML = `<div class="world">
    <div class="atlas panel">
      <div class="island" role="group" aria-label="Choisissez un lieu sur la carte">
        ${stages.map((s,i) => `<button data-stop="${i}" style="left:${s.x}%;top:${s.y}%"
          aria-label="${s.place}, ${s.company}, ${s.year}${done(i)?', quête terminée':''}" class="pin ${done(i)?'cleared':''}">
          <span>${done(i)?'✓':num(i)}</span> <span>${s.place}</span></button>`).join('')}
        <div id="traveler"><img alt="" src="Images/heros.png"></div>
      </div>
    </div>
    <div class="panel pad info" aria-live="polite"></div>
  </div>`;
  const pins = [...root.querySelectorAll('.pin')];
  function select(index) {
    const s = stages[index];
    if (state.location !== index) {
      state.location = index;
      save();
    }
    pins.forEach((pin,i) => pin.setAttribute('aria-pressed', index === i));
    $('#traveler').style.cssText = `left:${s.x}%;top:${s.y}%`;
    $('.info').innerHTML = `
      <div class="eyebrow">${done(index) ? '✓ Quête terminée' : 'Quête ' + num(index) + ' / 06'}</div>
      <h3>${s.title}</h3>
      <div class="sub">${s.company} · ${s.year}</div>
      <p>${s.intro}</p>
      ${reward(index)}
      <button id="visit" class="${allDone()?'':'gold'}" data-page="quetes" data-id="${index}">${done(index)?'Revoir':'Ouvrir'} la quête →</button>
      ${bossButton()}`;
  }
  pins.forEach((pin,i) => {
    pin.onclick = () => select(i);
    pin.onkeydown = event => {
      const row = i < 3 ? 1 : -1;
      const to = {ArrowRight:i+row, ArrowLeft:i-row, ArrowUp:5-i, ArrowDown:5-i}[event.key];
      if (to === undefined) return;
      event.preventDefault();
      if (pins[to]) {
        pins[to].focus();
        select(to);
      }
    };
  });
  select(state.location);
}

function reward(i) {
  return `<div class="reward">${sprite(i+6)}<div>
    <div class="eyebrow">${done(i) ? 'Dans le sac' : 'Récompense'} · 100 XP</div>
    ${items[i].name}</div></div>`;
}

// Reprendre chaque description de poste du document imprimable, de la plus ancienne à la plus récente.
const missions = Array.from(document.querySelectorAll('#missions h3'), heading => {
  let text = heading.nextElementSibling;
  let html = heading.outerHTML;
  while (text && text.tagName !== 'H3') {
    html += text.outerHTML;
    text = text.nextElementSibling;
  }
  return html;
}).reverse();

function renderQuests(index = state.location) {
  const s = stages[index];
  if (state.location !== index) {
    state.location = index;
    save();
  }
  root.innerHTML = `<div class="journal">
    <div class="quest-list panel" role="group" aria-label="Expériences">
      ${stages.map((entry,i) => `<button class="${done(i)?'completed':''}" data-page="quetes" data-id="${i}" aria-pressed="${i === index}">
        ${sprite(6+i)}<span><small data-year="${entry.year}">${entry.year} · ${done(i)?'Terminée':'Quête '+num(i)}</small>${entry.company}</span>
      </button>`).join('')}
    </div>
    <div class="panel pad quest">
      <div class="eyebrow">${s.place} · ${num(index)} / 06</div>
      ${missions[index]}
      <div id="trial"></div>
    </div>
  </div>`;
  if (done(index)) return result(index);
  $('#trial').innerHTML = `<h4>${s.title}</h4>
    <p>${s.task}</p>
    <div class="answers">${s.answers.map((answer,i) =>
      `<button ${i===s.correct?'id="claim"':'data-wrong'}>${answer}</button>`).join('')}</div>
    <div id="hint" role="status" hidden></div>`;
  root.querySelectorAll('[data-wrong]').forEach(button => button.onclick = () => {
    button.classList.add('miss');
    $('#hint').hidden = false;
    $('#hint').textContent = 'Réessaie ! ' + s.hint;
    chime([294,196]);
  });
  $('#claim').onclick = () => {
    state.completed.push(index);
    save();
    chime([523,659,784,1046]);
    renderQuests(index);
    $('#continue').focus();
  };
}

function result(index) {
  const next = stages.findIndex((s,i) => !done(i));
  $('#trial').innerHTML = `<div role="status">
    <h4>✓ ${allDone() ? 'Les six quêtes sont terminées !' : 'Quête accomplie'}</h4>
    <p>${stages[index].lesson}</p>
    ${reward(index)}</div>
    <div class="row"><button id="continue" class="gold" data-page="sac" data-id="${index}">Voir l’objet</button>
      ${allDone() ? bossButton() : cta('quetes','Prochaine quête →',next)}
    </div>`;
}

function statBars() {
  return `<div class="attributes">${stats().map((n,i) => `<div class="stat">
    ${attributes[i]}<div class="meter"><div style="width:${n*4}%"></div></div>${n}</div>`).join('')}</div>`;
}
function gear() {
  return `<div class="gear">${state.equipped.map((id,i) =>
    `<button data-page="sac" data-id="${id ?? [7,6,8][i]}" title="${items[id]?.name || slots[i]}"
      aria-label="${slots[i]} · ${items[id]?.name || 'Vide'}">${id === null ? '+' : sprite(id+6)}</button>`).join('')}</div>`;
}
function renderProfile() {
  root.innerHTML = `<div class="profile">
    <div class="panel sheet">
      <div class="portrait"><img src="Images/heros.png" alt="Aventurier à l’écharpe rouge">${gear()}</div>
      <div class="sheet-stats"><div class="eyebrow">Stats de combat · Niv. ${1+state.completed.length}</div>${statBars()}</div>
    </div>
    <div class="panel pad bio">
      <div class="eyebrow">Ingénieur logiciel full-stack</div>
      <h3>Oussama Hadrami</h3>
      <div class="figures">
        <div><strong>6+</strong>ans d’expérience</div><div><strong>200+</strong>MR fusionnées</div>
        <div><strong>15</strong>agents IA</div><div><strong>28</strong>skills Claude Code</div>
      </div>
      <div class="row switches">
        <button aria-pressed="true" data-bio="profil">Parcours</button>
        <button aria-pressed="false" data-bio="etudes">Formation</button>
      </div>
      <div id="story" aria-live="polite">${$('#profil').innerHTML}</div>
    </div>
  </div>`;
  const tabs = root.querySelectorAll('[data-bio]');
  tabs.forEach(tab => tab.onclick = () => {
    tabs.forEach(button => button.setAttribute('aria-pressed', button === tab));
    $('#story').innerHTML = $('#' + tab.dataset.bio).innerHTML;
    $('#story h2')?.remove();
  });
}

function renderBag(index = state.completed.at(-1) ?? 6) {
  const item = items[index];
  const owned = unlocked(index);
  const equipped = state.equipped.includes(index);
  const old = items[state.equipped[item.slot]];
  const effect = item.bonus.map((v,i) => v ? '+' + v + ' ' + attributes[i] : '').filter(Boolean).join(' · ');
  const action = owned ? `<button id="equip" class="gold">${equipped ? 'Retirer' : 'Équiper'}</button>` :
    index < 6 ? cta('quetes','Ouvrir la quête →',index) : bossButton() || cta('carte','Explorer la carte');
  root.innerHTML = `<div class="bag">
    <div class="panel pad pack">
      <div class="eyebrow">Sac · ${items.filter((_,i) => unlocked(i)).length} / 10 objets</div>
      <div class="grid-items">
        ${items.map((entry,i) => `<button data-item="${i}" aria-pressed="${index === i}"
          aria-label="${entry.name}${unlocked(i)?'':' · À obtenir'}" title="${entry.name}"
          class="${unlocked(i) ? '' : 'locked'} ${state.equipped.includes(i) ? 'worn' : ''}">${sprite(i+6)}</button>`).join('')}
      </div>
      <div class="eyebrow">Équipement actif</div>
      <div class="loadout">${gear()}${statBars()}</div>
    </div>
    <div class="panel pad inspection" aria-live="polite">
      ${sprite(index+6)}
      <div class="eyebrow">${slots[item.slot]} · ${equipped?'Équipé':owned?'Disponible':'À obtenir'}</div>
      <h3>${item.name}</h3>
      <div class="sub">${effect}</div>
      <p>${item.text}</p>
      <small>${owned ? (equipped ? 'Bonus actifs contre le dragon.' : old ? 'Remplace ' + old.name + '.' : 'Emplacement libre.') :
        index < 6 ? 'Termine la quête de ' + stages[index].place + '.' : 'Termine les six quêtes et bats le dragon.'}</small>
      <div class="row">${action}${owned ? bossButton() : ''}</div>
    </div>
  </div>`;
  root.querySelectorAll('[data-item]').forEach(button => button.onclick = () => {
    renderBag(Number(button.dataset.item));
    root.querySelector('[data-item][aria-pressed="true"]').focus({preventScroll:true});
  });
  if (owned) $('#equip').onclick = () => {
    state.equipped[item.slot] = equipped ? null : index;
    save();
    chime(equipped ? [440,330] : [659,880]);
    renderBag(index);
    $('#equip').focus({preventScroll:true});
  };
}
function renderContact() {
  root.innerHTML = `<div class="panel mail">
    <div class="mail-art">${sprite(5)}</div>
    <div class="pad">
      <div class="eyebrow">Contact · Oussama Hadrami</div>
      <h3>Une quête à proposer ?</h3>
      <p>Écrivez-moi pour discuter d’un poste, d’une mission ou d’un projet.</p>
      ${$('#contact').innerHTML}
    </div>
  </div>`;
}
