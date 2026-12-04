# KnitTools Website — CLAUDE.md

## Project

Astro 7 -staattinen sivusto. Neulontasovelluksen (Android) landing page + kuusi ilmaista selainpohjaista työkalua (2 laskuria + 4 referenssitaulukkoa) + artikkeliosio.

## Commands

```bash
npm run dev      # Dev-serveri (localhost:4321)
npm run build    # Staattinen build → dist/
npm run preview  # Preview buildattu versio
```

## Design System

### Colors

- Nykyinen editorial-paletti: `--paper` (#F4EAD9), `--paper-2` (#EADFC9), `--ink` (#2A1E17), `--ink-soft` (#4A382C), `--terracotta` (#A05038), `--sage` (#5B8072), `--walnut` (#6B4332), `--amber` (#C2703E), `--wheat` (#C4A661).
- Stripe-derived card palette on yhä käytössä korttien väreissä: `--stripe-terracotta`, `--stripe-rust`, `--stripe-sand`, `--stripe-brown`, `--stripe-teal`.
- Legacy-tokenit `--dark`, `--cream`, `--accent`, `--avocado`, `--mustard`, `--dusty-rose` ja `--bebas-*` ovat vielä olemassa vanhempien shared-tyylien takia. Älä tulkitse niitä merkiksi vanhasta Geist/Bebas-designista.
- Ei koskaan #000000 tai #FFFFFF.

### Fonts (self-hosted woff2, `/public/fonts/`)

| Fontti | Rooli | Muuttuja |
|--------|-------|----------|
| Lalezar | Display-otsikot, editorial H1/H2, KNITTOOLS-sanamerkki | `--font-display`, `--serif` |
| General Sans 400/500/600 | Body, labels, metadata | `--font-body`, `--body-ed`, `--mono` |
| Barlow Semi Condensed 700 | Yläpalkki, napit, pillerit, pienotsikot | `--font-label` |

`BaseLayout` preloadittaa Lalezar- ja General Sans 400/600 -fontit. Teko-logofontti on poistettu: yläpalkin brändimerkki on sovelluskuvake `/images/app-icon.webp`.

### 70-luvun käsityölehden paletti (etusivu, yläpalkki, alatunniste)

- `global.css` määrittää `--rust` (= `--accent`), `--rust-deep`, `--ochre`, `--olive`, `--teal`, `--petrol`, `--rose`, `--peach`, `--night`, `--on-dark`, `--on-dark-muted`, `--paper-deep`, `--card`, `--rule`, `--muted`, `--grain` (paperin rakeisuus), `--gutter`, `--inset`, `--radius-lg`, `--content-max`.
- Etusivun omat mitat (fonttikoot, osiovälit, varjot, easing) ovat `src/styles/home.css`:n `body.home`-säännössä.

### Typography

- Landingin ja tools-indexien isot otsikot käyttävät Lalezar-pohjaista `--serif`/`--font-display`-linjaa.
- Body, napit, labelit ja metadata käyttävät General Sans -linjaa (`--font-body`, `--body-ed`, `--mono`).
- `<em>` ja `.accent` käyttävät terracotta/burnt orange -korostusta.
- `--bebas-*`-nimiset tokenit ovat legacy-nimiä ja toimivat enää jaettuina koko-/tracking-tokenina.

### Buttons

- Pääpainike (etusivun `.primary`, laskurien `.calc-btn`/`.estimate-btn`, 404-sivun `.primary-link`): ruoste tausta, vaalea teksti, Barlow Semi Condensed 700, pyöristys 0.5rem, ei isoja kirjaimia.
- Navigointilinkit ovat `PillLink.astro`-pillereitä; laskurien − ja + ovat sovelluksen nappikuvia (`/images/buttons/`).

### Removed visual systems

- `StripeRibbon.astro`, `showStripe`, `PhoneMockup.astro`, Three.js hero phone ja vanhat diagonaaliset feature-osiot eivät ole nykyisessä `src/components/`-rakenteessa.
- Stripe-nimiset värit ovat yhä korttipaletin tokeneita, eivät renderöity oikean reunan stripe-nauha.

## Routes

| Polku | Sivu |
|-------|------|
| `/` | Landing page |
| `/screens/` | Sovelluksen 13 näkymää kuvakaappauksina (`src/pages/screens.astro`) |
| `/tools/` | Tools listing page (bento grid) |
| `/tools/cast-on-calculator` | Cast On Calculator |
| `/tools/yarn-estimator` | Yarn Estimator |
| `/tools/needle-size-chart` | Needle Size Chart |
| `/tools/yarn-weight-chart` | Yarn Weight Chart |
| `/tools/knitting-abbreviations` | Knitting Abbreviations |
| `/tools/knitting-size-charts` | Knitting Size Charts |
| `/articles` | Artikkelilista |
| `/articles/[slug]` | Artikkeli |

## Tools Listing Page (`/tools/`)

`ToolsIndexPage.astro` renderöi listauksen kaikille 8 kielelle. Kortit ovat etusivun ohjekortteja (`pattern-card.css`, kuvat `src/lib/toolCards.ts`) kahdessa sarakkeessa, mobiilissa yhdessä. Aihetunniste on painettu kortin värinauhaan. Kortin paikkaluokka (`card-top-left`, `card-top-right`, `card-bl1`, `card-br1`, `card-bl2`, `card-br2`) kertoo työkalun ja `variant-*` sen värin. JSON-LD CollectionPage (6 työkalua).

## Landing Page -rakenne (nykyinen)

70-luvun käsityölehden henkinen etusivu, komponentit `src/components/home/`:

HomeHero (ruosteinen kansikehys, neulottu KNITTOOLS-sanamerkki, turkoosi ikkuna, puhelin + herovideo, tietolaatikko, hintatähti) → HomeFeatures (oliivialue, aukeavat värinauhat vaihtavat puhelimen videon, muistilaput) → lausuma (index.astro) → HomePricing (leikattavat kupongit, joiden takaa kurkistaa Freessä yksi tonttu ja Prossa tonttulauma) → HomeTrust (hoito-ohjelappu) → HomeTools (irrotettava liite, ohjekortit) → HomeFaq (turkoosi alue, sovelluksen nappi) → HomeClosing → Footer

- Tyylit: `src/styles/home.css` (ladataan vain etusivulla, `bodyClass="home"`). Perussäännöt ovat muotoa `.home :where(...)`, jotta ne ohittavat global.css:n elementtisäännöt mutta häviävät luokkasäännöille.
- Skripti: `src/scripts/home.ts` (intro, videot, tietolaatikko, nauhat, parallaksi). Intron alkuluokka `intro` lisätään inline-skriptillä ennen heroa.
- Media: `public/media/home/` (videot, kuvat, kortit, muistilaput). Sovellusnäkymät: `public/media/screens/`.
- Hinnat tulevat edelleen `RegionalPrice`-, `LaunchPriceCopy`- ja `RegionalPricingNote`-komponenteista; FAQ:n saatavuusvastaus käyttää `data-release-availability`-attribuuttia.
- **Google Play -kohta** (`GooglePlayBadge.astro`) ja latauskehotus (`AppCta.astro`) näkyvät aina, mutta sivut julkaistaan ennen sovellusta. Ennen julkaisua (`getLaunchPhase` = `prelaunch`, eli `PRICING.launchStartMs` on null) kohdassa on tumma ommeltu "Coming to Google Play" ‑lappu ilman linkkiä (ui.ts `comingToGooglePlay`); kun julkaisupäivä asetetaan pricing.ts:ään, tilalle tulee virallinen merkki. Vaihe lasketaan buildissa, ja BaseLayoutin hinnoitteluskripti vaihtaa sen selaimessa `data-release-state`-attribuutin avulla. Lappu on saman korkuinen kuin merkki (`--badge-h`), joten asettelu ei muutu. Merkki on etusivun herossa ja lopussa, alatunnisteessa kaikilla sivuilla sekä `AppCta`-korttina työkalusivuilla laskimen jälkeen ja artikkelien lopussa. Merkkikuvat `public/images/badges/google-play-badge-<kieli>.png` ovat Googlen virallisia eikä niitä saa muokata; lähdepaketti `Google Play Badges/` on gitignoressa. Play-osoite on `GOOGLE_PLAY_URL` (brand.ts), tekstit `ui.ts`:n avaimissa `getItOnGooglePlay`, `appCtaTitle` ja `appCtaText`.

**Poistettu:** Hero, Marquee, YarnPath, NineTools, FreeToolsCallout, TrustSection, PullQuote, PricingCards ja vanha HomeFaq sekä niiden GSAP-animaatiot (marquee, lankapolku, PullQuote/SplitText).

## Yläpalkki ja alatunniste

- `Navbar.astro`: paperinen välilehti vasemmassa yläkulmassa, EI kiinteä (bodyssa ei ole enää 80px yläpaddingia). Englanniksi linkit The app (`/#inside`), Pricing (`/#pricing`), Free tools ja Articles; lokalisoiduilla sivuilla työkalut, artikkelit ja kielivalitsin. Puhelimessa valikko avautuu välilehden alle.
- `Footer.astro`: tumma pyöreäkulmainen alue, nimi + kuvausrivi + "Made in Finland", sarakkeet työkalut / artikkelikategoriat / sovellus, alarivi © Finnvek ja Back to top. Logoleima on CSS-maskina vesileimana (`/logo.webp`). Yläreunalla istuu neulottu tonttu (`KNITWORK["gnome-striped"]`) omassa nollakorkeassa `.footer-perch`-rivissään, koska alatunniste leikkaa sisältönsä (`overflow: clip`). Tonttu on koottu vartalosta ja kahdesta jalasta (`gnome-body`, `gnome-leg-left/right`), ja sen nimi ja vihje (`role="img"`, `aria-label`, `title`) ovat ui.ts:n `knittedGnome` ja ohjetiedot, kun ne ovat tiedossa. Kun alatunniste tulee näkyviin, tonttu hyppää paikalleen ja heiluttaa jalkojaan noin yhdeksän sekunnin välein; hiiren alla tai napautettaessa se hypähtää ja potkii vilkkaasti. Tekstit `ui.ts`:n avaimista `footerTagline`, `madeInFinland` ja `backToTop`.

## Tool-sivujen rakenne

Hero (Lalezar H1, intro, paluulinkki → tools index) → työkalukortti (laskuri/taulukko) → latauskehotus (`AppCta`) → SEO-sisältö → FAQ (`<details>/<summary>`) → julkaisuhinnan kuponki (vain englanniksi) → Footer. Lokalisoidut tools-sivut käyttävät `LocalizedToolPage.astro`-pohjaa; englanninkieliset tool-sivut ovat edelleen omia `.astro`-sivujaan.

- **Yhteinen runko:** `src/styles/tool-page.css` (otsikko-osio, paluulinkki, lukupalsta, turkoosi FAQ sovelluksen napilla, hintakuponki sekä laskurien yhteiset kentät, − ja + ‑napit `/images/buttons/`, yksikköpilleri, laskentapainike ja Lalezar-tulos). Sen tuovat kuusi englanninkielistä työkalusivua ja `LocalizedToolPage`. Älä kopioi näitä sääntöjä sivujen omiin `<style>`-lohkoihin: scoped-säännöt ohittaisivat yhteisen tyylin.
- **Otsikko-osio** on työkalun värinen iso värialue (`.tool-hero.variant-*`), ja **työkalukortti** (`.form-card`, global.css) on sen päällä kuponkina: leikkausviiva `--cut-line` ja sakset `--scissors`. Taulukoiden otsikkorivi on työkalun värinen ja rivit vuorottelevat (`--row-bg`-muuttuja tool-page.css:ssä; sivujen taulukkosäännöt lukevat sen).
- **Värit** (`.variant-*` global.css:ssä, samat kuin etusivun ohjekorteissa): `rust` (silmukkalaskuri), `ochre` (langanmenekki), `olive` (lankavahvuudet), `teal` (puikkokoot), `rose` (kokotaulukot), `brown` (lyhenteet). `--tool` perusväri, `--tool-ink` korostus paperilla, `--tool-block`/`--tool-block-ink` värialue ja sen teksti. Älä palauta korttien värinauhaa: se näytti geneeriseltä.
- Sivujen omissa tyyleissä ovat vain työkalukohtaiset osat (taulukot, haku, välilehdet). Välilehdet ja suodattimet ovat pillereitä, otsikot Barlow-fontilla ilman isoja kirjaimia. LocalizedToolPagen `wide`-prop (oletus tosi) tekee taulukkokortista leveän; laskurisivut antavat `wide={false}`.
- **Navigointilinkit** ovat kaikilla sivuilla `PillLink.astro` (paperinen pilleri ja litteä nuolinappi; `direction="back"` paluulinkeille, `"forward"` esim. "Näytä lisää" ‑linkeille). Nuolen kuvio on global.css:n `--arrow-left`.

## Listaussivut (työkalut, artikkelit, kategoriat)

- `src/styles/listing.css`: otsikko-osio (yläotsake tarrana), kategorianavigaatio pillereinä, osiot ja artikkelikortit kategorian värisinä pyöreäkulmaisina kortteina, joiden sisäreunalla on ommel (katkoviiva) ja alarivillä päivämäärä ja nuolinappi. Kategoriasivun otsikko-osio on kategorian värinen värialue. Kategorioiden värit `src/lib/categories.ts` → `.variant-*`. Listaussivuilla ei ole yläotsakkeita ("Articles", "Kategoria"); otsikko riittää.
- **Artikkelisivu** (`ArticleLayout.astro`, kaikki kielet): otsikko-osio on kategorian värinen värialue; ylimpänä kaksi pilleriä (kaikki artikkelit ja tämän artikkelin kategoria), sitten otsikko ja tekijä- ja päiväysrivi. Leipäteksti alkaa paperilla värialueen jälkeen.
- **Artikkelien FAQ** muunnetaan buildin aikana turkoosiksi avautuvaksi FAQ:ksi (`src/lib/articleFaqPlugin.mjs`, Sätteri-markdownin hast-liitännäinen, kytketty `astro.config.mjs`:n `markdown.processor`-asetukseen). Tunnistaa otsikot "FAQ"/"Common questions" ja kysymykset lihavoituina (`**Kysymys?**` samassa tai omassa kappaleessa, tai pisteeseen päättyvä toteamus rivinvaihdolla). Markdown pysyy ennallaan. Tyyli `src/styles/faq-block.css` on yhteinen työkalusivujen FAQ:n kanssa.
- **Artikkelien taulukot** muunnetaan buildin aikana ommelluiksi korteiksi (`src/lib/articleTablePlugin.mjs`, Sätteri-markdownin hast-liitännäinen FAQ-liitännäisen rinnalla): `.article-table-card` > `.article-table-scroll` > taulukko. Otsikkorivi on artikkelin kategorian värinen (`.article-body` saa kategorian `variant-*`-luokan), rivit vuorottelevat, ja ensimmäinen sarake pysyy paikallaan vieritettäessä. Solu, joka alkaa sanalla Yes, No, Pro, Paid tai Not listed, saa sanasta tilapillerin (`.status-pill.is-yes/-paid/-no/-unknown`), ja sanan jälkeinen tarkennus siirtyy pillerin alle (`.status-note`); käännöksiä varten sanat lisätään `STATUS_WORDS`-listaan. ArticleLayoutin skripti antaa vierittyvälle osalle nimen ja kohdistuksen.
- **Ommeltu värikortti** (`.stitched-card` listing.css:ssä, nuolinappi `.card-arrow`) on yhteinen artikkelikorteille ja 404-sivun linkkikorteille.
- **About** (`about.astro`): oliivinen otsikko-osio, jossa on tekijän kuva paperireunuksella (`/images/about/emma-cut.webp`, alareuna auki) bannerin alareunaa vasten (leveällä näytöllä tekstin oikealla, puhelimessa sen alla), tarina lukupalstana ja "KnitTools started as a gift" ‑kappale nimilappuna (`.gift-note`).
- **404** (`404.astro`): yläreunassa monivärinen laattanauha (`PatternBand.astro`), sen alla iso Lalezar-"404", jonka nollana on lankakerä (`role="img"`, `aria-label="404"`), etusivun painike ja kolme ommeltua värikorttia.
- **Työkalulistaus** (`ToolsIndexPage.astro`, kaikki kielet) käyttää etusivun ohjekortteja: tyyli `src/styles/pattern-card.css`, kuvat ja viivojen paikat `src/lib/toolCards.ts`. Kortin paikkaluokka (`card-top-left` …) kertoo työkalun.

Footerin työkalulinkit tulevat `src/i18n/tools.ts`-helperistä ja artikkelikategoriat `src/i18n/articles.ts`-helperistä.

## Neulekuvat (mallitilkut ja valmiit työt)

Sivuston oikeat neuleet ovat Emman vaimon töitä. Neulojan nimeä ei näytetä missään, eikä töille ole erillistä galleriaa: kuvat ovat vain sivujen omissa kohdissa. Kun ohjeen nimi ja suunnittelija ovat tiedossa, ne näytetään kuvan alla.

- **Rekisteri** `src/lib/knitwork.ts`: `SWATCHES` (neulepintojen lähikuvat) ja `KNITWORK` (valmiit työt läpinäkyvällä taustalla). Artikkelikortin tilkku valitaan käännösavaimen mukaan (`getArticleSwatch`). Artikkelin otsikko-osion kuva (`getArticleHeaderImage`) on valmis työ, jos aiheeseen sopii sellainen (`ARTICLE_PIECES`, esimerkiksi pipot pipoartikkelissa), muuten mallitilkku. Työkalusivujen tilkku valitaan värin mukaan (`getToolSwatch`, `ToolVariant`). Ohjetiedot lisätään kuvan `pattern`-kenttään (`name`, `designer`, `url`).
- **Komponentti** `src/components/KnitPhoto.astro`: `variant="swatch"` on nuppineulalla kiinnitetty mallitilkku ja `"piece"` valmis työ. Molemmat kelluvat otsikko-osion oikeassa reunassa, ja laskuri tai taulukko alkaa niiden alta (`.tool-hero .form-card { clear: both }`). Ohjetekstit tulevat ui.ts:n avaimista `knitPattern` ja `knitDesignedBy`. `variant="tape"` on artikkelikortin yläreunan yli teipattu tilkku; `.articles-grid`:n riviväli ja yläpadding jättävät sille tilaa.
- `ArticleLayout` saa `articleKey`-propin (englanninkielinen slug) kaikilta 8 kielen artikkelisivuilta.
- **Etusivun värinauhat** (`.stripe` home.css:ssä): jokaisella nauhalla on oma geometrinen kuvionsa (ks. Geometriset kuviot). Otsikko on ommellulla nimilapulla (`.stripe-label`) ja avatun nauhan teksti tasaisella ommellulla laatalla (`.stripe-body`), molemmat nauhan värisiä. Puhelinikkunan (`.feature-stage`) tausta on tasainen tumma petrooli `--petrol` (#3A5C5E) paperin rakeisuudella (`--grain`): kansikuvan turkoosin ikkunan sukulainen, mutta erottuu neljännestä, turkoosista nauhasta. Neulepintaa ei käytetä ikkunan taustana: sekä turkoosi että harmaa neule kokeiltiin ja hylättiin. Etusivun "From the workbasket" ‑osion kuva on `KNITWORK.basket`.
- **Paperireunus**: valmiit työt (paitsi tontut) ja About-kuva ovat "leikekuvia", joissa on käsin leikatun näköinen kermanvärinen reunus. Reunus on poltettu kuvaan skriptillä `scripts/paper-cutout.py` (`python -I scripts/paper-cutout.py LÄHDE KOHDE`, henkilökuvalle `--open-bottom`), tuloskuvan nimi päättyy `-cut.webp`. Lähdekuvat ilman reunusta ovat kansiossa `media-source/` samoilla poluilla kuin `public/`:ssa; aja skripti aina niistä, ei valmiista `-cut`-kuvasta. Uusi nimi on tarpeen myös siksi, että `/media/*` on välimuistissa 30 päivää. Varjo on global.css:n `--cutout-shadow`. Mallitilkkuihin, tonttuihin ja sovellusnäkymiin reunusta ei lisätä.
- **Media** `public/media/knits/`: `swatches/` (360px neliöt), `items/`, ja `props/` (ChatGPT:llä tehdyt nuppineula ja teippi). Lähdekuvat ovat kansiossa `Downloads/KnitTools-nettisivut-kuvitus`. Neuleita ei piirretä tekoälyllä uudelleen.

## Geometriset kuviot

70-luvun kuosien henkiset kuviot sivuston omilla väreillä. Oliivia ei käytetä monivärisissä kuvioissa, ja sinistä ja keltaista ei pareta.

- **Muodot** ovat global.css:n maskitokeneita `--motif-*` (`dots`, `graded-dots`, `checker`, `arches`, `quarters`, `petals`, `ribs`, `bars`, `capsule`) sekä pystyraidoitus `--motif-lines`. Muoto on maski, ja väri tulee käyttäjältä, joten sama muoto käy mihin tahansa väriin.
- **Värialueet** (`.tool-hero`, `.cat-header-section`, `.article-header`): `::before` piirtää `.variant-*`-luokan mukaisen kuvion samaa väriä tummempana (`--area-motif`, `--area-motif-mix`, `--area-motif-size` global.css:ssä). Rust neljännesympyrät, ochre kaaret, olive levenevät raidat (kategorioissa terälehdet), teal kasvavat pallot, rose terälehdet, brown ruudukko. Näissä ei ole päällekkäistä kerrosta, koska teksti on suoraan värin päällä.
- **Etusivun nauhat** (home.css): Counter ympyrät, Pattern viewer ruudukko, Yarn kaaret, Calculators neljännesympyrät, Stats pylväät. Avatun nauhan päälle tulee raidoitettuja kapseleita (`::after`, `--motif-capsule` + `--motif-lines`, `mask-composite: intersect`), joista alla oleva kuvio näkyy. Umpinaisia multiply-sekoituksia kokeiltiin ja hylättiin sameina.
- **Monivärinen laattanauha** `src/components/PatternBand.astro`: SVG, joka arvotaan buildissa kiinteällä siemenellä. Käytössä vain 404-sivulla; etusivulla se oli liikaa nauhojen kuvioiden kanssa.
- Kuvioita ei laiteta alatunnisteeseen, FAQ-alueille eikä työkalulistauksen kortteihin.

## Animaatiot

Yksi moottori: **GSAP 3.15 + ScrollTrigger**. Poikkeus: etusivun `home.ts` käyttää selaimen omia CSS-animaatioita ja Web Animations API:a (sanamerkin neulonta), ei GSAP:ia. Älä lisää toista animaatiokirjastoa (anime.js tms.) — rinnakkaiset moottorit kirjoittaisivat samoihin `transform`/`opacity`-arvoihin. GSAP:n kaikki pluginit ovat ilmaisia (3.13+, Webflow 2025).

| Tiedosto | Vastuu |
|----------|--------|
| `src/scripts/motion.ts` | `prefersReducedMotion()` — koko sivuston ainoa reduced-motion-tarkistus. `countUp()` — laskurien tulosnumeron animaatio. `playWhenVisible()` — lisää luokan `is-waiting` ja näkyviin tultaessa `is-arrived`, joilla CSS käynnistää tonttujen saapumisen. |
| `src/scripts/revealAnimations.ts` | GSAP-koreografia: scroll-revealit ja `<details>`-akkordionit. Ladataan vain kun `enableRevealAnimations` on päällä (ei etusivulla). |

- Jokainen animaatio tarvitsee reduced-motion-polun, ja sisällön on oltava näkyvissä ilman JS:ää.
- Etusivun intro ja videoiden automaattitoisto ohitetaan reduced motion -tilassa.
- Alatunnisteen tonttu (`Footer.astro`) ja hinnoittelukuponkien tontut (`home.css`, `.coupon-gnome`) käyttävät CSS-animaatioita, jotka `playWhenVisible()` käynnistää. Reduced motion -tilassa ja ilman skriptiä tontut ovat paikallaan. Tonttujen nimi ja vihje tulevat `describeKnit()`-apurista (knitwork.ts), jossa ovat mukana ohjetiedot.

## Gotchas

- JS-luodut DOM-elementit eivät saa Astron scoped data-attribuutteja → `:global()` CSS:ssä
- Globaali `a { color: var(--accent) }` voi yliajaa komponenttilinkkien värejä
- `global.css` sisältää vielä legacy stripe/safe-padding-tokenit, mutta nykyinen layout ei renderöi stripe-nauhaa.
- `/screens/` on uusi URL, joten `seo:gate --strict` raportoi sen URL-lisäyksenä, kunnes se on tuotannossa.
- Hinnat tulevat `src/config/pricing.ts`-tiedostosta alueittain (EU €9.99 launch / €14.99 permanent). `TrustSection` ei kovakoodaa hintaa vaan käyttää `RegionalPrice`- ja `RegionalPricingNote`-komponentteja — muuta hinta vain configiin.
- Markdown-käsittelijä on Sätteri (`@astrojs/markdown-satteri`, `satteri()` astro.config.mjs:ssä). `markdown.rehypePlugins` ei toimi sen kanssa; käytä `satteri({ hastPlugins })`. Astro 7:n markdown-prosessori tekee parittomasta `"`-merkistä **avaavan** lainausmerkin (`“`). Artikkeleissa tuumamitat pitää siis kirjoittaa eksplisiittisellä sulkevalla merkillä: `40”`, ei `40"`. Skriptit `<script>`-tageissa joissa on attribuutti tarvitsevat `is:inline`, muuten `astro check` antaa astro(4000)-vihjeen.
