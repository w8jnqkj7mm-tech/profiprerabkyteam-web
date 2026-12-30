// Orientačný katalóg pre chatového asistenta (ukážka).
// Ceny sú len tam, kde ich máme v cenníku (src/data/home.ts, PRICES). Ostatné sú "po obhliadke".
// DOPLNIŤ: finálny zoznam produktov a cien dodá firma / agentúra.
export type Product = { id: string; name: string; sub: string; price: string };
export type Category = {
  id: string;
  label: string;
  match: string[];            // kľúčové slová pre voľný text
  products: Product[];
  focus: { q: string; chips: string[] };
};

export const CATEGORIES: Category[] = [
  {
    id: 'klima', label: 'Klimatizácia', match: ['klim'],
    products: [
      { id: 'k26', name: 'Nástenná klimatizácia 2,6 kW', sub: 'spálňa, pracovňa do cca 25 m²', price: 'montáž od 350 € s DPH' },
      { id: 'k35', name: 'Nástenná klimatizácia 3,5 kW', sub: 'obývačka do cca 35 m²', price: 'montáž od 350 € s DPH' },
      { id: 'k50', name: 'Nástenná klimatizácia 5 kW', sub: 'väčší priestor do cca 50 m²', price: 'montáž od 350 € s DPH' },
      { id: 'kmulti', name: 'Multisplit na 2 miestnosti', sub: 'jedna vonkajšia jednotka', price: 'cena po obhliadke' },
    ],
    focus: { q: 'Kde bude klimatizácia nainštalovaná?', chips: ['Byt v paneláku', 'Rodinný dom', 'Kancelária alebo prevádzka'] },
  },
  {
    id: 'elektro', label: 'Elektrina', match: ['elektr', 'zásuvk', 'zasuvk', 'istič', 'istic', 'hliník', 'hlinik', 'revíz', 'reviz', 'svetl'],
    products: [
      { id: 'e1', name: 'Nové rozvody a zásuvky', sub: 'byt alebo dom', price: 'cena po obhliadke' },
      { id: 'e2', name: 'Výmena rozvádzača a ističov', sub: 'rozvádzač s ochranami', price: 'cena po obhliadke' },
      { id: 'e3', name: 'Svietidlá a osvetlenie', sub: 'montáž, podhľady, LED pásy', price: 'od 45 € za úkon' },
      { id: 'e4', name: 'Odborná prehliadka a skúška (revízia)', sub: 's protokolom', price: 'cena po obhliadke' },
    ],
    focus: { q: 'Ide o byt alebo dom a v akom stave sú dnes rozvody?', chips: ['Byt, starý hliník', 'Byt, novšie rozvody', 'Rodinný dom', 'Neviem posúdiť'] },
  },
  {
    id: 'voda', label: 'Voda', match: ['voda', 'vody', 'tečie', 'tecie', 'kvapk', 'odpad', 'vodár', 'vodar', 'batér', 'bater', 'stúpač', 'stupac', 'wc', 'bojler'],
    products: [
      { id: 'v1', name: 'Batéria a sifón', sub: 'výmena pri jednom výjazde', price: 'od 50 € výjazd + 45 € úkon' },
      { id: 'v2', name: 'WC a splachovač', sub: 'výmena alebo oprava', price: 'od 45 € za úkon' },
      { id: 'v3', name: 'Bojler alebo ohrev vody', sub: 'výmena, montáž', price: 'cena po obhliadke' },
      { id: 'v4', name: 'Rozvody vody a odpadu', sub: 'výmena rúr, stúpačky', price: 'cena po obhliadke' },
    ],
    focus: { q: 'Je to havária, kde vám voda uniká, alebo plánovaná výmena?', chips: ['Havária, tečie voda', 'Plánovaná výmena'] },
  },
  {
    id: 'kupelna', label: 'Kúpeľňa', match: ['kúpeľň', 'kupeln', 'jadro', 'sprch', 'vaň', 'van '],
    products: [
      { id: 'b1', name: 'Sprchový kút alebo vaňa', sub: 'osadenie, napojenie', price: 'cena po obhliadke' },
      { id: 'b2', name: 'Obklady a dlažba', sub: 'pokládka vrátane hydroizolácie', price: 'cena po obhliadke' },
      { id: 'b3', name: 'Kúpeľňa na kľúč', sub: 'od búrania po nábytok', price: 'cena po obhliadke' },
    ],
    focus: { q: 'Aká veľká je kúpeľňa?', chips: ['Do 4 m²', '4 až 6 m²', 'Nad 6 m²', 'Neviem'] },
  },
  {
    id: 'nabytok', label: 'Nábytok na mieru', match: ['kuchyn', 'skriň', 'skrin', 'nábytok', 'nabytok', 'stolár', 'stolar'],
    products: [
      { id: 'n1', name: 'Kuchynská linka na mieru', sub: 'návrh, výroba, montáž', price: 'predbežná cena zdarma' },
      { id: 'n2', name: 'Vstavaná skriňa', sub: 'šatník, predsieň', price: 'predbežná cena zdarma' },
      { id: 'n3', name: 'Obývacia stena alebo police', sub: 'podľa rozmerov', price: 'predbežná cena zdarma' },
    ],
    focus: { q: 'Máte už zamerané rozmery?', chips: ['Mám rozmery', 'Treba zamerať', 'Zatiaľ len nápad'] },
  },
  {
    id: 'oprava', label: 'Menšia oprava', match: ['oprav', 'drobn', 'montáž', 'montaz', 'police', 'tv'],
    products: [],
    focus: { q: 'Čo presne treba opraviť alebo namontovať?', chips: ['Zásuvka alebo vypínač', 'Batéria alebo odpad', 'Polica, TV alebo záves', 'Niečo iné'] },
  },
  {
    id: 'rekon', label: 'Celá rekonštrukcia', match: ['rekonštr', 'rekonstr', 'prerábk', 'prerabk', 'na kľúč', 'na kluc'],
    products: [],
    focus: { q: 'Čo sa rekonštruuje?', chips: ['Byt', 'Rodinný dom', 'Kancelária alebo prevádzka'] },
  },
];

export const WHAT_CHIPS = CATEGORIES.map((c) => c.label);

export function detectCategory(text: string): Category | null {
  const t = text.toLowerCase();
  return CATEGORIES.find((c) => c.label.toLowerCase() === t) || CATEGORIES.find((c) => c.match.some((m) => t.includes(m))) || null;
}
