// Projects: add an image to assets/work and list it here to show it
const projects = {
  sudokitty: { title: 'Sudokitty', text: 'Cat Logic Puzzle: a cozy pastel game with its own tabby mascot.', cls: 'case',
    art: ['../ui/sudokitty.jpg'] },
  spider: { title: 'Spider Fighter', text: 'City Battle: comic style heroes and UI for a mobile action game.', cls: 'case',
    art: ['../ui/spider.jpg'] },
  elevator: { title: 'The Last Elevator', text: 'A dark survival horror game for mobile. Not everyone waiting is human.', cls: 'case',
    art: ['../ui/elevator.jpg'] },
  cast: { title: 'Maya, Theo and the doctor', text: 'Character design with a neutral, a happy and a confused expression for each.', cls: 'three cast',
    art: ['maya-neutral.png', 'maya-happy.png', 'maya-confused.png', 'theo-neutral.png', 'theo-happy.png', 'theo-confused.png', 'doctor-neutral.png', 'doctor-happy.png', 'doctor-confused.png'] },
  maps: { title: 'Level maps', text: 'Six worlds for a mobile game. Each path leaves room for the level buttons.', cls: 'three',
    art: ['map-snow.webp', 'map-candy.webp', 'map-farm.webp', 'map-desert.webp', 'map-beach.webp', 'map-ice.webp'] },
  jaji: { title: 'Jaji', text: 'A game character with her palette, outfit colours and the steps from line to finished art.',
    art: ['jaji.webp', 'jaji-2.webp', 'jaji-3.webp'] },
  shaman: { title: 'Nordic Shaman', text: 'Made in Procreate for a AAA game art test, from sketch to final light.',
    art: ['shaman.webp', 'shaman-process.webp', 'shaman-details.webp'] },
  rooms: { title: 'Makeover game rooms', text: 'Backgrounds for a fashion game, with clear floor space for the character.', cls: 'three',
    art: ['room-attic.webp', 'room-pink.webp', 'room-closet.webp'] },
  fantasy: { title: 'Fantasy bedroom', text: 'A room at night, lit by one lamp and a candle.', art: ['fantasy.webp'] },
  charcoal: { title: 'Abida Parveen', text: 'Fan art portrait in charcoal on scholar sheet, September 2026.', cls: 'three',
    art: ['charcoal-1.jpg', 'charcoal-2.jpg', 'charcoal-3.jpg'] },
  portraits: { title: 'Charcoal portraits', text: 'Portraits drawn by hand in charcoal.', cls: 'two',
    art: ['portrait-old-man.jpg', 'portrait-beard.jpg'] },
  paintings: { title: 'Paintings', text: 'An oil painting on canvas, and a painted sunset with a book and tree built up in 3D.', cls: 'two',
    art: ['oil-painting.jpg', 'mixed-book.jpg'] },
  sketches: { title: 'Pencil sketches', text: 'Portraits from my sketchbook.', cls: 'three',
    art: ['sketch-1.webp', 'sketch-2.webp', 'sketch-3.webp', 'sketch-4.webp', 'sketch-5.jpg'] },
  books: { title: "Children's books", text: 'Line art made in Illustrator for children to colour in.', cls: 'three line',
    art: ['book-cat.png', 'book-turtle.png', 'book-chick.png', 'book-bath.png', 'book-hedgehog.png', 'book-dolphin.png', 'book-giraffe.png', 'book-cup.png', 'book-nest.png'] }
};
const $ = id => document.getElementById(id);

const viewer = $('viewer');
document.querySelectorAll('[data-project]').forEach(card => card.addEventListener('click', () => {
  const p = projects[card.dataset.project];
  $('v-title').textContent = p.title;
  $('v-text').textContent = p.text;
  $('v-art').className = p.cls || '';
  $('v-art').replaceChildren(...p.art.map((name, i) => {
    const img = new Image();
    img.src = 'assets/work/' + name;
    img.alt = p.title + ', picture ' + (i + 1) + ' of ' + p.art.length;
    return img;
  }));
  viewer.showModal();
  viewer.scrollTop = 0;
}));
$('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });

// Before / after slider
$('slider').addEventListener('input', e => $('compare').style.setProperty('--x', e.target.value + '%'));

// Mobile menu
const btn = $('menu-btn'), menu = $('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? 'Close' : 'Menu';
};
btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });