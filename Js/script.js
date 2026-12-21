const palette = {
  w:'#fffdea', y:'#ffdc73', o:'#db8438', b:'#884334', r:'#ed4853',
  s:'#92b6eb', d:'#4d5896', p:'#9861f4', l:'#d6afff', c:'#56ece9'
};
const icons = [
  [
    '             ww','            wws','           wwsd','          wwsd',
    '         wwsd','        wwsd','       wwsd','  y   wwsd',
    '  oy wwsd','   oyyyd','    oyyo','   brboyy','  brb  ooy',
    ' yyb     o',' yo'
  ],[
    '      l','     lwl','    lwllp','  llwllpppp',' llwllpppppd',
    ' lwllppplppd','  llplpplpd','  plplpplpd','   plplppd',
    '   plplppd','    plppd','    plppd','     pld','     ppd','      d'
  ],[
    '  yyyyyyyyyyy',' ywwwwwwwwwwyo',' ywyyyyyyyyyyo',' oyyyyyyyyyyoo',
    ' bbyybbbbyyyb','   yybyyyyyyb','   yyyyyyyyyb','   yybbbyyyyb',
    '   yyyyyyrrrb','   yybbbrwyrr','   yyyyyryyrr','  ooooooorrro',
    ' ywwyyyyyrrro',' yoooyyyyrbro','  bbbbbbb  b'
  ],[
    '','', ' yyyyyyyyyyyyy',' ywwwwwwwwwwwy',' ybowwwwwwwoby',
    ' ywbowwwwwobwy',' ywwboyyyobwwy',' ywwyrrrrrywwy',' ywyorywyroywy',
    ' yyowrrrrrwoyy',' yoywwwrrwwyyoy',' yyyyyyyyyyyyy',' ooooooooooooo'
  ]
];
document.querySelectorAll('nav button').forEach((button,index)=>{
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 15;
  sprite.setAttribute('aria-hidden','true');
  const ctx = sprite.getContext('2d');
  icons[index].forEach((row,y)=>[...row].forEach((pixel,x)=>{
    if (!palette[pixel]) return;
    ctx.fillStyle = palette[pixel];
    ctx.fillRect(x,y,1,1);
  }));
  button.prepend(sprite);
});

const dialog = document.querySelector('dialog');
const sound = document.querySelector('#sound');
const next = document.querySelector('#next');
const buttons = [...document.querySelectorAll('[data-open]')];
let current = 0;
let audio;
sound.onclick = () => {
  audio ??= new AudioContext();
  sound.setAttribute('aria-pressed', sound.getAttribute('aria-pressed') !== 'true');
};
document.addEventListener('click', event => {
  if (!event.target.closest('button,a') || sound.getAttribute('aria-pressed') !== 'true') return;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  tone.type = 'triangle';
  tone.frequency.setValueAtTime(523, now);
  tone.frequency.setValueAtTime(784, now + .065);
  gain.gain.setValueAtTime(.12, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + .22);
  tone.connect(gain).connect(audio.destination);
  tone.start();
  tone.stop(now + .23);
});

function show(index) {
  current = index;
  const section = document.getElementById(buttons[index].dataset.open);
  document.getElementById('category').textContent = section.dataset.category;
  document.getElementById('titre').textContent = section.dataset.title;
  const copy = section.cloneNode(true);
  copy.querySelector('h2')?.remove();
  document.getElementById('content').replaceChildren(...copy.childNodes);
  next.textContent = buttons[index+1] ? buttons[index+1].textContent + ' →' : 'Retour au menu';
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('form button').focus();
  dialog.scrollTop = 0;
}
buttons.forEach((button,index)=>button.onclick = ()=>show(index));
next.onclick = ()=>current+1 < buttons.length ? show(current+1) : dialog.close();
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
};
