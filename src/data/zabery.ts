// Miesta pre video na stránke. Nový záber: ulož mp4 (a jpg prvej snímky) do public/zabery/
// pod rovnakým názvom. Zvislé 9:16 alebo 2:3, 8–12 s, bez zvuku, do 1,5 MB.
export const STRIPS = [
  { id: 'prerabky', name: 'Profi Prerábky', logo: '/logos/profi-prerabky-negativ.svg', text: 'Búranie, omietky, obklady, podlahy', href: '/prerabky' },
  { id: 'elektrikar', name: 'Pán Elektrikár', logo: '/logos/pan-elektrikar-lockup-negativ.svg', text: 'Rozvody, rozvádzače, svetlá, klíma', href: '/elektrikar' },
  { id: 'vodar', name: 'Pán Vodár', logo: '/logos/pan-vodar-lockup-negativ.svg', text: 'Voda, odpady, kúpeľne, kúrenie', href: '/vodar' },
  { id: 'stolarstvo', name: 'Stolárstvo Pressburg', logo: '/logos/stolarstvo-pressburg-lockup-negativ.svg', text: 'Kuchyne, skrine, nábytok na mieru', href: '/stolarstvo' },
];

// 3D film: 120 snímok z public/media/hero-1080.mp4 (čas 1,0–16,2 s). `from` = snímka, kde fáza začína.
export const FILM_FRAMES = 120;
export const PHASES = [
  { from: 0, name: 'Návrh', text: 'Zameriame skutočný stav a dohodneme dispozíciu.' },
  { from: 9, name: 'Stavba', text: 'Búranie, nové priečky a priebežný odvoz sutiny.' },
  { from: 24, name: 'Rozvody', text: 'Vodár s elektrikárom idú podľa jedného plánu. Trasy odfotíme, kým ich zakryjeme.' },
  { from: 43, name: 'Povrchy', text: 'Omietky, podlahy, obklady a dlažby.' },
  { from: 59, name: 'Nábytok', text: 'Kuchyňu a skrine zameriame až na hotovej stavbe, aby sadli.' },
  { from: 84, name: 'Odovzdanie', text: 'Prejdeme byt spolu, dorobíme drobnosti a odovzdáme kľúče.' },
];

export const TYPES = [
  { name: 'Byt', img: 'ruzinov-kuchyna-obyvacka-01', cap: 'Byt v Ružinove',
    lead: 'Najčastejšia zákazka. Panelák aj novostavba, s dočasným vysťahovaním alebo po etapách, ak v byte bývate.',
    items: ['Búranie jadra a priečok', 'Nové rozvody vody a elektriny', 'Omietky, stierky, sadrokartón', 'Obklady, dlažby a podlahy', 'Kúpeľňa a WC na kľúč', 'Kuchyňa a skrine na mieru'],
    duration: '6–12 týždňov', quote: 'do 10 pracovných dní' },
  { name: 'Dom', img: 'radiatory-03', cap: 'Nové radiátory a podlaha, Bratislava',
    lead: 'Staršie domy prinášajú prekvapenia v stenách. Preto naceňujeme po obhliadke a zmeny riešime priebežne, nie faktúrou na konci.',
    items: ['Rozvody v celom dome', 'Stúpačky a kanalizácia', 'Zateplenie a omietky', 'Kúrenie a radiátory', 'Podlahy a schodiská', 'Vstavaný nábytok'],
    duration: '3–6 mesiacov', quote: 'do 10 pracovných dní' },
  { name: 'Kancelária', img: 'hero-03', cap: 'Showroom Comfora, Bratislava',
    lead: 'Pracujeme aj po častiach, po večeroch alebo cez víkend, aby ste nemuseli zavrieť.',
    items: ['Nové priečky a dispozícia', 'Elektro a dátové rozvody', 'Osvetlenie a ovládanie', 'Podlahy a podhľady', 'Kuchynka a sociálne zázemie', 'Kancelársky nábytok na mieru'],
    duration: '4–10 týždňov', quote: 'do 10 pracovných dní' },
  { name: 'Kúpeľňa', img: 'kupelne-01', cap: 'Kúpeľňa v Bratislave',
    lead: 'Najrýchlejšia veľká zákazka. Vodár, elektrikár a obkladač idú za sebou bez prestoja.',
    items: ['Búranie starého jadra', 'Nové rozvody vody a odpadu', 'Hydroizolácia a obklady', 'Sprchový kút alebo vaňa', 'Sanita, batérie, vykurovací rebrík', 'Kúpeľňový nábytok do vlhka'],
    duration: '2–4 týždne', quote: 'do 5 pracovných dní' },
];

export const PAIRS = [
  { before: 'palisady-obyvacka-02', after: 'palisady-obyvacka-01', title: 'Obývačka, Palisády', text: 'Povrchy, podlaha, drevený obklad a skryté svetlo' },
  { before: 'ruzinov-kupelna-02', after: 'ruzinov-kupelna-01', title: 'Kúpeľňa, Ružinov', text: 'Rozvody, hydroizolácia, veľkoformátový obklad' },
  { before: 'ruzinov-kuchyna-obyvacka-02', after: 'ruzinov-kuchyna-obyvacka-01', title: 'Kuchyňa s obývačkou, Ružinov', text: 'Všetky štyri remeslá' },
  { before: 'robotnicka-kuchyna-02', after: 'robotnicka-kuchyna-01', title: 'Kuchyňa, Robotnícka', text: 'Obklady, pracovná doska, nová linka' },
  { before: 'kupelne-06', after: 'kupelne-01', title: 'Kúpeľňa, Bratislava', text: 'Búranie jadra, obklady, podsvietené zrkadlo' },
];

export const FLOW = [
  { title: 'Obhliadka', text: 'Prídeme, odmeriame skutočný stav a prejdeme, čo chcete.' },
  { title: 'Cenová ponuka', text: 'Rozpis práce aj materiálu po položkách, do 1–10 pracovných dní.' },
  { title: 'Zmluva a harmonogram', text: 'Jedna zmluva na celú stavbu. Viete, kto kedy príde.' },
  { title: 'Realizácia', text: 'Remeslá idú za sebou, nie cez seba.' },
  { title: 'Odovzdanie', text: 'Spoločná prehliadka a doriešenie drobností.' },
  { title: 'Záruka', text: 'Dva roky na práce, desať na obklady a dlažby pri splnení podmienok.' },
];
