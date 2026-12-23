// Chaque réplique exploite l'une des trois statistiques d'équipement.
window.renderBoss = function renderBoss(root, game) {
  const stats = game.stats();
  const skills = [
    { name: 'Correctif', hint: 'Frappe la faille', threat: 'Le dragon expose une faille !', icon: 10 },
    { name: 'Bouclier CI', hint: 'Pare le souffle', threat: 'Le dragon prépare son souffle !', icon: 9 },
    { name: 'Sort de test', hint: 'Dissipe la nuée', threat: 'Une nuée de bugs approche !', icon: 11 }
  ];
  let turn = 0;
  let hero = 100;
  let dragon = 120;
  const duel = document.createElement('div');
  duel.className = 'boss-duel panel';
  duel.innerHTML = `
    <div class="boss-arena">
      <div class="boss-gauges">
        <div>Oussama <span></span><progress max="100" aria-label="Vie d’Oussama"></progress></div>
        <div>Dragon <span></span><progress max="120" aria-label="Vie du dragon"></progress></div>
      </div>
      <div class="boss-actor boss-player"><img src="Images/heros.png" alt=""></div>
      <div class="boss-actor boss-enemy"><img src="Images/dragon.png" alt=""></div>
    </div>
    <div class="boss-report" role="status" aria-atomic="true">
      <div class="boss-feedback"></div>
      <div class="boss-intent"></div>
    </div>
    <div class="boss-actions">${skills.map((skill, i) => `
      <button data-skill="${i}">
        <span class="boss-icon" style="background-position:${skill.icon % 4 * 100 / 3}% 66.667%"></span>
        <span>${skill.name}<small>${skill.hint}</small></span>
      </button>`).join('')}
    </div>`;
  root.replaceChildren(duel);
  const [player, enemy] = duel.querySelectorAll('.boss-actor');
  const bars = duel.querySelectorAll('progress');
  const actions = duel.querySelector('.boss-actions');
  const intent = duel.querySelector('.boss-intent');

  function report(message) {
    [hero, dragon].forEach((hp, i) => {
      bars[i].value = hp;
      bars[i].previousElementSibling.textContent = hp + ' / ' + bars[i].max;
    });
    duel.querySelector('.boss-feedback').textContent = message;
    intent.textContent = 'Tour ' + (turn + 1) + ' · ' + skills[turn % skills.length].threat;
  }

  function strike(actor, loss, color) {
    actor.querySelector('.boss-hit')?.remove();
    const hit = document.createElement('span');
    hit.className = 'boss-hit';
    hit.setAttribute('aria-hidden', 'true');
    hit.textContent = loss ? '−' + loss : 'Paré !';
    actor.append(hit);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!loss) return;
    const bolt = document.createElement('span');
    bolt.className = 'boss-bolt';
    bolt.style.color = color;
    const fromHero = actor === enemy;
    const path = [{left: '26%', top: '59%'}, {left: '67%', top: '64%'}];
    duel.querySelector('.boss-arena').append(bolt);
    bolt.animate(fromHero ? path : path.reverse(), {
      duration: 200, easing: 'steps(12)'
    }).onfinish = () => bolt.remove();
    actor.animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(' + (actor === enemy ? 12 : -12) + 'px)', filter: 'brightness(2)' },
      { transform: 'translateX(0)' }
    ], { delay: 170, duration: 280, easing: 'steps(5)' });
  }

  function finish() {
    const won = dragon === 0;
    (won ? enemy : player).classList.add('boss-fallen');
    if (won) game.win();
    intent.textContent = won ? 'Victoire ! La couronne rejoint ton sac.' : 'Défaite… Adapte ta riposte à chaque attaque.';
    actions.innerHTML = `
      <button class="gold">${won ? 'Voir la couronne' : 'Revanche'}</button>
      <button>${won ? 'Retour à la carte' : 'Équipement'}</button>`;
    actions.firstElementChild.onclick = () => {
      if (won) return game.go('sac', 9);
      renderBoss(root, game);
      root.querySelector('[data-skill]').focus({ preventScroll: true });
    };
    actions.lastElementChild.onclick = () => game.go(won ? 'carte' : 'sac');
    actions.firstElementChild.focus({ preventScroll: true });
  }

  const buttons = actions.querySelectorAll('button');
  buttons.forEach((button, index) => {
    button.onclick = () => {
      if (!hero || !dragon) return;
      const counter = index === turn % skills.length;
      const inflicted = Math.min(dragon, counter ? 20 + stats[index] : Math.floor(stats[index] / 2));
      dragon -= inflicted;
      const taken = Math.min(hero, counter || !dragon ? 0 : 46 - Math.floor(stats[1] / 2));
      hero -= taken;
      turn++;
      strike(enemy, inflicted, ['#ffcc42', '#60ddff', '#ca68ff'][index]);
      if (dragon) strike(player, taken, '#ff445b');
      report(`${skills[index].name} · ${inflicted} dégâts infligés · ${taken} subis`);
      if (!hero || !dragon) finish();
    };
    button.onkeydown = e => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      buttons[(index + step + buttons.length) % buttons.length].focus();
    };
  });
  report('Anticipe chaque attaque pour contrer le dragon.');
};
