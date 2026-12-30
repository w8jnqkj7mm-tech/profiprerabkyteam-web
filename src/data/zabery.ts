// Pohyblivé časti stránky Rekonštrukcie. Skutočné video: nahraď public/zabery/uvod.mp4 alebo tim.mp4
// (1920×1080, bez zvuku, do 5 MB) a k nemu .jpg s prvou snímkou.
export const SHOTS = [ // popis záberu a čas, kedy sa v uvod.mp4 začína
  { at: 0, name: 'Obývačka', place: 'Palisády' },
  { at: 2.8, name: 'Rozvody pred zakrytím', place: 'Ružinov' },
  { at: 6.2, name: 'Tá istá kuchyňa po dokončení', place: 'Ružinov' },
  { at: 9.6, name: 'Kúpeľňa', place: 'Bratislava' },
  { at: 13, name: 'Osvetlenie obývačky', place: 'Šamorín' },
];

export const FILM_FRAMES = 120; // public/film/001–120.webp z public/media/hero-1080.mp4, čas 1,0–16,2 s
export const PHASES = [
  { from: 0, name: 'Návrh', text: 'Zameriame skutočný stav a dohodneme dispozíciu.' },
  { from: 9, name: 'Stavba', text: 'Búranie, nové priečky a priebežný odvoz sutiny.' },
  { from: 24, name: 'Rozvody', text: 'Vodár s elektrikárom idú podľa jedného plánu. Trasy odfotíme, kým ich zakryjeme.' },
  { from: 43, name: 'Povrchy', text: 'Omietky, podlahy, obklady a dlažby.' },
  { from: 59, name: 'Nábytok', text: 'Kuchyňu a skrine zameriame až na hotovej stavbe, aby sadli.' },
  { from: 84, name: 'Odovzdanie', text: 'Prejdeme byt spolu, dorobíme drobnosti a odovzdáme kľúče.' },
];

export const PAIRS = [
  { key: 'palisady-obyvacka', name: 'Obývačka', place: 'Palisády' },
  { key: 'ruzinov-kuchyna-obyvacka', name: 'Kuchyňa a obývačka', place: 'Ružinov' },
  { key: 'ruzinov-kupelna', name: 'Kúpeľňa', place: 'Ružinov' },
  { key: 'robotnicka-kuchyna', name: 'Kuchyňa', place: 'Robotnícka' },
];
