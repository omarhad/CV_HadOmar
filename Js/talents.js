(() => {
  // Les trois branches regroupent les six spécialités du CV imprimable.
  const skills = [
    { name: 'Full-stack', icon: 'blade', quest: 4, title: 'Ingénieur full-stack',
      text: 'Chez 74Software, je travaille sur les deux faces du même produit, du traitement des données comptables en Java à la configuration dans React.' },
    { name: 'Architecture', icon: 'tower', quest: 2,
      text: 'Pendant mon alternance, j’ai relié l’interface React à des services Node.js et à PostgreSQL pour gérer l’authentification et les sessions.' },
    { name: 'Création', icon: 'quill', quest: 5,
      text: 'J’ai conçu une application de bureau pour retrouver mes terminaux, mes sessions Claude Code, mes dépôts Git et mes coûts au même endroit.' },
    { name: 'Fiabilité', icon: 'shield', quest: 4,
      text: 'Sur un logiciel comptable historique, je corrige les incidents clients et les failles de sécurité tout en maintenant la compatibilité avec plusieurs bases de données.' },
    { name: 'Backend', icon: 'cup', quest: 4, field: 'Backend',
      text: 'Je maintiens le logiciel historique en Java 17 et PHP. Je migre aussi des modules vers la nouvelle plateforme en Java 21 et Spring Boot.' },
    { name: 'Données', icon: 'coins', quest: 2, field: 'Données',
      text: 'Chez Cycom Finances, j’ai utilisé PostgreSQL avec Prisma pour gérer les données d’authentification et de session.' },
    { name: 'Interfaces', icon: 'screen', quest: 5, field: 'Interfaces et bureau',
      text: 'Pour mon application de bureau multiplateforme, j’ai associé une interface React 19 à un cœur en Rust avec Tauri 2.' },
    { name: 'IA', icon: 'gem', quest: 4, field: 'IA générative',
      text: 'J’ai conçu 15 agents IA et 28 compétences Claude Code pour accompagner l’équipe, de l’idée aux vérifications après livraison.' },
    { name: 'DevOps', icon: 'hammer', quest: 4, field: 'DevOps et méthodes',
      text: 'Je travaille sur des pipelines GitLab qui enchaînent la compilation, les tests automatisés et la publication du logiciel.' },
    { name: 'Sécurité', icon: 'lock', quest: 3, field: 'Qualité et sécurité',
      text: 'Chez Cycom Finances, j’ai testé les applications internes avec JUnit et Selenium. Chez 74Software, je corrige aussi des vulnérabilités signalées par Fortify et AppSpider.' }
  ];

  const branches = [[1, 2, 3], [4, 5], [6, 7], [8, 9]];
  const parentOf = index => index === 0 ? 0 : branches.findIndex(children => children.includes(index));

  const palette = {
    w: '#fffbe6', y: '#ffda64', o: '#ee8d31', b: '#9e432b', r: '#fb4958',
    c: '#5af2e6', t: '#178bbf', s: '#97cdff', d: '#4954ae', v: '#a066f7',
    p: '#e7a6ff', k: '#251835', n: '#76415d'
  };
  const art = {
    blade: [
      '      wwy', '      wsy', '      wsy', '      wsy', '      wsy',
      ' y    wsy    y', ' wy   wsy   yw', '  yyyyyyyyyyy', '   ooywrryoo',
      '  yooyrrryooy', ' ob   yoy   bo', '      nbn', '      nbn', '      nbn', '      yyo', '       o'
    ],
    tower: [
      '       rrrr', '       ynrrr', '       y', '      wyw', '     ywryw',
      ' w w ysrrsy w w', ' wsw ysrrsy wsw', ' sss wwwwss sss', ' dsd wskkss dsd',
      ' wsw wsksds wsw', ' ssswwwssssssss', ' wswsssyyysswsw', ' ssdssokkkossss',
      ' wsssokkkkossds', ' ssddokkkkosdds', 'sssssyyyyyysdsdd'
    ],
    quill: [
      '           wwc', '         wwccct', '        wwccwct', '       wcccwct',
      '      wcccwct', '      cccwttt', '    wcccwtt', '    ccwwttt',
      '   wcwwtt', '   cwytt', '   wytt', '  yot', ' yo', 'y', '    oyyyyyyyyyo', '     bbbbbbbbb'
    ],
    shield: [
      '       ww', '     wyyyyw', '  wwyyvppvyyww', ' wyypvvppvvpyyo',
      ' wyvvvpwwpvvvyo', ' wyvvvwwwwvvvyo', ' wvvvwwyywwvvvo', ' ydvwwyyyywwvdo',
      '  yvvwwyywwvvo', '  yvvvwwwwvvvo', '   yvvvwwvvvo', '   yddvppvddo',
      '    yddvvddo', '     yyvvoo', '       yo'
    ],
    cup: [
      '       w', '      yw  w', '   y oy  wy', '  ow  o yo', '   o  o  o',
      ' wwwwwwwwwww', ' wynbbnnnbywyyy', ' wwwyyyyyyww  y', ' wwwwwwwwwss  o',
      '  wwwwwwwssooo', '  swwwwwsss', '   sssssss', '', ' wwwwwwwwwwwww', '  sssssssssss', '    ddddddd'
    ],
    coins: [
      '     yyyyyy', '   ywwwwwwyyy', '  ywwyyyyyyyyo', '  yywwyyyyyyoo',
      '  oyyyyyyyyooo', '  owooyyyyoybo', '  boywoooyyobb', '  ybbbbbbbbbbo',
      '  owwyyyyyyooo', '  owyoyyyoyobo', '  boyyoooyyobb', '  ybbbbbbbbbbo',
      '  owwyyyyyyooo', '  owyoyyyoyobo', '   byyoooyyob', '     bbbbbb'
    ],
    screen: [
      '', ' wwwwwwwwwwwwws', ' wsssdsssssssss', ' wkddkkkkkkkkks',
      ' wkdkkwkkkwkkks', ' wkkkwkkkkkwkks', ' wkkckkkckkkcks', ' wkkkckkkkkckks',
      ' wkkkkckkkckkks', ' wkkkkkkkkkkkks', ' ssssssssssssss', ' tttttccctttttt',
      '      sss', '     sssss', '   wwwwsssss', '   ttttttttt'
    ],
    gem: [
      '       w', '      wwc', '     wwccc  w', '   twwwwcct',
      '  tccwwccctt   c', '  tcwwsssctt', '  tcwsssssct', '  ccwswwssct',
      '  tcwswwsscd', '  tcwssssscd', '  tccsssssdd', '   tccsssdd  w',
      ' c  tccsdd', '     tccd', '      td'
    ],
    hammer: [
      '   wwww', '  wsppsw', ' wspvppsw  yyy', '  ssvvppsw yo',
      '   tsvvppswoy', '    tsvvppsw', '     tsvvppsw', '      tsvvpps',
      '      yotsvsww', '     yoobtswws', '    yoob  dss', '   yoob    d',
      '  yoob', ' yoob', ' ooob', '  bb'
    ],
    lock: [
      '      wwww', '    wwwwwwss', '    ws    ss', '    ws    sd', '    ws    sd',
      '    ss    sd', '  wyyyyyyyyyyo', '  ywpvvvvvvvpo', '  ywpvvvvvvvpo', '  ywpvvkkvvvpo',
      '  ywpvkkkkvvpo', '  ywpvvkkvvvpo', '  ywpvvkkvvvpo', '  yppvvvvvvvpo', '  oyyyyyyyyyyo', '   bbbbbbbbbb'
    ]
  };

  function sprite(icon) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.width = canvas.height = 16;
    const ctx = canvas.getContext('2d');
    art[icon].forEach((row, y) => [...row].forEach((char, x) => {
      if (char === ' ') return;
      ctx.fillStyle = palette[char];
      ctx.fillRect(x, y, 1, 1);
    }));
    return canvas;
  }

  // Les deux tracés suivent le centre des boutons dans la grille de talents.css.
  function wires(narrow) {
    const paths = skills.slice(1).map((_, i) => {
      const branch = i < 3 ? i : Math.floor((i - 3) / 2);
      const x = 100 + branch * 200;
      let d = 'M300 40 V96 H' + x + ' V140';
      if (i >= 3) {
        const second = i % 2 === 0;
        d = narrow
          ? 'M' + x + ' 140 h86 V' + (second ? 340 : 240) + ' h-86'
          : 'M' + x + ' 140 V196 h' + (second ? 50 : -50) + ' V240';
      }
      return '<path class="talent-branch-' + branch + '" data-node="' + (i + 1) + '" d="' + d + '"/>';
    });
    const type = narrow ? 'narrow' : 'wide';
    const height = narrow ? 400 : 300;
    return '<svg class="talent-lines ' + type + '" aria-hidden="true" viewBox="0 0 600 ' + height
      + '" preserveAspectRatio="none">' + paths.join('') + '</svg>';
  }

  window.renderTalents = (root, game) => {
    const fields = new Map(Array.from(document.querySelectorAll('#talents dt'), dt =>
      [dt.textContent, dt.nextElementSibling.textContent]));
    const tree = document.createElement('div');
    tree.className = 'talent-layout';
    tree.innerHTML = `
      <div class="talent-sky panel">
        <div class="talent-nodes" role="group" aria-label="Spécialités">
          ${wires(false)}${wires(true)}
        </div>
      </div>
      <div class="talent-detail panel" aria-live="polite" aria-atomic="true"></div>`;
    const nodes = tree.querySelector('.talent-nodes');
    const detail = tree.querySelector('.talent-detail');
    const buttons = skills.map((skill, i) => {
      const button = document.createElement('button');
      const branch = i < 4 ? i - 1 : Math.floor((i - 4) / 2);
      button.className = 'talent-node talent-branch-' + branch;
      button.innerHTML = '<span class="talent-rune"></span><span class="talent-name">' + skill.name + '</span>';
      button.firstChild.append(sprite(skill.icon));
      button.onclick = () => {
        select(i);
        const heading = detail.firstElementChild;
        if (heading.getBoundingClientRect().bottom > innerHeight) heading.scrollIntoView({ block: 'center' });
      };
      nodes.append(button);
      return button;
    });

    nodes.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const current = buttons.indexOf(event.target);
      const narrow = matchMedia('(max-width: 600px)').matches;
      const rows = narrow
        ? [[0], [1, 2, 3], [4, 6, 8], [5, 7, 9]]
        : [[0], [1, 2, 3], [4, 5, 6, 7, 8, 9]];
      const row = rows.find(group => group.includes(current));
      const column = row.indexOf(current);
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = row[column - 1]; break;
        case 'ArrowRight': next = row[column + 1]; break;
        case 'ArrowUp': next = narrow && row === rows[3] ? current - 1 : parentOf(current); break;
        case 'ArrowDown': next = narrow && row === rows[2] ? current + 1 : branches[current]?.[0]; break;
      }
      if (next !== undefined) {
        buttons[next].focus();
        select(next);
      }
    };

    function select(index) {
      const chosen = skills[index];
      const parent = parentOf(index);
      buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', i === index);
        button.classList.toggle('linked', i === 0 || i === parent);
      });
      nodes.querySelectorAll('svg').forEach(svg => {
        for (const path of Array.from(svg.children)) {
          const target = Number(path.dataset.node);
          const linked = target === parent || target === index;
          path.classList.toggle('linked', linked);
          if (linked) svg.append(path);
        }
      });
      const tools = chosen.field ? fields.get(chosen.field) : branches[index].map(i => skills[i].name).join(' · ');
      detail.innerHTML = `
        <div class="talent-heading">
          <div>
            <div class="talent-type">${index ? skills[parent].name : 'Classe'}</div>
            <h3>${chosen.title || chosen.field || chosen.name}</h3>
          </div>
        </div>
        <p>${chosen.text}</p>
        <div class="talent-tools">
          <div class="talent-type">${chosen.field ? 'Technologies et pratiques' : 'Branches'}</div>
          ${tools}
        </div>
        <button class="gold">${game.done(chosen.quest) ? 'Revoir la quête' : 'Voir la quête'} →</button>`;
      detail.firstElementChild.prepend(sprite(chosen.icon));
      detail.querySelector('button').onclick = () => game.go('quetes', chosen.quest);
    }

    select(4);
    root.replaceChildren(tree);
  };
})();
