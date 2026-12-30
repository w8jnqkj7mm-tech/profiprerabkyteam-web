# Chatový asistent: zadanie pre agentúru

Na webe je teraz **ukážka** rozhovoru (`src/pages/index.astro`, sekcia „Asistent“). Je to pevný scenár bez AI, nič sa neodosiela. Ukazuje, ako sa má asistent správať a čo má vzniknúť.

## Čo má asistent robiť (ostrá verzia)
1. Viesť rozhovor ako človek: jedna otázka naraz, nadväzovať na odpoveď klienta, rozumieť voľnému textu, odpovedať na otázky mimo scenára a vrátiť sa k otázke.
2. Zistiť: čo treba urobiť (malá práca alebo rekonštrukcia, remeslo), podrobnosti, lokalitu, vyhovujúce termíny (aj viac dní), meno, telefón, e-mail, výslovný súhlas so spracovaním údajov.
3. Pred odoslaním zhrnúť a nechať klienta potvrdiť.
4. Vytvoriť objednávku a: uložiť ju do databázy (tabuľka `leads`), poslať e-mail tímu, poslať potvrdenie klientovi na e-mail, ponúknuť klientovi WhatsApp s hotovým súhrnom.

## Pravidlá
- Termín je len želanie klienta. Záväzný je až po potvrdení manažérom. Asistent termín nikdy nepotvrdzuje.
- Ceny hovorí len z cenníka na webe (`src/data/home.ts`, `PRICES`). Veľké zákazky naceňuje až po obhliadke.
- Fotky cez chat sa neprijímajú, klient ich pošle na WhatsApp +421 948 536 398.
- Tón podľa Manuálu webového dizajnu (`reference/manual`): hovoriť ako majster, žiadne výkričníky ani emoji.
- Odpoveď tímu do 4 hodín v pracovnom čase (Po–Pi 8:30–17:00).

## Technický návrh (referenčná implementácia v repozitári)
- `src/data/produkty.ts`: orientačný katalóg produktov a otázky podľa remesla (klimatizácia, elektro, voda, kúpeľňa, nábytok). Ceny doplniť podľa firmy.
- `supabase/functions/chat/index.ts`: edge funkcia, ktorá volá Claude (tool `create_order`), ukladá do `leads` a posiela e-mail cez Resend. Tajomstvá: `ANTHROPIC_API_KEY`, `RESEND_API_KEY`, `TEAM_EMAIL`, `MAIL_FROM`.
- `supabase/migrations/0002_chat_orders.sql`: doplnenie tabuľky `leads` (kanál, zhrnutie, rozhovor, stav odoslania e-mailov).
- Prepojenie vo fronte: nahradiť funkciu `reply()` v `index.astro` volaním funkcie (posiela históriu správ, dostane odpoveď a prípadne `order`).
- WhatsApp: plne automatická správa klientovi vyžaduje schválený WhatsApp Business účet. Bez neho dostane klient tlačidlo s hotovým súhrnom (`wa.me` odkaz).
- Ešte treba: ochrana proti spamu (Cloudflare Turnstile alebo limit požiadaviek), overenie domény pre e-maily, napojenie na kalendár tímu, uchovávanie rozhovorov podľa GDPR.
