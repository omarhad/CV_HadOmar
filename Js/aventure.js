// L'ordre des étapes est chronologique. Les postes et leurs dates viennent du CV imprimable.
const stages = [
  {
    place: 'Val-du-Moulin', company: 'WordPress', year: '2020', x: 17, y: 73,
    title: 'L’atelier du village',
    intro: 'Les artisans du village veulent présenter leur savoir-faire. Ouvre ton premier atelier de création de sites.',
    task: 'Les artisans veulent publier leurs articles eux-mêmes. Quel outil leur confier ?',
    answers: ['JUnit', 'WordPress', 'Docker'], correct: 1,
    hint: 'Cherche un système de gestion de contenu.',
    lesson: 'Les artisans peuvent désormais modifier leurs pages sans toucher au code.'
  },
  {
    place: 'Académie d’Azur', company: 'Simplon', year: '2021', x: 50, y: 73,
    title: 'La bibliothèque de poche',
    intro: 'La bibliothèque de l’académie doit tenir dans la poche des voyageurs. Adapte ses pages aux petits écrans.',
    task: 'Quel sort permet de lire la bibliothèque sur tous les écrans ?',
    answers: ['Une largeur fixe', 'Un zoom bloqué', 'Une mise en page adaptative'], correct: 2,
    hint: 'Le contenu doit suivre la largeur de l’écran.',
    lesson: 'Les ouvrages s’adaptent à chaque écran. La bibliothèque peut voyager.'
  },
  {
    place: 'Port des Clés', company: 'Cycom · Alternance', year: '2021', x: 82, y: 73,
    title: 'Le sceau du port',
    intro: 'Les marchands traversent plusieurs comptoirs. Trouve comment reconnaître chacun après son arrivée.',
    task: 'Que faut-il créer après la connexion pour reconnaître un marchand d’une page à l’autre ?',
    answers: ['Une session', 'Une feuille de style', 'Une sauvegarde SQL'], correct: 0,
    hint: 'Il faut conserver l’état de connexion entre deux requêtes.',
    lesson: 'Un seul passage à la porte suffit. La session accompagne le marchand.'
  },
  {
    place: 'Fort Braise', company: 'Cycom · Développeur', year: '2022', x: 84, y: 29,
    title: 'La garde des remparts',
    intro: 'La forteresse change à chaque livraison. Monte la garde pour que les anciennes portes continuent de fonctionner.',
    task: 'Quel outil peut rejouer le parcours d’un visiteur dans un navigateur ?',
    answers: ['Oracle', 'Selenium', 'Maven'], correct: 1,
    hint: 'Cherche un outil d’automatisation du navigateur.',
    lesson: 'La garde vérifie le parcours à chaque livraison et repère les régressions.'
  },
  {
    place: 'Citadelle d’Or', company: '74Software', year: '2023', x: 50, y: 26,
    title: 'Les comptes du royaume',
    intro: 'La citadelle modernise ses registres comptables. Préserve l’ancien système tout en bâtissant le nouveau.',
    task: 'Quelle pile anime la nouvelle plateforme de la citadelle ?',
    answers: ['WordPress et PHP', 'Tauri et Rust', 'Java 21 et React'], correct: 2,
    hint: 'L’assistant de configuration repose sur des composants React.',
    lesson: 'L’assistant guide les intendants en trois étapes sur la nouvelle plateforme.'
  },
  {
    place: 'Sanctuaire astral', company: 'Projets personnels', year: '2025', x: 16, y: 24,
    title: 'Le cristal des sessions',
    intro: 'Terminaux, dépôts et agents se dispersent à travers les mondes. Rassemble-les dans une même application.',
    task: 'Quel duo permet de créer cette application de bureau multiplateforme ?',
    answers: ['Tauri et Rust', 'JUnit et Selenium', 'Jira et Confluence'], correct: 0,
    hint: 'Le cœur de cette application de bureau est écrit en Rust.',
    lesson: 'Le cristal réunit les outils et les sessions dans une seule fenêtre.'
  }
];

// Objets de quêtes, équipement initial et trophée final. Une seule pièce par emplacement.
const slots = ['Main', 'Armure', 'Accessoire'];
const attributes = ['Attaque', 'Défense', 'Magie'];
const items = [
  {name:'Plume des artisans', slot:0, bonus:[4,0,3], text:'Trace les premières pages du village. Son encre donne vie aux idées des artisans.'},
  {name:'Bottes ailées', slot:1, bonus:[3,5,0], text:'Forgées à l’académie pour passer des grands écrans aux plus petits en un bond.'},
  {name:'Clé des sessions', slot:2, bonus:[0,3,5], text:'Ouvre les comptoirs du port aux marchands déjà identifiés.'},
  {name:'Écu des tests', slot:1, bonus:[0,9,0], text:'Bloque les régressions avant qu’elles ne franchissent les remparts de Fort Braise.'},
  {name:'Lame de la migration', slot:0, bonus:[10,0,0], text:'Une lame à double tranchant. Une face pour le code historique, l’autre pour la nouvelle plateforme.'},
  {name:'Cristal des agents', slot:2, bonus:[0,0,10], text:'Fait résonner les voix des agents à travers plusieurs mondes.'},
  {name:'Écharpe écarlate', slot:1, bonus:[0,3,0], text:'Une étoffe légère qui protège des vents de la vallée.'},
  {name:'Grimoire du novice', slot:0, bonus:[2,0,2], text:'Un carnet de voyage pour noter les premiers sorts de programmation.'},
  {name:'Anneau de jade', slot:2, bonus:[0,0,2], text:'Une pierre de départ qui concentre l’énergie magique.'},
  {name:'Couronne du royaume', slot:2, bonus:[5,5,10], text:'Le trophée du dragon des régressions. La vallée est à nouveau en paix.'}
];

const saveKey = 'cv-rpg-v1';
let persistent = true;
function restore() {
  const fresh = {location:0, completed:[], equipped:[7,6,8], won:false};
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(saveKey));
  } catch (error) {
    if (error.name === 'SecurityError') persistent = false;
    else if (!(error instanceof SyntaxError)) throw error;
  }
  if (!saved || !Array.isArray(saved.completed) || !Array.isArray(saved.equipped)) return fresh;
  const completed = stages.map((_, i) => i).filter(i => saved.completed.includes(i));
  const won = saved.won === true && completed.length === stages.length;
  const equipped = slots.map((_, slot) => saved.equipped.find(id =>
    Number.isInteger(id) && items[id]?.slot === slot && (id === 9 ? won : id >= 6 || completed.includes(id))
  ) ?? null);
  const location = Number.isInteger(saved.location) && stages[saved.location] ? saved.location : 0;
  return {location, completed, equipped, won};
}

const state = restore();
const done = id => state.completed.includes(id);
const unlocked = id => id === 9 ? state.won : id >= 6 || done(id);
const stats = () => attributes.map((_, i) => state.equipped.reduce((n, id) => n + (items[id]?.bonus[i] || 0), 10));
const allDone = () => state.completed.length === stages.length;
function persist() {
  if (!persistent) return;
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch (error) {
    if (!['SecurityError','QuotaExceededError'].includes(error.name)) throw error;
    persistent = false;
  }
}
