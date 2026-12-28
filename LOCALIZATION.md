# KnitTools | Työkalut ja artikkelit sovelluksen kaikilla kielillä

Päivitetty 28.12.2026. Projektin juuri on `C:\Dev\KnitTools-website`. Tämä tiedosto on työn seuranta ja keskustelujen välinen jatkuva suunnitelma. Aiempi `monikielinen-lokalisointi-eteneminen.md` koskee ensimmäisiä kahdeksaa kieltä.

## Jatka tästä

[Viides kielentarkistus](#viides-kielentarkistus) ja [varmennus](#viidennen-kierroksen-varmennus) valmistuivat 28.12.2026 kaikille 306 sivulle. Katso [kuuden kielen esimerkit ja lähteet](#viidennen-kierroksen-korjauksia). Kaikki 319 testiä menivät läpi. Julkaisu odottaa käyttäjän erillistä pyyntöä.

[Neljäs kielentarkistus](#neljäs-kielentarkistus) ja [varmennus](#neljännen-kierroksen-varmennus) valmistuivat 28.12.2026 kaikille 306 sivulle. Katso [kielikohtaiset esimerkit ja rajaukset](#esimerkkejä-neljänneltä-kierrokselta). Julkaisu odottaa erillistä pyyntöä.

[Kolmas kielentarkistus](#kolmas-kielentarkistus) ja [tekninen varmennus](#kolmannen-kierroksen-varmennus) on tehty kaikille 306 sivulle. Katso [korjausesimerkit ja arvion rajat](#esimerkkejä-kolmannelta-kierrokselta). Julkaisu odottaa käyttäjän erillistä pyyntöä.

[Toinen kielentarkistus](#toinen-kielentarkistus) on tehty kaikille 306 sivulle. `npm run verify:localization` läpäistiin korjausten jälkeen. Myös [selaintarkistus ja osoitevertailu](#toisen-kierroksen-tekninen-varmennus-27122026) läpäistiin. Julkaisu odottaa käyttäjän erillistä pyyntöä.

Edellisen kierroksen [sivukohtainen seuranta](#kielentarkistus-27122026) ja [varmennus](#tekninen-varmennus-27122026) ovat jäljempänä.

**Kaikki 14 kieliversiota ovat mukana paikallisessa tuotantoversiossa. Julkisella sivustolla on edelleen kahdeksan kieltä.** Japani, korea, espanja, italia, Brasilian portugali ja Portugalin portugali on valmisteltu julkaisua varten. Jokaisessa on kuusi työkalua, 38 artikkelia, kaksi listausta ja viisi kategoriaa. Viralliset Google Play -merkit on lisätty. Sovelluksen julkaisuasetukset ovat ennallaan.

Käyttäjä on pyytänyt odottamaan julkaisua. Käännöseriä ei ole jäljellä. Kuuden kielen kaikki 306 osoitetta tulevat mukaan seuraavaan tämän työpuun tuotantokoosteeseen. Ennen erikseen pyydettyä julkaisua tarkistus on `npm run verify:localization`. Julkaisun jälkeen tarkistetaan julkinen sivusto ja `npm run verify:release`. Erätaulukon merkinnät pysyvät tilassa T, kunnes julkaisu on todennettu. Ulkopuolista äidinkielistä arviota ei ole tehty.

### Copyable prompt for the next chat

```text
Read C:\Dev\KnitTools-website\AGENTS.md and LOCALIZATION.md, especially "Jatka tästä" and the latest log. Inspect the current branch and working tree. The fifth linguistic review and verification are complete for all 306 localized pages. See the latest evidence in the tracker. Follow the user's next request. All 14 languages are included in the local production build. Preserve existing work. The user explicitly asked to hold publication. Do not commit, push or deploy unless separately requested. Never open a PR. For an authorized release of the six prepared languages, rerun npm run verify:localization before deployment and follow the project release instructions. After deployment verify the live URLs and npm run verify:release before marking batches J. Keep the app release settings unchanged. Report in Finnish.
```

## Laajuus ja tilanne

- Sovelluksen 14 kieliversiota löytyvät tiedostosta [src/config/brand.ts](src/config/brand.ts) (`APP_LANGUAGES`). Vertailu tehtiin sovelluksen julkaisutyötilaan `C:\Dev\KnitTools\.worktrees\play-production\app\src\main\res\xml\locales_config.xml`. Vanhemmassa päätyökansiossa oli 12 versiota. Sovelluksen norjan bokmål `nb` vastaa sivuston avainta `no`.
- Lähtötilanteessa en, fi, de, sv, no, fr, nl ja da kattoivat samat kuusi työkalua ja 38 artikkelia. Julkisesta sivukartasta löytyivät 48 työkalua ja 304 artikkelia. Tämä tarkistus ei arvioinut vanhojen tekstien sujuvuutta.
- Kuusi uutta kieliversiota tarkoittaa 36 työkalua ja 228 artikkelia. Lisäksi tarvitaan kullekin kaksi listausta ja viisi kategoriaa. Lopullinen sisältömäärä nykyisillä aiheilla on 84 työkalua ja 532 artikkelia. Etusivun, sovelluksen ja muiden erillisten sivujen kääntäminen ei kuulu tähän työhön.
- Taulukon määrät tarkoittavat paikallisesti kirjoitettuja, myös luonnoksina olevia sisältöjä. Julkaisu on erillinen tieto. Vaihe on kesken kunnes sen tarkistus on kirjattu.

| Järjestys | Versio | Sanasto | Sivupohjat | Työkalut | Artikkelit | Kielentarkistus | Julkaisu |
|---|---|---|---|---:|---:|---|---|
| 1 | Japani `ja` | T1–T6 ja A01–A16 | paikallinen tuotantoversio | 6/6 | 38/38 | oma tarkistus T1–T6 ja A01–A16 | ei |
| 2 | Korea `ko` | T1–T6 ja A01–A16 | paikallinen tuotantoversio | 6/6 | 38/38 | oma tarkistus T1–T6 ja A01–A16 | ei |
| 3 | Espanja `es` | T1–T6 ja A01–A16 | paikallinen tuotantoversio | 6/6 | 38/38 | oma tarkistus T1–T6 ja A01–A16 | ei |
| 4 | Italia `it` | T1–T6 ja A01–A16 | paikallinen tuotantoversio | 6/6 | 38/38 | oma tarkistus T1–T6 ja A01–A16 | ei |
| 5 | Brasilian portugali `pt-BR` | T1–T6 ja A01–A16 | paikallinen tuotantoversio | 6/6 | 38/38 | oma tarkistus T1–T6 ja A01–A16 | ei |
| 6 | Portugalin portugali `pt` | T1–T6 ja A01–A16 | paikallinen tuotantoversio | 6/6 | 38/38 | oma tarkistus T1–T6 ja A01–A16 | ei |

## Toteutus kieltä kohden

1. **Paikallinen neulekieli.** Lähteinä käytetään kohdekielellä kirjoitettuja neuleohjeita, valmistajien tekniikkaoppaita ja neulojien omaa kielenkäyttöä. Kielikohtaiseen oppaaseen kirjataan lähteet, puhuttelutapa, tavalliset verbit ja ilmaukset, lyhenteet, mitat, kokojärjestelmät sekä sovelluksen vastineet. Alan sanat tarkistetaan asiayhteydessä. Portugalin versiot käsitellään erillisinä. Espanjan alueelliset vastineet merkitään tarvittaessa.
2. **Sivuston tuki.** Kieli, päiväykset, sivupohjat, navigaatio, aputekstit, työkalu- ja artikkelilistat sekä viisi kategoriaa. Työkalujen laskenta ja taulukoiden numerot säilyvät yhteisinä. Esikatselussa linkitetään vain olemassa oleviin kohteisiin. Keskeneräinen kieli ei saa tulla tuotannon sivukarttaan, kielivalitsimeen tai hakukoneiden kielilinkkeihin.
3. **Koekokonaisuus T1 ja A01.** Sama sanasto sovelluksessa, laskurissa ja artikkeleissa. Mittayksiköt ja esimerkit valitaan paikallisen käytännön mukaan. Ensin teksti luetaan pelkästään kohdekielellä neulojan työvaiheita seuraten. Sen jälkeen tarkistetaan faktat, luvut, vaihtoehdot ja poikkeukset englannista ja suomesta. Mieluiten myös äidinkielisen neulojan palaute. Merkitään erikseen, kuka tarkisti ja mitä ei tarkistettu.
4. **T2–T6 yksi työkalu kerrallaan.** Jokaisessa myös tulokset, virheet, haku, suodattimet, taulukot, usein kysytyt kysymykset ja ruudunlukijatekstit. Neulelyhenteissä erotellaan paikallinen merkintä, englanninkielinen lyhenne ja toiminta puikoilla. Mittataulukoissa kerrotaan, mitä mitataan.
5. **A02–A16 pienissä erissä.** Lähde on `src/content/articles/<translationKey>.md`, suomenkielinen pari löytyy [käännöskartasta](src/i18n/articles.ts). Jokaisen jutun oma tarkoitus, esimerkit, varaukset ja vastaukset säilyvät. Kohdekielinen otsikko, hakuotsikko, kuvaus, avainsanat ja linkit kirjoitetaan erikseen. Sisäiset linkit täydennetään molempiin suuntiin uuden kohteen valmistuessa. Sovellusta koskevat väitteet tarkistetaan toteutuksesta.
6. **Koko kielen tarkistus.** Yhteensä 6 erillistä työkalua, 38 yksilöllistä artikkeliavainta, 2 listausta ja 5 kategoriaa. Esikatselu puhelimella ja isolla näytöllä. Tarkistetaan otsikot, numerot, rivinvaihdot, valitsimet, taulukot, näppäimistö, kuvatekstit ja linkit. Selvästi kirjattu kieliarvio ja korjatut puutteet.
7. **Julkaisuvalmistelu kerrallaan.** Vasta hyväksytyt artikkelit saavat julkiset osoitteet ja vastavuoroiset kielilinkit. Nykyiset osoitteet säilyvät. Julkaisukielen testit ja sivumäärät päivitetään todellisen osoitelistan perusteella. Ennen julkaisua tarkistetaan rakennettu sivusto, canonical, hreflang, sivukartta ja sisäiset linkit projektin ohjeilla. Git-toimet ja julkaisu vaativat erillisen pyynnön.
8. **Pysyvä kattavuustarkistus.** [Artikkelijärjestelmän testi](scripts/article-system.test.mjs) vertaa `APP_LANGUAGES`-luetteloa sivuston 14 kieleen. Jokaiselta kieleltä vaaditaan samat työkalut ja artikkeliavaimet, kategoriat sekä järjestys. Testi vertaa artikkelien, artikkelilistausten ja kategorioiden osoitteita kahteen luetteloon. Alkuperäisillä kahdeksalla kielellä niitä on 352 ja kaikilla 14 kielellä yhteensä 616. [Kielivalitsimen testi](scripts/language-switcher.test.mjs) tarkistaa rakennetut sivut ja sivukartan myös listausten ja kategorioiden osalta.

## Eräluettelo

Kaikissa kielissä käytetään samoja tunnuksia. Työkalun tunniste vastaa [reittitiedostoa](src/i18n/routes.ts). Artikkelirivillä ovat englanninkieliset avaimet. Eri järjestys taulukossa ei muuta sivuston omaa `categoryOrder`-arvoa.

| Erä | Sisältö | ja | ko | es | it | pt-BR | pt |
|---|---|---|---|---|---|---|---|
| T1 | `castOnCalculator` | T | T | T | T | T | T |
| T2 | `yarnEstimator` | T | T | T | T | T | T |
| T3 | `needleSizeChart` | T | T | T | T | T | T |
| T4 | `yarnWeightChart` | T | T | T | T | T | T |
| T5 | `knittingAbbreviations` | T | T | T | T | T | T |
| T6 | `knittingSizeCharts` | T | T | T | T | T | T |
| A01 | `how-to-measure-knitting-gauge`, `gauge-swatch-step-by-step` | T | T | T | T | T | T |
| A02 | `what-is-gauge-in-knitting`, `gauge-doesnt-match` | T | T | T | T | T | T |
| A03 | `how-many-stitches-to-cast-on`, `increase-decrease-evenly` | T | T | T | T | T | T |
| A04 | `best-yarn-for-beginners`, `how-much-yarn-do-i-need`, `how-to-read-yarn-label` | T | T | T | T | T | T |
| A05 | `yarn-for-sweater`, `yarn-for-blanket` | T | T | T | T | T | T |
| A06 | `how-to-substitute-yarn`, `yarn-weight-substitution` | T | T | T | T | T | T |
| A07 | `yarn-fibers-compared`, `identify-mystery-yarn` | T | T | T | T | T | T |
| A08 | `circular-vs-straight-vs-dpn`, `knitting-needle-materials`, `needle-size-for-beginners` | T | T | T | T | T | T |
| A09 | `knit-first-scarf`, `how-to-read-knitting-pattern`, `fix-dropped-stitches` | T | T | T | T | T | T |
| A10 | `why-knitting-curls`, `join-new-ball-of-yarn`, `knitting-pattern-repeats` | T | T | T | T | T | T |
| A11 | `knitting-pattern-sizes-and-fit`, `at-the-same-time-knitting`, `how-to-block-knitting` | T | T | T | T | T | T |
| A12 | `seam-knitted-pieces`, `pick-up-stitches` | T | T | T | T | T | T |
| A13 | `how-to-knit-hat`, `how-to-knit-socks` | T | T | T | T | T | T |
| A14 | `best-knitting-apps`, `track-rows-knitting`, `organize-knitting-projects` | T | T | T | T | T | T |
| A15 | `digital-vs-physical-row-counters`, `free-knitting-calculators` | T | T | T | T | T | T |
| A16 | `essential-knitting-tools`, `track-knitting-time` | T | T | T | T | T | T |

Merkinnät ovat – (aloittamatta), K (kesken), L (kirjoitettu luonnos), T (kieliasu ja toiminta tarkistettu paikallisesti) ja J (julkaisu tarkistettu). Osittaisen erän valmiit avaimet, jäljellä oleva työ ja tarkistustapa kirjataan lokiin. T ei tarkoita ulkopuolista äidinkielistä arviota.

## Handoff rules for Codex

- Read the current project instructions, this tracker, the target guide and only the active batch. Check disk and Git before edits. If a tracker count disagrees with the files, reconcile the discrepancy before continuing. Never discard concurrent edits.
- Follow the existing shared components and data. Keep new articles in `src/content/articles/<lang>/` with `lang`, the English `translationKey`, the same category and order, and `draft: true` while under review. Do not map draft URLs in `articleTranslations`. Check actual local routes and both ends of internal links.
- Run the applicable checks in package.json. Start with `npm run test:articles`, the relevant tool tests and `npm run check`. Verify the development preview, including errors and a valid retry. Verify production isolation and existing languages with `npm run verify` for changes to shared routing, then follow the project release checks only when relevant. Record actual failures and skips. Never weaken a test to fit missing content.
- At each handoff update the summary, batch cells, latest evidence, outstanding links and the first section with the exact next action. Use this same file. Leave no temporary servers or browser tabs running.

## Viides kielentarkistus

28.12.2026. Viiva merkitsee odottavaa tarkistusta, K keskeneräistä ja X tällä kierroksella luettua ja vertailtua sisältöä. Y kattaa myös valikot, saavutettavat nimet ja kuvien tekstivastineet. V tarkoittaa kielikohtaista loppuvertailua. Tekninen varmennus kirjataan erikseen.

| Erä | Sisältö | ja | ko | es | it | pt-BR | pt |
|---|---|---|---|---|---|---|---|
| T1 | castOnCalculator | X | X | X | X | X | X |
| T2 | yarnEstimator | X | X | X | X | X | X |
| T3 | needleSizeChart | X | X | X | X | X | X |
| T4 | yarnWeightChart | X | X | X | X | X | X |
| T5 | knittingAbbreviations | X | X | X | X | X | X |
| T6 | knittingSizeCharts | X | X | X | X | X | X |
| A01 | how-to-measure-knitting-gauge | X | X | X | X | X | X |
| A01 | gauge-swatch-step-by-step | X | X | X | X | X | X |
| A02 | what-is-gauge-in-knitting | X | X | X | X | X | X |
| A02 | gauge-doesnt-match | X | X | X | X | X | X |
| A03 | how-many-stitches-to-cast-on | X | X | X | X | X | X |
| A03 | increase-decrease-evenly | X | X | X | X | X | X |
| A04 | best-yarn-for-beginners | X | X | X | X | X | X |
| A04 | how-much-yarn-do-i-need | X | X | X | X | X | X |
| A04 | how-to-read-yarn-label | X | X | X | X | X | X |
| A05 | yarn-for-sweater | X | X | X | X | X | X |
| A05 | yarn-for-blanket | X | X | X | X | X | X |
| A06 | how-to-substitute-yarn | X | X | X | X | X | X |
| A06 | yarn-weight-substitution | X | X | X | X | X | X |
| A07 | yarn-fibers-compared | X | X | X | X | X | X |
| A07 | identify-mystery-yarn | X | X | X | X | X | X |
| A08 | circular-vs-straight-vs-dpn | X | X | X | X | X | X |
| A08 | knitting-needle-materials | X | X | X | X | X | X |
| A08 | needle-size-for-beginners | X | X | X | X | X | X |
| A09 | knit-first-scarf | X | X | X | X | X | X |
| A09 | how-to-read-knitting-pattern | X | X | X | X | X | X |
| A09 | fix-dropped-stitches | X | X | X | X | X | X |
| A10 | why-knitting-curls | X | X | X | X | X | X |
| A10 | join-new-ball-of-yarn | X | X | X | X | X | X |
| A10 | knitting-pattern-repeats | X | X | X | X | X | X |
| A11 | knitting-pattern-sizes-and-fit | X | X | X | X | X | X |
| A11 | at-the-same-time-knitting | X | X | X | X | X | X |
| A11 | how-to-block-knitting | X | X | X | X | X | X |
| A12 | seam-knitted-pieces | X | X | X | X | X | X |
| A12 | pick-up-stitches | X | X | X | X | X | X |
| A13 | how-to-knit-hat | X | X | X | X | X | X |
| A13 | how-to-knit-socks | X | X | X | X | X | X |
| A14 | best-knitting-apps | X | X | X | X | X | X |
| A14 | track-rows-knitting | X | X | X | X | X | X |
| A14 | organize-knitting-projects | X | X | X | X | X | X |
| A15 | digital-vs-physical-row-counters | X | X | X | X | X | X |
| A15 | free-knitting-calculators | X | X | X | X | X | X |
| A16 | essential-knitting-tools | X | X | X | X | X | X |
| A16 | track-knitting-time | X | X | X | X | X | X |
| L | toolsIndex | X | X | X | X | X | X |
| L | articlesIndex | X | X | X | X | X | X |
| K | gauge-calculations | X | X | X | X | X | X |
| K | yarn | X | X | X | X | X | X |
| K | needles | X | X | X | X | X | X |
| K | techniques | X | X | X | X | X | X |
| K | app-tools | X | X | X | X | X | X |
| Y | Yhteiset tekstit ja kuvat | X | X | X | X | X | X |
| V | Koko kielen yhtenäisyys | X | X | X | X | X | X |

### Viidennen kierroksen loki
- Lähtötilanne tarkistettu haarassa `codex/play-aluehinnat`. Paikallisessa sivukartassa oli 717 osoitetta. Vertailuun tallennettiin 228 artikkelin polut, avaimet, kielet, päivät, järjestys, kategoriat, linkkikohteet ja luvut. Kolme Codex-agenttia käsittelee artikkelit kielipareittain (ja ja it, ko ja es sekä pt-BR ja pt). Työkalut, hakemistot, kategoriat, jaetut tekstit ja tekniset tarkistukset käsitellään keskitetysti.
- T1 ja työkaluhakemistot on luettu kaikilla kielillä ja tarkistettu englannista ja suomesta. Erotettiin silmukkamäärän pyöristys ja mallikerta. Suljettu 2×2-joustin toistaa neljän silmukan jaksoa. Jos tulos on 46, vaihtoehdot ovat 44 ja 48. Tasossa tarkistetaan erikseen reunasilmukat. Japaniksi täsmennettiin, missä neuloksessa tiheys mitataan. Lähteitä [Gosyo](https://www.gosyo.co.jp/officialamizu/225aw/1349-ac.pdf#page=1), [korean kahden silmukan joustin](https://www.knytstudio.com/ko/tools/cast-on-calculator), [Labores y Punto](https://www.laboresypunto.es/dos-agujas/tejer-ropa-complementos/tejer-gorro-punto-elastico-2x2-dos-agujas), [RityWool](https://ritywool.it/come-fare-il-punto-costa-1-1-e-2-2-ai-ferri/), [Bazar Horizonte](https://blog.bazarhorizonte.com.br/2016/07/28/gorro-basico-fio-da-fazenda-merino-worsted/) ja [Rosários 4](https://rosarios4.com/wp-content/uploads/2021/04/Tutorial_285_Maresia_PT-V3.pdf#page=2). JA ja IT A01–A03 valmiit. Tarkennettiin muun muassa uuden silmukan siirtoa kaapeliluonnissa ja portugalilaistyylisen neulonnan langanohjainta.
- T2 kaikilla kielillä. Luettu valinnat, puuttuvien esimerkkien tekstit, tulosotsikot, mitat ja 19 mallin neuloskuvaukset. [Garter Ridge Cowl](https://www.purlsoho.com/create/2023/09/27/garter-ridge-cowl/) saa kohoraidat yksittäisistä nurjista kerroksista sileän neuleen lomassa. [Double Seed Stitch Blanket](https://www.purlsoho.com/create/2013/01/27/double-seed-stitch-blanket/) vuorottelee oikeaa ja nurjaa silmukkaa ja vaihtaa järjestystä kahden kerroksen välein. Nimi voi tarkoittaa myös toisenlaista neulosta. Vertailussa [Knitcastle](https://knitcastle.co.kr/article/%EA%B8%B0%EC%B4%88%EC%9E%90%EB%A3%8C%EC%8B%A4/5/12053/), [Labores y Punto](https://www.laboresypunto.es/dos-agujas/muestras-de-puntos/tejer-punto-de-arroz-doble-punto-de-trigo-dos-agujas), [DROPS](https://www.garnstudio.com/video.php?id=317&lang=es), [RityWool](https://ritywool.it/come-fare-il-punto-grana-di-riso-doppia-ai-ferri/), [Bianca Schultz](https://www.biancaschultz.com.br/2017/12/ponto-arroz-duplo-trico.html) ja [Rosários 4](https://rosarios4.com/ponto-tricot-arroz-irlandes/). A01–A03 kaikilla, lisäksi A04 koreaksi ja espanjaksi. Täsmennetty kaapeliluonnin aloitusta sekä lisäysten ja kavennusten ryhmittelyä.
- T3 ja T4. Kunkin kielen 39 puikkoriviä (195 solua) vastaavat yksiköiden ja merkintätavan eroja lukuun ottamatta englannin ja suomen taulukoita. Tarkennettu mittauskohta ja esimerkkejä valmistajakohtaisista eroista ([Clover](https://clover.co.jp/products/54258), [KnitPro](https://www.knitpro.eu/en/blog/knitting-needle-sizes), [ChiaoGoo](https://www.chiaogoo.com/wp-content/uploads/2018/05/2018-ChiaoGoo-catalog.pdf#page=5)). Silmukkatiheyden mittausväli on neljä tuumaa eli 10,16 cm. WPI tarkoittaa lankakierroksia yhdellä tuumalla ennen neulomista. [WPI-ohjeen](https://www.craftyarncouncil.com/standards/how-measure-wraps-inch-wpi) kahdeksan luokkaa erotettiin edelleen [uudemmasta yhdeksän luokan taulukosta](https://www.craftyarncouncil.com/standards/yarn-weight-system). Laskentaa ei muutettu. JA, IT ja molemmat portugalit A04–A07 luettu ja vertailtu. Portugalissa vyyhti keritään ilmauksella [dobar uma meada](https://www.infopedia.pt/dicionarios/lingua-portuguesa/dobar).
- KO ja ES A05–A10 sekä JA ja IT A08–A10. Irrallisen kaapelin pituus ja kootun pyöröpuikon kokonaispituus erotettiin ([바늘포스트](https://post.banul.co.kr/m_view.php?it_idx=56), [ChiaoGoo](https://www.chiaogoo.com/faqs/)). Selvennettiin pudonneen silmukan nostamista [espanjaksi](https://www.guiaparatejerbien.com/2008/07/cuando-se-escapa-un-punto.html) ja [italiaksi](https://ritywool.it/come-riprendere-una-maglia-caduta-a-rovescio/), langan yhdistämistä ja sisäkkäisiä mallikertoja. Japaniksi oikeiden ja nurjien ruutukuvio on [市松模様](https://knittingjapan.blogspot.com/2019/09/2-checkerboard-knit-stitch-knitting.html).
- T5 kaikilla kielillä, 54 lyhennettä kussakin. Tavallisessa oikeassa tai nurjassa silmukassa vanha silmukka päästetään vasemmalta puikolta uuden silmukan vetämisen jälkeen. Lisäyksessä kfb tai pfb alkuperäinen silmukka jätetään odottamaan toista neulomista. Lähteitä [ものつく](https://mono29.jp/articles/knit-front-and-back-one-stitch-increase), [DMC](https://www.dmc.com/JP/ja/technique-knitting-abbreviations), [겉뜨기 ja 안뜨기](https://cozynitty.com/guide/cSEp73-GqnQ), [Barcelona Knits](https://www.barcelonaknits.com/wp-content/uploads/2025/11/bosque-mediterraneo-chal-patron-punto-Juana-Roman-Andoliando-ESPANOL.pdf#page=9), [DROPS IT](https://www.garnstudio.com/lesson.php?cid=4&id=2), [Eu Amo Tricô](https://blogbyday.euamotrico.com.br/2026/01/ponto-meia-no-trico-como-fazer-e-como.html) ja [Filipa Carneiro](https://rosarios4.com/wp-content/uploads/2025/06/Tutorial_Rosarios4_FilipaCarneiro_ESTRELA_xaile_PT_parte1.pdf#page=3). Portugalissa MB on myös [borboto](https://rosarios4.com/wp-content/uploads/2020/04/tutorial_153_almofada_cardigan_rosarios4.pdf#page=2) ([toinen ohje](https://www.garnstudio.com/pattern.php?cid=28&id=2967)). Brasiliassa säilyi bolinha.
- T6 kaikilla kielillä. Kymmenen taulukon jokaisessa 297 kohdassa on sama mittapari tai sama puuttuvan arvon paikka kuin englanniksi ja suomeksi. [CYC:n ohje](https://www.craftyarncouncil.com/standards/body-sizing) erottaa kainalosta ranteeseen hieman koukistetulla kädellä otettavan mitan ja niskasta olkapään kautta ranteeseen suoralla kädellä otettavan mitan. Viiteen versioon palautettiin negatiivisen väljyyden nimi ja pestyn ja kuivuneen mallitilkun merkitys. Vrt. [Clover](https://clover.co.jp/knit2/recipe/2020_mag_05_asweatercap.pdf#page=1), [한국 손뜨개 교재](https://www.knitteracademy.kr/wp-content/uploads/2025/07/손뜨개마스터-6강-탑다운배색스웨터-교재.pdf#page=12), [Tejer en inglés](https://tejereningles.es/elegir-talla/), [Emma Fassio](https://www.emmafassio.com/products/schema-maglia-ai-ferri-gioiosa-top), [Círculo](https://www.circulo.com.br/post/trico-topdown-aprenda-a-personalizar) ja [Campesina](https://rosarios4.com/wp-content/uploads/2024/10/Tutorial_Rosarios4_campesina_408_PT_tam_7.pdf#page=3). Molemmat portugalit A08–A11 sekä KO ja ES A11–A12 tehty. Tarkennettu muun muassa, mistä kerrosten laskeminen alkaa ja missä suhteessa silmukoita poimitaan.
- Hakemistot, kategoriat ja yhteiset tekstit tarkistettu. Kaikilla kielillä tarkistettiin 38 kortin otsikot, kuvaukset, päiväykset, viiden kategorian hakutiedot, valikot, toimintokehotukset, lisälinkkien kappalemäärät, kuvat sekä ohjainten nimet. Korjattiin muun muassa koreankielisen puikkokategorian heti perään toistuva kysymys ja erotettiin tasona ja suljettuna neulottavat kerrokset laskurin esittelyssä. JA ja IT A11–A13 valmiit. Tarkistettu erityisesti kaavion mitoitus ja kavennuskerrosten laskenta ([Moorit](https://moorit.jp/blogs/lesson/006), [Emma Fassio](https://www.emmafassio.com/collections/schemi-maglia/products/schema-maglia-ai-ferri-trilly-socks)).
- PT ja PT-BR A12–A14 sekä KO ja ES A13–A14 luettu ja vertailtu. Reunaketjun yksi lenkki voi vastata kahta kerrosta ([BR](https://www.euamobiscuit.com.br/trico/Manual_pontos_tricot.pdf#page=15), [PT](https://rosarios4.com/wp-content/uploads/2018/11/Tutorial_Balada_Rosarios4_214_PT_V2_2021.pdf#page=5)). Sukan kärjen pituuteen lasketaan myös välikerrokset. Tarkistettu sovelluksessa käytettyjä painikkeiden nimiä. Ensimmäiset artikkeli-, laskuri-, lankamalli- ja ulkoasutestit läpäisty (16, 24, 35, 176). Kehityspalvelimella kuusi luontilaskuria näyttivät paikallisen virheen ja korjatun syötteen jälkeen 44 ja tuumina 60 silmukkaa. Palvelin ja selain suljettiin.
- PT-BR ja PT A15–A16. Portugalissa puikkoon kiinnitettävä laskuri voi olla [conta-voltas](https://www.retrosariafiosdarte.pt/product/conta-voltas-tricot-cose). Brasilian [meadeira ja enovelador](https://blog.fiosdafazenda.com.br/aprenda-a-desfazer-sua-meada/) ja Portugalin [dobadoira](https://casadaedrosa.pt/objetos-em-desuso/dobadoira/) erotettiin käyttötarkoituksen mukaan. Kaikkien 76 artikkelin lopputarkistuksessa säilyivät alkuperäiset luvut, taulukkorivit ja 614 linkkikohdetta.
- Kaikki 228 artikkelia luettu ja vertailtu. JA, IT, KO ja ES A14–A16. Erotettu kokonaisen ympärysmitan syöttötapa, lankakohtainen pituus, kerroslaskurin toiminnot ja työhön kuluva aika. Laitesanastoa vertailtiin valmistajien ohjeisiin ja alan liikkeisiin ([Clover](https://clover.co.jp/products/55750), [KnitPro Swift](https://www.lavoroamaglia.it/negozio/knitpro-swift-skein-winder/), [gomitolatore](https://www.lanaonline.it/telai-maglia/knitpro-gomitolatore-filati)). Loppuvertailussa tarkistetaan vielä eri sivujen termien vastaavuus.
- Kielikohtaiset loppuvertailut tehty. Verrattiin muun muassa työkalun syötekenttien ja artikkelien nimityksiä, silmukka- ja kerrostiheyttä, helmeneuleen eri muotoja, tasossa ja suljettuna neulomista, kerroslaskurin painikkeitä, kummankin portugalin omaa sanastoa ja ohjeissa käytettyjä lyhenteitä. Taulukon 318 tarkistuskohtaa sisältävät 306 sivua sekä kuuden kielen yhteiset tekstit ja loppuvertailut. Ensimmäinen tekninen ajo läpäistiin. Viimeisten sanamuotojen jälkeen uusittu tarkistus läpäistiin myös.

### Viidennen kierroksen korjauksia

| Kieli ja opas | Esimerkki ennen ja jälkeen | Peruste ja rajaus |
|---|---|---|
| [Japani](JAPANESE_TRANSLATION_GUIDE.md) | [Reunojen rullautuminen](src/content/articles/ja/meriyasu-ami-ga-marumaru.md), かご編み → 市松模様 | Oikeista ja nurjista ruuduista syntyy tässä shakkiruutukuvio. [Knitting Japan](https://knittingjapan.blogspot.com/2019/09/2-checkerboard-knit-stitch-knitting.html) ja [ハンドメイド](https://handmeid.tokyo/bouami-simple-pattern-knitting/). Pinnan nimitys riippuu kuvion rakenteesta. Englanninkielistä mallinimeä ei käytetä yksin työohjeena. |
| [Korea](KOREAN_TRANSLATION_GUIDE.md) | [Kavennukset](src/content/articles/ko/ko-neullim-jurim.md), 95코에서 10코를 줄이면 나머지가 5예요 → 95코를 10구간으로 나눠요. 한 구간에 9코씩 나누면 5코가 남으니 9코 구간과 10코 구간을 번갈아 떠요. | Viisi on jakolaskun jakojäännös. Viisi 9 ja viisi 10 silmukan ryhmää käyvät läpi kaikki 95 silmukkaa. Jokaisessa kavennetaan yksi ja jäljelle jää 85. Vrt. [laskutapa](https://knotchapp.com/ko/decrease-evenly-across-row/) ja [KnytStudio](https://www.knytstudio.com/ko/tools/increase-decrease-evenly-calculator). Kädentiestä käytetään sekä 진동 että 암홀 ([Applepie Top](https://www.ravelry.com/patterns/library/applepie-top-my-size), [Alice Pullover](https://www.ravelry.com/patterns/library/alice-pullover-my-size)). |
| [Espanja](SPANISH_TRANSLATION_GUIDE.md) | [Sukan kantapään kiila](src/content/articles/es/tejer-calcetines.md), Cuña → Cuña o escudete | Kiilan sijainti ja muotoilu riippuvat sukan rakenteesta. Kaksi yleistä nimitystä auttaa seuraamaan eri suunnittelijoita. [Calcetines miércoles](https://www.ravelry.com/patterns/library/calcetines-miercoles) ja [French Braid](https://aprendeatejer.com/product/calcetines-french-braid/). Myös pasada, hilera ja vuelta vaihtelevat alueittain. [Kaapeliluonnin](https://blog.weareknitters.es/puntos-tejer/montar-puntos-cable-cast/) aloitus täsmennettiin. |
| [Italia](ITALIAN_TRANSLATION_GUIDE.md) | [Portugalilainen neulonta](src/content/articles/it/campione-e-tensione.md), attraverso uno spillo sul petto → nel gancio di una spilla appuntata al petto | Lanka ohjataan vaatteeseen kiinnitetyn rintaneulan koukkuun. [Mitto Studio](https://www.mittostudio.com/it/lane/alfinete-tricot-portuguesa) ja [Retrosaria Fios d’Arte](https://www.retrosariafiosdarte.pt/product/alfinete-de-peito-para-tricot-a-portuguesa). Kaikki eivät käytä pidikettä. Langan voi ohjata myös niskan takaa. |
| [Brasilian portugali](BRAZILIAN_PORTUGUESE_TRANSLATION_GUIDE.md) | [Kaapeliluonti](src/content/articles/pt-BR/quantos-pontos-montar.md), Para formar cada novo ponto → Se começar com um nó corrediço, faça o segundo ponto como na montagem tricotada. A partir do terceiro, … | Aloitussolmukasta lähdettäessä vasta kolmas silmukka luodaan kahden edellisen välistä. [Tear de Retalhos](https://www.tearderetalhos.com/2016/10/montagem-inglesa-da-base-de-pontos-na-agulha-de-trico-cable-cast-on.html) ja [työvaiheet](https://stitchesnscraps.com/tutorial-cable-cast-on/). Nimi montagem à inglesa voi vaihdella, joten myös englanninkielinen nimi ja työvaiheet säilytettiin. |
| [Portugalin portugali](EUROPEAN_PORTUGUESE_TRANSLATION_GUIDE.md) | [Vyyhdin keriminen](src/content/articles/pt/fio-para-comecar.md), enrolar uma meada → dobar uma meada | [Infopédia](https://www.infopedia.pt/dicionarios/lingua-portuguesa/dobar) ja [Quinta Pedagógica de Lisboa](https://quintapedagogica.lisboa.pt/sobre-nos/noticias/detalhe/chegou-o-dia-da-tosquia-das-ovelhas) käyttävät tätä verbiä vyyhdin kerimisestä kerälle. Sanalla borboto voidaan tarkoittaa myös nyppyyntymistä. Silmukkaohjeessa lisäselitys bolinha em relevo selventää tarkoitusta. |

Tarkistajat olivat tekoälyagentteja. Tekstit luettiin ensin kohdekielellä ja vasta sitten verrattiin englannin- ja suomenkielisiin versioihin. Lähteet tukevat termejä ja työvaiheita. Ne eivät todista jokaista virkettä äidinkieliselle luontevaksi. Ohjeita ei koeneulottu eikä tarkistukseen osallistunut äidinkielistä ihmislukijaa.

### Viidennen kierroksen varmennus

- Lopullinen `npm run verify:localization` ajettiin 28.12.2026 kaikkien lähdemuutosten jälkeen. Astro tarkisti 189 tiedostoa ilman virheitä tai varoituksia ja antoi kaksi vihjettä. ESLint ja projektin Prettier-tarkistus menivät läpi. Kaikki 319 testiä läpäistiin, yhtään ei ohitettu. Artikkelit 16, luontilaskuri 24, langanmenekki 35, ulkoasu ja taulukot 176, kielivalitsin 7, hinnoittelu 7, tietoturva 24 ja hakukoneet 30. Erillisessä oppaiden muotoiluvertailussa havaittiin ennestään tasaamattomia sanastotaulukoita. Näiden välilyönnit jätettiin ennalleen.
- [SEO-raportti](reports/seo-localization-gate.md) ja [osoitevertailu](reports/url-parity-audit.md). Paikallisessa tarkastuksessa 718 HTML-sivua, julkisessa 411 sivua, kummassakin 0 virhettä ja 0 varoitusta. Kaikki 411 julkista osoitetta mukana. Täsmälleen 306 lisäosoitetta kuudella kielellä, 51 kussakin. Paikallisen sivukartan kaikki 717 osoitetta täsmäsivät myös ennen tätä tarkistusta talletettuun joukkoon.
- Lähdevertailu kattoi kaikki 228 artikkelia. Tiedostopolut, käännösavaimet, kielet, kategoriat, järjestys, luonnostila, päiväykset ja artikkelikohtaiset linkkikohteet säilyivät. Linkkejä on yhteensä 1 968. Alkuperäisten numeroiden esiintymismäärät eivät vähentyneet yhdessäkään artikkelissa. 18 artikkelissa lisättyjen 27 numeromerkinnän tarkoitus tarkistettiin. Ne kertovat esimerkiksi mittausvälin, lähtökoon tai aiemmin sanallisesti kuvatun välivaiheen, kuten pipon 104 silmukan jaon kahdeksaan 13 silmukan ryhmään. Laskentaa ei muutettu.
- Playwright ja Chrome 159 paikallisessa tuotantokoosteessa. Kaikki 306 sivua tarkistettiin 320 ja 1 366 pikselin levyisinä. Lopullisesta koosteesta uusittiin molemmat leveydet kaikilla 107 sivulla, joiden HTML-tiedoston tarkiste vaihtui. Tarkistettiin pääotsikko, kieli, otsikko ja hakukuvaus, ensisijainen osoite, kielilinkkien vastaavuus, valikkolinkit, kuvien tekstivastineiden ja syötekenttien nimien olemassaolo sekä tekstien ja sivun leveys myös vastaukset auki. Valikon ja kielivalitsimen näppäimistökäyttö tarkistettiin kaikilla 12 hakemistosivulla. Ei havaittuja ylivuotoja, puuttuvia nimiä tai selainvirheitä. Japanin ja italian mallikertaohjeiden kaksoistähdet ovat tarkoituksellisia esimerkkejä. WPI-laskurin skriptissä esiintyvä NaN ei ollut näkyvää tekstiä.
- Kaikilla 36 työkalusivulla kokeiltiin toimintoja. Luontilaskuri virheestä kahteen onnistuneeseen tulokseen. Langanmenekissä 19 mallia, 133 kokovaihtoehtoa ja kaksi yksikköä kieltä kohden. Kaikki 1 596 tulosta, kuvaukset ja lähdelinkit täsmäsivät lähtöaineistoon. Myös kaksi puuttuvaa mallityyppiä ja uusi valinta toimivat. Puikkohaku testattiin kaikilla taulukon mm-, US-, UK- ja JP-arvoilla. Lankavahvuushaku kattoi kahdeksan luokkaa sekä WPI:n virhe-, väli-, yksittäis- ja moniosumat. Kaikki 54 lyhennettä, suodattimet sekä kohdekielinen haku toimivat. Kokotaulukoiden välilehdet, mobiilivalinnat ja kumpikin mittayksikkö tarkistettiin kaikissa kymmenessä taulukossa. Samat kuusi vahvistamatonta mittaa säilyvät kussakin kielessä, koska lähteiden ristiriidat eivät ole ratkenneet.
- Selaintarkistus perustui automaattisiin toimintoihin ja selaimen mittauksiin. Ulkoasua ei verrattu kuvakaappauksista eikä oikeaa ruudunlukijaa käytetty. Testiselaimissa oli suljettaessa nolla avointa sivua. Tarkistettiin, ettei testiprosesseja tai kuuntelevia palvelimia jäänyt. Ei julkaisua, stagingia, committia, pushia, PR:ää tai sovelluksen julkaisuasetusten muutosta.

## Neljäs kielentarkistus

28.12.2026. Viiva tarkoittaa odottavaa tarkistusta, K keskeneräistä ja X tällä kierroksella luettua ja vertailtua sisältöä. Y kattaa myös valikot, saavutettavat nimet ja kuvien tekstivastineet. V tarkoittaa kielikohtaista loppuvertailua. Tekninen varmennus kirjataan erikseen.

| Erä | Sisältö | ja | ko | es | it | pt-BR | pt |
|---|---|---|---|---|---|---|---|
| T1 | castOnCalculator | X | X | X | X | X | X |
| T2 | yarnEstimator | X | X | X | X | X | X |
| T3 | needleSizeChart | X | X | X | X | X | X |
| T4 | yarnWeightChart | X | X | X | X | X | X |
| T5 | knittingAbbreviations | X | X | X | X | X | X |
| T6 | knittingSizeCharts | X | X | X | X | X | X |
| A01 | how-to-measure-knitting-gauge | X | X | X | X | X | X |
| A01 | gauge-swatch-step-by-step | X | X | X | X | X | X |
| A02 | what-is-gauge-in-knitting | X | X | X | X | X | X |
| A02 | gauge-doesnt-match | X | X | X | X | X | X |
| A03 | how-many-stitches-to-cast-on | X | X | X | X | X | X |
| A03 | increase-decrease-evenly | X | X | X | X | X | X |
| A04 | best-yarn-for-beginners | X | X | X | X | X | X |
| A04 | how-much-yarn-do-i-need | X | X | X | X | X | X |
| A04 | how-to-read-yarn-label | X | X | X | X | X | X |
| A05 | yarn-for-sweater | X | X | X | X | X | X |
| A05 | yarn-for-blanket | X | X | X | X | X | X |
| A06 | how-to-substitute-yarn | X | X | X | X | X | X |
| A06 | yarn-weight-substitution | X | X | X | X | X | X |
| A07 | yarn-fibers-compared | X | X | X | X | X | X |
| A07 | identify-mystery-yarn | X | X | X | X | X | X |
| A08 | circular-vs-straight-vs-dpn | X | X | X | X | X | X |
| A08 | knitting-needle-materials | X | X | X | X | X | X |
| A08 | needle-size-for-beginners | X | X | X | X | X | X |
| A09 | knit-first-scarf | X | X | X | X | X | X |
| A09 | how-to-read-knitting-pattern | X | X | X | X | X | X |
| A09 | fix-dropped-stitches | X | X | X | X | X | X |
| A10 | why-knitting-curls | X | X | X | X | X | X |
| A10 | join-new-ball-of-yarn | X | X | X | X | X | X |
| A10 | knitting-pattern-repeats | X | X | X | X | X | X |
| A11 | knitting-pattern-sizes-and-fit | X | X | X | X | X | X |
| A11 | at-the-same-time-knitting | X | X | X | X | X | X |
| A11 | how-to-block-knitting | X | X | X | X | X | X |
| A12 | seam-knitted-pieces | X | X | X | X | X | X |
| A12 | pick-up-stitches | X | X | X | X | X | X |
| A13 | how-to-knit-hat | X | X | X | X | X | X |
| A13 | how-to-knit-socks | X | X | X | X | X | X |
| A14 | best-knitting-apps | X | X | X | X | X | X |
| A14 | track-rows-knitting | X | X | X | X | X | X |
| A14 | organize-knitting-projects | X | X | X | X | X | X |
| A15 | digital-vs-physical-row-counters | X | X | X | X | X | X |
| A15 | free-knitting-calculators | X | X | X | X | X | X |
| A16 | essential-knitting-tools | X | X | X | X | X | X |
| A16 | track-knitting-time | X | X | X | X | X | X |
| L | toolsIndex | X | X | X | X | X | X |
| L | articlesIndex | X | X | X | X | X | X |
| K | gauge-calculations | X | X | X | X | X | X |
| K | yarn | X | X | X | X | X | X |
| K | needles | X | X | X | X | X | X |
| K | techniques | X | X | X | X | X | X |
| K | app-tools | X | X | X | X | X | X |
| Y | Yhteiset tekstit ja kuvat | X | X | X | X | X | X |
| V | Koko kielen yhtenäisyys | X | X | X | X | X | X |

### Neljännen kierroksen loki

- Lähtötilanne haarassa `codex/play-aluehinnat` tarkistettiin nykyisestä työpuusta. Ennen korjauksia paikallisessa sivukartassa oli 717 osoitetta. Vertailuun otettiin kaikkien 228 artikkelin polut, perustiedot ja linkkikohteet. Kolme tekoälyagenttia tarkisti artikkelit kielipareittain, kohdekieli ensin ja englanti sekä suomi sen jälkeen. Työkalut, yhteiset tekstit, seuranta ja tekninen varmennus käsiteltiin keskitetysti.
- T1 ja työkalulistat. Käytiin läpi laskurin ohje, yksiköt, tuloksen ja virheen sanamuodot sekä mallikerran sovitus. Viisi kieltä sai myös varoituksen pyöristyksestä nollaan ja neuvon käyttää omassa tilkussa työn lankaa, puikkoja ja mallineuletta. Laskentaa ei muutettu. Vertailussa [日本ヴォーグ社](https://www.tezukuritown.com/contents/article/detail/1643), [Monsoon](https://monsoonworkroom.com/shop_view/?idx=50), [Katia](https://www.katia.com/blog/es/consejos-para-seguir-patrones-de-revistas-katia-tejer-sin-dudas/), [Cerchi di Maglia](https://www.cerchidimaglia.it/punto-zig-zag-ai-ferri/), [Círculo](https://www.circulo.com.br/receitas/cachecol-e-gorro-abece) ja [Rosários 4](https://rosarios4.com/montra/393-gorro-bosque/).
- A01–A03 luettu ja verrattu englantiin ja suomeen kaikissa kielissä. Tarkennettiin muun muassa alkuperäisen silmukan vapauttamista lisäyksessä, jaon jakojäännöstä, kaapeliluontia ja kuivan tilkun mittausta. Brasiliassa käytetään myös nimeä *montagem à inglesa*, Portugalissa säilytettiin tekniikkaa kuvaava *montagem entre malhas*. Lähteitä [毛糸だま](https://amimono.me/article/detail.html?id=280), [Dduja Knit](https://ddujaknit.com/knitting-cast-on-methods-tail-elasticity-guide-ko/), [Punto y Lana](https://puntoylana.com/como-montar-puntos-en-dos-agujas-paso-a-paso-para-principiantes/), [Bettaknit](https://blog.bettaknit.it/blog/tutorial-e-pattern/campione-a-maglia-o-a-uncinetto), [Tear de Retalhos](https://www.tearderetalhos.com/2016/10/montagem-inglesa-da-base-de-pontos-na-agulha-de-trico-cable-cast-on.html) ja [Rosários 4](https://rosarios4.com/abreviaturas/).
- T2. Kaikilla kielillä tarkistettiin 19 mallin tulostekstit, mitat, neuletiheys, valinnat ja virheet. [Weekend Slipover](https://www.petiteknit.com/en/products/weekend-slipover) neulotaan kahdella langalla. Tulos kertoo, mistä kummankin langan määrä löytyy. Pannan leveys selitetään päähän asetetun pannan korkeutena. Maizen ensimmäinen mitta otetaan kädestä, toisin kuin Very Classic Glovesin valmiin käsineen mitta. Vertailussa [lähdetiedot](yarn-estimator-data.md), [Gosyo](https://www.gosyo.co.jp/how-to-amimono/how-to-amimono-knitting), [Studio Atcoat](https://studio-atcoat.com/2187/?idx=1723), [Martiño](https://www.ravelry.com/patterns/library/martino-2), [Laines du Nord](https://lainesdunord.it/pattern/202/maglia-optical/), [Pingouin](https://blog.pingouin.com.br/wp-content/uploads/2020/11/ebook_10_receitas.pdf#page=15) ja [Lividus](https://rosarios4.com/wp-content/uploads/2022/01/Tutorial_Rosarios4_324_Lividus_XS_LimaKnist_PT.pdf#page=2).
- A04–A07 kaikilla kielillä, 15/38 artikkelia kussakin. Täsmennetty kahden langan menekki, WPI-arvio, värialueiden omat langat intarsiassa sekä painon ja pituuden ero. Vertailukohteina [Miknits](https://www.1101.com/store/miknits/help/faq.html), [korealainen opetusvideo](https://www.youtube.com/watch?v=QTDLVrg7IZ8), [Knitidea](https://www.knitidea.es/tutoriales-para-tejer/intarsia-y-como-manejar-los-hilos/), [Knitting Therapy](https://www.knittingtherapy.it/2021/06/filato-senza-etichetta-come-riconoscerlo-e-lavorarlo/), [Tricopédia](https://www.tricopedia.com.br/product-page/ladder-back-com-maria-gomes) ja [Vira](https://www.vira.pt/meias-abril/). KO ja ES myös A08–A11, 27/38 kummassakin. Yhtenäistetty 브리오쉬 ja tarkennettu lyhennettyjen kerrosten vaikutusta. ES apulanka on [línea de vida](https://www.tejamossonrisas.es/como-corregir-errores-al-tejer/).
- T3 ja T4. Tarkistettu kaikki puikkokoot, lankaluokat ja WPI-työkalun tekstit. Vanha UK-numerointi pienenee puikon paksuuntuessa. Japanin 8号 on [4,5 mm](https://clover.co.jp/products/54208). Selvennetty silmukkatiheyttä ja WPI-tulosta. [CYC:n WPI-taulukossa](https://www.craftyarncouncil.com/standards/how-measure-wraps-inch-wpi) Jumbo kattaa 1–4 WPI, [uusi luokitus](https://www.craftyarncouncil.com/standards/yarn-weight-system) erottaa Giant-luokan. Työkalun laskentaa ei muutettu. A08–A10 kaikilla kielillä ja A11 myös kummallakin portugalilla. Esimerkiksi [japanin päättely](https://clover.co.jp/movie/boubari_kiso6), italian creste del legaccio ja [brasilialainen magic loop](https://craftroomideas.com.br/2020/02/09/resolvendo-problemas-no-laco-magico-e-agulhas-de-2-pontas/).
- T5. Kaikki 54 lyhennettä jokaisessa kielessä. Japanin pm asettaa vain merkin. M1 on yleinen lisäys, ohjeen määräämä tapa ratkaisee. Tarkistettu kallistus, päälle jäävä silmukka ja kahden nostetun silmukan yhtäaikainen yliveto. [Noriko Ichikawa](https://www.hirunotsuki.jp/knit/knitting-tutorials/m1_m1l_m1r), [korean SSK ja SKP](https://www.youtube.com/watch?v=xOdUKrUbLbQ), [Guía para tejer bien](https://www.guiaparatejerbien.com/2008/07/disminuciones.html), [RityWool](https://ritywool.it/come-fare-il-punto-chevron-traforato-ai-ferri/), [Círculo](https://www.circulo.com.br/receitas/coelha-trico) ja [Rosários 4](https://rosarios4.com/abreviaturas/).
- T6. Kaikki 10 taulukkoa ja 297 mittasolua kieltä kohden verrattu EN- ja FI-taulukoihin. [CYC:n mittausohje](https://www.craftyarncouncil.com/standards/body-sizing) sekä projektin lähteinä käyttämät selän mittauspisteet. Selkeytetty mittaamista niskasta vyötärölle tai miesten taulukossa lantiolle ja valintaa kahden koon välillä. Kuusi ristiriitaista mittaa jätetty vahvistamatta. JA ja IT A11–A13, KO ja ES A12–A14 valmiit. Tarkennettu muun muassa pipon muotoilua, silmukoiden poimintaa ja [patjapistoa](https://www.knitidea.es/tutoriales-para-tejer/unir-dos-piezas-en-vertical-con-aguja/).
- L, K ja Y kaikilla kuudella kielellä. Molemmat hakemistot, viisi kategoriaa, valikot, toimintokehotukset, pienet tilaviestit ja kuvien tekstit tarkistettu. Tarkennettu kategoriakuvauksia ja italian eroa ferri, righe ja giri [Bettaknitin](https://blog.bettaknit.it/blog/tutorial-e-pattern/campione-a-maglia-o-a-uncinetto) mukaisesti. JA ja IT A14–A16 valmiit. Tarkistettu sovelluksen toimintoja ja sanastoa paikallisesta play-production-työpuusta. PT-BR ja PT A12–A14 valmiit, mm. [kantapää](https://www.vira.pt/meias-abril/) ja poimiminen luontireunasta oikea puoli itseen päin.
- Kaikki 228 artikkelia ja kuusi käännösopasta käyty läpi. Loppuvertailussa tarkistettu artikkelien ja työkalujen termit, alueelliset erot, käyttöliittymän nimet ja esimerkit. [Espanjan ompelusanasto](https://www.knitidea.es/tutoriales-para-tejer/unir-dos-piezas-en-vertical-con-aguja/), [korean välineet](https://post.banul.co.kr/m_view.php?it_idx=141), [Japanin kerroslaskuri](https://clover.co.jp/products/55370), [Italian kerijä](https://www.lanaonline.it/telai-maglia/knitpro-gomitolatore-filati), [Brasilian päättelyneula](https://www.oficinafu.com.br/agulha-para-tapecaria-n-16-10-un) ja [Portugalin neulontatermit](https://tracatrapos.pt/wp-content/uploads/2023/03/Tricot_1677240600695.pdf#page=2). Kehityspalvelimella kuuden kielen luontilaskurien virheilmoitus, korjaus ja tulokset tarkistettu molemmilla yksiköillä. Koosteen ja osoitteiden tarkistus valmistui viimeisten korjausten jälkeen.

### Esimerkkejä neljänneltä kierrokselta

| Kieli ja ohje | Ennen | Nyt | Perustelu |
| --- | --- | --- | --- |
| [Japani](src/content/articles/ja/raberu-no-nai-keito.md) | WPIで太さを測り | WPIで太さの見当をつけ | Kierrosten laskeminen antaa arvion langan paksuudesta. Sopivuus varmistetaan koeneuleella. [CYC](https://www.craftyarncouncil.com/standards/how-measure-wraps-inch-wpi) |
| [Korea](src/content/articles/ko/ko-neullim-jurim.md) | 75코에서 8코 늘리면 나머지가 3이에요 | 75코를 8구간으로 나누면 3코가 남아요 | Jakojäännös 3 saadaan jakamalla 75 silmukkaa kahdeksaan ryhmään. Lisäysten työtapa ja aloituskohta kerrotaan erikseen. [Esimerkki koreankielisestä jaksotuksesta](https://papilloonsky.com/sticker-cut/ko/guides/knitting-increase-decrease-spacing/) |
| [Espanja](src/content/articles/es/coser-piezas.md) | Costura de colchón en vertical | Costura invisible vertical o punto de colchón | Patjapistolle annetaan molemmat tavalliset hakusanat. [Knitidea](https://www.knitidea.es/tutoriales-para-tejer/unir-dos-piezas-en-vertical-con-aguja/) ja [Lyra Tejidos](https://lyratejidos.com.ar/blog/como-hacer-costuras-invisibles-tejido-dos-agujas) |
| [Italia](src/content/articles/it/prima-sciarpa.md) | 20 coste orizzontali complete | 20 creste complete | Ainaoikeassa yhdeltä puolelta laskettavat 20 harjannetta vastaavat 40 kerrosta. Coste tarkoittaa tässä sanastossa joustinta. [Geometrie a maglia ai ferri](https://www.opheliaitaly.com/img/cms/LIBRI/Geometrie%20a%20maglia%20ai%20ferri%20886520861.pdf#page=3) |
| [Brasilian portugali](src/content/articles/pt-BR/quantos-pontos-montar.md) | Montagem entre pontos (cable cast-on) | Montagem à inglesa (cable cast-on) | Paikallisen nimityksen rinnalla säilyy englannin hakutermi. [Pris Lopes](https://craftroomideas.com.br/2020/01/28/montagem-alternada/) ja [Tear de Retalhos](https://www.tearderetalhos.com/2016/10/montagem-inglesa-da-base-de-pontos-na-agulha-de-trico-cable-cast-on.html) |
| [Portugalin portugali](src/content/articles/pt/acessorios-de-tricot.md) | com o primeiro ponto a contar | com a primeira malha a contar | Yksittäinen tilkusta laskettava silmukka on malha. [Rosários 4](https://rosarios4.com/abreviaturas/) |

Kielikohtaiset lähteet ja vakiintuneet vaihtoehdot ovat myös oppaissa [JA](JAPANESE_TRANSLATION_GUIDE.md), [KO](KOREAN_TRANSLATION_GUIDE.md), [ES](SPANISH_TRANSLATION_GUIDE.md), [IT](ITALIAN_TRANSLATION_GUIDE.md), [PT-BR](BRAZILIAN_PORTUGUESE_TRANSLATION_GUIDE.md) ja [PT](EUROPEAN_PORTUGUESE_TRANSLATION_GUIDE.md). Tarkistus on tekoälyn tekemä. Äidinkielinen neuloja ei ole arvioinut tekstejä. Erityisesti paikalliset luontitapojen, kantapäiden ja kavennusten nimet vaihtelevat. Ohjeen oma merkkiselite ja kuvattu työtapa ovat ensisijaisia.

### Neljännen kierroksen varmennus

- `npm run verify:localization` läpäistiin myös viimeisten korjausten jälkeen. 319 testiä läpi, ei ohituksia. Astro ilmoitti kaksi aiempaakin `http-cache-semantics`-huomiota tyypityksestä ja moduulimuodosta. Tarkistuksia ei muutettu.
- [Osoitevertailu](reports/url-parity-audit.md) ja [SEO-yhteenveto](reports/seo-localization-gate.md) vahvistivat kaikki 411 julkaistua osoitetta ja täsmälleen 306 suunniteltua lisäystä. Paikallinen 717 osoitteen sivukartta vastasi lähtötilannetta. Jokaisessa kuudessa kielessä on oikeat 51 polkua. Paikallinen SEO-tarkistus kattoi 718 HTML-sivua ja julkisen sivuston tarkistus 411 sivua. Kummassakaan ei ollut virheitä eikä varoituksia.
- Artikkelitekstejä tai metatietoja korjattiin 207 tiedostossa (JA 23, KO 38, ES 38, IT 32, PT-BR 38, PT 38). 228 artikkelin tiedostopolut, käännösavaimet, kielet, kategoriat, järjestys, päivämäärät ja linkkikohteet säilyivät. Lukujen esiintymät tai järjestys muuttuivat 12 artikkelissa. Kaikki lähtötilanteen luvut säilyivät. Esimerkiksi molemmilla portugaleilla 200 silmukan vertailuun lisättiin mittausväli myös jälkimmäisiin vaihtoehtoihin.
- Kehityspalvelimen ensimmäinen laskurien koeajo aikakatkaistiin. Uusinnassa virheen näyttäminen ja korjaaminen onnistuivat jokaisella kielellä. Koosteessa kokeiltiin kaikkia 36 työkalua 320 pikselin leveydellä. Luontilaskurin esimerkeistä saatiin 44 ja 60 silmukkaa. Langanmenekin 1 596 tulosta vastasivat mallien määrätietoja (133 vaihtoehtoa, metri ja jaardi, 6 kieltä). Tarkistettiin myös molempien puuttuvien valintojen palaute, 39 puikkokokoa, kahdeksan lankaluokkaa, WPI-virheet, vaihteluvälien väliin jäävä arvo ja päällekkäiset luokat, kaikki 54 lyhennettä, kahdeksan suodatinta sekä kokotaulukoiden välilehdet, näppäimistö, yksiköt ja mobiilivalinnat.
- Chrome ja Playwright tarkistivat 306 sivua 320 ja 1366 pikselin leveyksillä. Ensimmäinen ajo löysi näkyviin jääneet lihavointimerkit japanin sukkaohjeessa ja korean tarvikeoppaassa. Rajaus korjattiin. Japanin ja italian toistoesimerkeissä `**` on ohjemerkintä ja säilytettiin. Uusinta-ajon 612 tarkistuksessa ei havaittu tekstin vaakasuuntaisia ylityksiä eikä JavaScript-virheitä. Tarkistettiin pääotsikot, kuvaukset, canonical- ja kielilinkit, navigaatio, kuvien alt-attribuutit ja avattavat osiot. Molempien listausten kielivalikkoa kokeiltiin näppäimistöllä joka kielellä molemmilla leveyksillä. Tarkistus oli automaattinen, selaimena Chrome.
- Paikalliset palvelimet palauttivat Cloudflaren maantunnistukselle (`/cdn-cgi/trace`) vastauksen 404. Sivuston oma varatoiminto käsittelee sen. Maantunnistuksen toimintaa tuotannossa ei testattu tässä työssä. Sovelluksen julkaisuasetuksia ei muutettu. Uusia kieliversioita ei julkaistu.

## Kolmas kielentarkistus

Uusi, erillinen tekoälytarkistus 28.12.2026. Viiva tarkoittaa odottavaa, K keskeneräistä ja X tällä kierroksella luettua ja vertailtua sisältöä. Viimeiset rivit koskevat sivuilla toistuvia tekstejä ja kunkin kielen lopputarkistusta. [Tekninen varmennus](#kolmannen-kierroksen-varmennus) on kirjattu erikseen.

| Erä | Sisältö | ja | ko | es | it | pt-BR | pt |
|---|---|---|---|---|---|---|---|
| T1 | castOnCalculator | X | X | X | X | X | X |
| T2 | yarnEstimator | X | X | X | X | X | X |
| T3 | needleSizeChart | X | X | X | X | X | X |
| T4 | yarnWeightChart | X | X | X | X | X | X |
| T5 | knittingAbbreviations | X | X | X | X | X | X |
| T6 | knittingSizeCharts | X | X | X | X | X | X |
| A01 | how-to-measure-knitting-gauge | X | X | X | X | X | X |
| A01 | gauge-swatch-step-by-step | X | X | X | X | X | X |
| A02 | what-is-gauge-in-knitting | X | X | X | X | X | X |
| A02 | gauge-doesnt-match | X | X | X | X | X | X |
| A03 | how-many-stitches-to-cast-on | X | X | X | X | X | X |
| A03 | increase-decrease-evenly | X | X | X | X | X | X |
| A04 | best-yarn-for-beginners | X | X | X | X | X | X |
| A04 | how-much-yarn-do-i-need | X | X | X | X | X | X |
| A04 | how-to-read-yarn-label | X | X | X | X | X | X |
| A05 | yarn-for-sweater | X | X | X | X | X | X |
| A05 | yarn-for-blanket | X | X | X | X | X | X |
| A06 | how-to-substitute-yarn | X | X | X | X | X | X |
| A06 | yarn-weight-substitution | X | X | X | X | X | X |
| A07 | yarn-fibers-compared | X | X | X | X | X | X |
| A07 | identify-mystery-yarn | X | X | X | X | X | X |
| A08 | circular-vs-straight-vs-dpn | X | X | X | X | X | X |
| A08 | knitting-needle-materials | X | X | X | X | X | X |
| A08 | needle-size-for-beginners | X | X | X | X | X | X |
| A09 | knit-first-scarf | X | X | X | X | X | X |
| A09 | how-to-read-knitting-pattern | X | X | X | X | X | X |
| A09 | fix-dropped-stitches | X | X | X | X | X | X |
| A10 | why-knitting-curls | X | X | X | X | X | X |
| A10 | join-new-ball-of-yarn | X | X | X | X | X | X |
| A10 | knitting-pattern-repeats | X | X | X | X | X | X |
| A11 | knitting-pattern-sizes-and-fit | X | X | X | X | X | X |
| A11 | at-the-same-time-knitting | X | X | X | X | X | X |
| A11 | how-to-block-knitting | X | X | X | X | X | X |
| A12 | seam-knitted-pieces | X | X | X | X | X | X |
| A12 | pick-up-stitches | X | X | X | X | X | X |
| A13 | how-to-knit-hat | X | X | X | X | X | X |
| A13 | how-to-knit-socks | X | X | X | X | X | X |
| A14 | best-knitting-apps | X | X | X | X | X | X |
| A14 | track-rows-knitting | X | X | X | X | X | X |
| A14 | organize-knitting-projects | X | X | X | X | X | X |
| A15 | digital-vs-physical-row-counters | X | X | X | X | X | X |
| A15 | free-knitting-calculators | X | X | X | X | X | X |
| A16 | essential-knitting-tools | X | X | X | X | X | X |
| A16 | track-knitting-time | X | X | X | X | X | X |
| L | toolsIndex | X | X | X | X | X | X |
| L | articlesIndex | X | X | X | X | X | X |
| K | gauge-calculations | X | X | X | X | X | X |
| K | yarn | X | X | X | X | X | X |
| K | needles | X | X | X | X | X | X |
| K | techniques | X | X | X | X | X | X |
| K | app-tools | X | X | X | X | X | X |
| Y | Yhteiset tekstit ja kuvat | X | X | X | X | X | X |
| V | Koko kielen yhtenäisyys | X | X | X | X | X | X |

### Kolmannen kierroksen loki

- Aloitus haarassa `codex/play-aluehinnat`. Lähtötiedot otettiin nykyisestä työpuusta ennen tämän kierroksen muutoksia. Paikallisessa sivukartassa oli 717 osoitetta, kuuden kielen kansioissa 228 artikkelia. Aiemmat tarkistukset säilyvät alla.
- T1 ja työkalulistat käytiin läpi. Jos lasku antaa 43 silmukkaa, 42 ja 44 ovat yhtä lähellä sitä. Korean ja Brasilian portugalin ohjeet neuvovat nyt valitsemaan istuvuuden mukaan. Viidessä versiossa täsmennettiin yksikön vaihtamista. Japanissa tämä tieto oli jo mukana. Vertailukohtina [LeehoKnits](https://www.ravelry.com/patterns/library/melody-hat-6), [Reed Beanie](https://www.ravelry.com/patterns/library/reed-beanie-2), [Círculo](https://www.circulo.com.br/receitas/gorro-trancado), [Rosários 4](https://rosarios4.com/montra/393-gorro-bosque/), [Laines du Nord](https://www.lainesdunord.it/pattern/146/berretto-malachite/), [Okadaya](https://www.okadaya.co.jp/img/goods/shop10/1096/knit/pdf/okh-0034.pdf#page=1) ja [Tout Mouton](https://www.toutmouton.com/files/patron_gorro.pdf#page=5). Japanin ja italian A01–A04 sekä korean ja espanjan A01–A03 on tarkistettu. Kaapeliluonnissa toisen silmukan tekeminen erotettiin kolmannesta alkaen käytettävästä liikkeestä. [Japanin työvaiheet](https://www.hirunotsuki.jp/knit/knitting-tutorials/cable-cast-on) ja [italian työvaiheet](https://ritywool.it/come-avviare-le-maglie-con-il-cable-cast-on/).
- Molemmat portugalin versiot A01–A03. Mittausten keskiarvo lasketaan tilkusta saaduista luvuista. [Lisäys välilangasta Brasiliassa](https://blogbyday.euamotrico.com.br/2026/04/aumentos-no-trico-aprenda-o-m1l-e-m1r-e.html?m=1) ja [Portugalissa](https://rosarios4.com/wp-content/uploads/2021/05/Tutorial_Dite_Rosarios4_292_PT_F.pdf#page=4) tarkistettiin erikseen.
- T2. Kaikkien kuuden version 19 mallin tulostekstit, mitat, neuletiheys, määrän peruste, valinnat ja virheilmoitukset vertailtiin. [Very Classic Gloves](https://www.purlsoho.com/create/2023/09/25/very-classic-gloves/) antaa eri päätepisteen kokonaisen ja lyhyen keskisormen pituudelle. Ohjeessa kuvataan nyt kämmekkäänkin sormiosat. [Knit + Purl Washcloth](https://www.purlsoho.com/create/2024/07/22/knit-purl-washcloth/) erottaa päävärin MC ja tehostevärin CC. Portugalin [Piece Of Cake Blanket](https://www.purlsoho.com/create/2023/03/26/piece-of-cake-blanket/) -tuloksessa neliöt vaihtuivat lohkoiksi. Vertailuun käytettiin myös [바늘포스트in lapasia](https://post.banul.co.kr/m_view.php?it_idx=73), [Mitones Coruxaa](https://tejereningles.es/producto/mitones-coruxa/), [Guantini rossia](https://www.ravelry.com/patterns/library/guantini-rossi) ja [Eu Amo Tricôn kämmekkäitä](https://blogbyday.euamotrico.com.br/2021/08/luva-sem-dedos-no-trico.html). Korean ja espanjan A04–A07 on tarkistettu, mukaan lukien vyötteen painon ja metrimäärän suhde.
- JA ja IT A05–A08, PT-BR ja PT A04–A08. Tarkennettiin kaarrokkeen jakoa, rinnanympärystä valmiista neuleesta, menekkiä väreittäin ja puikon mittaamista varresta. Japanin kavennusten suunta tarkistettiin [oikean](https://amimono.me/article/detail.html?id=153) ja [vasemman](https://amimono.me/article/detail.html?id=155) puolen silmukan mukaan sekä italian sanasto [Amici di Maglian](https://www.lavoroamaglia.it/wp-content/uploads/2021/11/amici-di-maglia-glossario-inglese-italiano-termini-abbreviazioni-lavori-a-maglia.pdf#page=4) avulla. BR käyttää joustinneuleesta muotoa *ponto de barra* ([Círculo](https://www.circulo.com.br/receitas/sueter-gola-v)). PT käyttää napituskaitaleista sanaa *carcelas* ja tuntee sukkapuikoista myös nimen *agulhas de meia* ([Rosários 4](https://rosarios4.com/montra/387-alentejana/)).
- T3 ja T4. Erotettiin hakutulosten puikkokoot vaatekooista ja tarkennettiin, mistä puikon pituus ja halkaisija mitataan ([Katia](https://www.katia.com/ES/accesorios-agujas-circulares-intercambiables-cortas.html), [Wool Warehouse](https://www.woolwarehouse.co.uk/media/woolwarehouse/howtoguides/KnittingNeedlesGuide.pdf#page=7)). Langanvaihdossa mallitilkku neulotaan ohjeen mallineuleella ja mitataan pesun ja kuivumisen jälkeen ([Laines du Nord](https://www.lainesdunord.it/pdf-pattern/332/maglia-trafori/#page=2)). Tarkistettiin WPI-palautteet sekä [CYC:n luokat](https://craftyarncouncil.com/standards/yarn-weight-system). Sivut kertovat jo eron laskurin kahdeksan ja nykyisten yhdeksän luokan välillä. Laskentaa ei muutettu.
- T5. Kaikissa luettiin 54 lyhennettä, esimerkit ja UK/US-erot. Tarkistettiin, kumpi silmukka jää päälle, mihin puikko työnnetään ja millä puolella lanka ja apupuikko pidetään ([日本ヴォーグ社](https://www.tezukuritown.com/contents/article/detail/1644), [Dressmaker](https://dressmaker.jp/info/hutamekousa/), [알라망 손뜨개](https://www.youtube.com/watch?v=4ebyLwAg6Uo), [Salvat](https://www.salvat.com/root/recursos/pdf/Cardigan_Jara.pdf#page=8)). Täsmennettiin ssk:n siirrot, psso:n yliveto ja pyöröneuleen työskentelypuoli. Lähteinä [We Are Knitters](https://blog.weareknitters.es/trucos-para-tejer/como-hacer-surjetes/), [RityWool](https://ritywool.it/come-fare-il-punto-foglie-sovrapposte-ai-ferri-tecnica-bottom-up/), [DMC](https://www.dmc.com/IT/it/sbs-knitting-stitch-diagrams), [Rosários 4](https://rosarios4.com/abreviaturas/) ja [Kátia Ribeiro](https://katiaribeiro.com.br/gorro-em-trico-com-receita/). BR säilyttää termin *ponto meia do avesso*.
- A08–A10 kaikilla, lisäksi A11–A12 japaniksi ja italiaksi. KO *work even* säilyttää silmukkamäärän myös pitsissä, ES erottaa kiertyneen silmukan ja ristiin neulotut silmukat sekä nimeää nypyn *bodoque* ([Tejamos Sonrisas](https://www.tejamossonrisas.es/como-tejer-bodoques-a-dos-agujas/), [Labores y Punto](https://www.laboresypunto.es/dos-agujas/muestras-de-puntos/tejer-punto-bodoque-o-garbanzo-grande-dos-agujas)). JA erottelee mitat ja saumat ([Clover](https://clover.co.jp/wp-content/uploads/2023/10/doll_cowichan.pdf#page=3), [Gosyo](https://www.gosyo.co.jp/img/acrobat/224aw/w4.pdf#page=1)), IT tarkentaa mallikohtaista väljyyttä ja koon valintaa ([Grigia Nuvola](https://www.ravelry.com/patterns/library/grigia-nuvola), [Rustica Vest](https://www.ravelry.com/patterns/library/rustica-vest)). Raglanin kirjoitusasu on BR *raglã* ([Círculo](https://www.circulo.com.br/receitas/blusa-paris)) ja PT *raglan* ([Rosários 4](https://rosarios4.com/wp-content/uploads/2019/05/MONOFOLHA_224-3.pdf#page=3)).
- T6 ja PT-BR/PT A11–A12. Taulukoissa verrataan käyttäjän rinnanympärystä ja valmiin paidan vastaavaa ympärysmittaa. Tarkistettiin niska–ranne- ja kainalo–ranne-mitat, kämmenen mittaus, nollaväljyys ja kokomerkinnät ([CYC:n mittausohje](https://www.craftyarncouncil.com/standards/body-sizing), [käsien mitat](https://www.craftyarncouncil.com/standards/hand-size-charts), [Gorro Bulky](https://rosarios4.com/wp-content/uploads/woocommerce_uploads/2019/01/MONOFOLHA_219_PT.pdf#page=2)). US-kenkien puolikkaat koot saivat pilkun ES-, IT-, PT-BR- ja PT-taulukoissa. Kaikki kuusi aiemmin vahvistamatonta mittaa säilyvät ilman arvoa. Sivusauman *mattress stitch* kuvataan neulan kulkuna, BR *costura invisível nas laterais* ja PT *costura lateral invisível* ([Círculo](https://www.circulo.com.br/receitas/blusa-trico-textura), [Rosários 4](https://rosarios4.com/wp-content/uploads/2024/05/Tutorial_Viana_-Madragoa_Rosarios4_Isabel_Nascimento_PT_2024.pdf#page=5)).
- KO/ES A11–A13, kaikkien kielten molemmat listaukset, viisi kategoriaa ja yhteiset tekstit. Tarkistettiin otsikot ja kuvaukset, linkkien ja valikoiden nimet, päivämäärät, puheelle välittyvät hakupalautteet, kuvaselosteet ja kuvien tekijät. Esimerkiksi pipokuvan taitettu joustinreuna on nyt mukana kuudella kielellä, KO *밑단* korvaa lippaan viittaavan sanan *챙*. Korttien tekstit tulevat artikkelien metatiedoista. Espanjan satulaolka on *hombro martillo* ([Espinillo Cardi](https://www.ravelry.com/patterns/library/espinillo-cardi), [Acebo Vest](https://www.ravelry.com/patterns/library/acebo-vest)). Korean sukkaohje erottaa suunnat *커프다운* ja *토업* ([Sevy](https://sevy.co.kr/product/detail.html?product_no=3860), [Sunday Socks](https://knit-to-wear.com/product/선데이양말-sunday-socks/)).
- A13–A15 kaikilla neljällä, lisäksi A16 BR ja PT. Tarkistettiin sukan kantapää, kärjen sulkeminen, pipon päälaen kiristys, laskurihistoria ja yksiköt. Esimerkkejä [手編み勉強室](https://www.mccoy.jp/chie/blog/knit/2017/08/31/7423/) ja [French Braid Socks](https://www.ravelry.com/patterns/library/french-braid-socks). Kerimistä koskevat termit tarkistettiin erikseen, BR *meadeira* ja *enovelador* ([Fios da Fazenda](https://blog.fiosdafazenda.com.br/aprenda-a-desfazer-sua-meada/)), PT *dobadoira* ([Casa da Edrosa](https://casadaedrosa.pt/objetos-em-desuso/dobadoira/)).
- JA ja IT A16. Sukkaesimerkissä japanin *1足* viittasi pariin, joten seurannan yksiköksi täsmennettiin *片足分*. Vyyhdinpidin erotettiin kerijästä ([Gosyo](https://gosyo-shop.jp/shopdetail/000000000392/), [Cerchi di Maglia](https://www.cerchidimaglia.it/larcolaiodalla-matassa-al-gomitolo/)). Näiden ja kummankin portugalin artikkelien yhteinen kielikohtainen loppuluku tehtiin. Kehityspalvelimen ensimmäinen koe keskeytyi testiselaimen tilapäiskansion laukaistua uudelleenlatauksen. Uusinnassa sen seuranta rajattiin pois vain ajon ajaksi. Kaikilla kuudella kielellä tyhjä syöte, korjaus ja tulokset 44 ja 50 toimivat.
- KO/ES A14–A16. Kaikki 228 artikkelia luettu. Sovelluksen yksikkö- ja historianimet tarkistettiin paikallisesta play-production-versiosta. KO *스티치 홀더* on apuväline odottaville silmukoille, hakaneulamallista käytetään myös sanaa *쉼코용 안전핀* ([바늘이야기](https://www.banul.co.kr/shop/shopdetail.html?branduid=10700827), [스틸](https://stsill.com/category/대바늘/32/)). ES pingotuspuikot ovat *varillas* tai *alambres de bloqueo* ([Tejamos Sonrisas](https://tejamossonrisastienda.es/producto/set-varillas-de-bloqueo-knitpro/), [Tessiland](https://www.tessiland.com/es/herramientas-de-sastrera/13253-alambre-para-bloqueo-de-encaje-knitpro.html)).
- Kielikohtainen loppuluku kaikille kuudelle tehty. Verrattiin lyhenteiden käsiliikkeitä, pinta- ja tekniikkatermejä, puhuttelua, vaatekokoja, pyöröneuletta, mittayksiköitä ja sovelluksen nimityksiä työkalujen, artikkelien ja oppaiden kesken. Korean langanpää on *꼬리실* ([바늘이야기](https://www.youtube.com/watch?v=9XoUiGyI2rc)). Ensimmäisen yhteistarkistuksen Prettier-huomio tiedostossa `ko/sil-itgi.md` korjattiin ennen uusintaa.

### Esimerkkejä kolmannelta kierrokselta

| Kieli ja kohta | Ennen | Nyt | Miksi |
|---|---|---|---|
| [Japani, kaapeliluonti](src/content/articles/ja/tsukurime-no-kazu.md) | 直前の2目の間に針を入れて | 3目めからは、直前の2目の間に右針を入れて | Kahden silmukan väliin pääsee vasta kolmatta luotaessa. |
| [Korea, pitsi](src/content/articles/ko/yeongmun-doan.md) | 늘리거나 줄이지 않고 | 옷의 모양을 잡기 위한 늘림이나 줄임 없이 | *Work even* jättää pois muotoilun. Pitsin langankierrot ja niitä vastaavat kavennukset jatkuvat. |
| [Espanja, puikkohaku](src/i18n/preview/es.ts) | Tallas encontradas | Diámetros encontrados | Haku laskee puikkojen halkaisijoita. *Talla* viittasi vaatekokoon. |
| [Italia, silmukoiden luominen](src/content/articles/it/quante-maglie-avviare.md) | A maglia | A diritto | Uusi silmukka muodostetaan neulomalla oikein. |
| [Brasilian portugali, päättely](src/content/articles/pt-BR/primeiro-cachecol.md) | Faça outra meia | Tricote mais um ponto em meia | Neulotaan vielä yksi oikea silmukka. Aiemman ilmauksen saattoi ymmärtää kehotukseksi tehdä toinen sukka. |
| [Portugalin portugali, langanvaihto](src/content/articles/pt/primeiro-cachecol.md) | ajuste a primeira laçada | ajuste a tensão da primeira malha | Tasataan ensimmäisen silmukan kireys. *Laçada* voi ohjata tekemään langankierron. |

Tarkistajat olivat tekoälyjä. Alueellisia ja ohjekohtaisia vaihtoehtoja on edelleen. Japanin ja korean kavennuksissa päällimmäisen silmukan nimi ja kavennuksen kallistumissuunta on luettava erikseen. Koreassa putkimaisen reunan aloitustapoja on useita. Espanjan *pasada*, *hilera* ja *vuelta* vaihtelevat alueittain. Italiassa *patta* ja *listello* voivat kumpikin tarkoittaa kantalappua. Portugalin molemmissa versioissa näkymättömän sauman nimi voi viitata useaan työtapaan. Siksi työvaihe tai rakenne kerrotaan nimen rinnalla. Katso myös [JA](JAPANESE_TRANSLATION_GUIDE.md), [KO](KOREAN_TRANSLATION_GUIDE.md), [ES](SPANISH_TRANSLATION_GUIDE.md), [IT](ITALIAN_TRANSLATION_GUIDE.md), [PT-BR](BRAZILIAN_PORTUGUESE_TRANSLATION_GUIDE.md) ja [PT](EUROPEAN_PORTUGUESE_TRANSLATION_GUIDE.md).

### Kolmannen kierroksen varmennus

- `npm run verify:localization` läpäistiin viimeisten tekstikorjausten jälkeen 28.12.2026. Kaikki 319 testiä onnistuivat, yhtään ei ohitettu. ESLint, Prettier ja paikallinen tuotantokooste onnistuivat. Astro tarkisti 189 tiedostoa ja ilmoitti kaksi aiempaakin `http-cache-semantics`-huomiota. Virheitä ja varoituksia ei ollut. Testejä tai julkaisuehtoja ei muutettu.
- [SEO-raportissa](reports/seo-localization-gate.md) oli 718 paikallista sivua 404-sivu mukaan lukien ja 411 julkista sivua. Kummassakaan joukossa ei ollut virheitä tai varoituksia. [Osoitevertailussa](reports/url-parity-audit.md) säilyivät kaikki 411 nykyistä osoitetta ja 306 paikallista lisäystä. Paikallisen sivukartan 717 osoitetta olivat samat ennen ja jälkeen kierroksen.
- Kaikkien 228 artikkelin polut, käännösavaimet, kategoriat, järjestys, julkaisu- ja muutospäivät sekä Markdown-linkkien kohteet täsmäsivät alkutilanteeseen. Teksti tai muotoilu muuttui 227 artikkelitiedostossa. Japanin `raberu-no-nai-keito.md` ei tarvinnut muutoksia. Numeroita sisältäneiden kappaleiden erot tarkistettiin erikseen. Esimerkiksi japaninkieliseen ohjeeseen kirjoitettiin näkyviin laskun 4 × 3 tulos. Laskureiden laskentatavat säilyivät.
- Chrome ja Playwright avasivat kaikki 306 paikallista sivua 320 ja 1366 pikselin leveyksillä. Tarkistettiin pääotsikko, selainotsikko, kuvaus, kieli, ensisijainen osoite, kielilinkit, navigaatio, kuvien alt-attribuutit ja avattavien osioiden tekstit. Molempien listausten kielivalikkoa kokeiltiin näppäimistöllä joka kielellä. Selainotsikoita ja kuvauksia oli kumpiakin 306 erilaista. Sivuilla ei havaittu JavaScript-virheitä.
- Ensimmäinen leveysmittaus liputti muun muassa kääntyvän kysymyskuvakkeen. Uusinnassa mitattiin tekstin sijainti kiinteillä leveyksillä fonttien latauduttua. Kuusi puikkotaulukkoa piilottaa kapeassa näkymässä sarakeotsikkorivin tarkoituksella. Erillinen koe vahvisti, että kaikki 1 170 näkyvää mobiiliotsikkoa vastasivat sarakeotsikoita (6 × 39 × 5). Tekstin leikkautumista tai sivun vaakasuuntaista ylivuotoa ei havaittu. Ulkoasua ei muutettu.
- Kaikki 36 työkalua kokeiltiin 320 pikselin leveydellä. Luontilaskurin tyhjä syöte, korjaus ja molemmat yksiköt toimivat. Langanmenekin 1 596 tulosta (133 vaihtoehtoa, 2 yksikköä ja 6 kieltä) vastasivat lähdetietoja. Kummankin puuttuvan vaihtoehdon palaute tarkistettiin. Joka kielellä kokeiltiin 39 puikkokokoa, 8 lankaluokkaa, WPI-haun rajoja ja virheitä, 54 lyhennettä ja 8 ryhmävalintaa sekä kokotaulukoiden välilehtiä, yksiköitä ja mobiilivalintoja. Kunkin kielen 297 mittasolua vastasivat englanninkielistä koontia, kun yksiköiden ja lukujen kirjoitusasut otettiin huomioon. Kuusi aiemmin vahvistamatonta mittaa on edelleen merkitty puuttuviksi.
- Tarkistus ei sisällä koeneulontaa, äidinkielisen ihmisen arviota, fyysisen puhelimen testiä tai ruudunlukijakoetta. Paikalliset testiselaimet ja palvelimet suljettiin. Mitään ei julkaistu, eikä sovelluksen julkaisuasetuksia muutettu.

## Toinen kielentarkistus

Valmis 27.12.2026. Aiemman tarkistuksen merkinnät säilyvät alempana. Viiva tarkoittaa odottavaa, K keskeneräistä ja X tällä kierroksella tarkistettua. Artikkelit luettiin kohdekielellä ennen vertailua englantiin ja suomeen. Kumpikin portugalin versio tarkistettiin erikseen.

| Erä | Sisältö | ja | ko | es | it | pt-BR | pt |
|---|---|---|---|---|---|---|---|
| T1 | castOnCalculator | X | X | X | X | X | X |
| T2 | yarnEstimator | X | X | X | X | X | X |
| T3 | needleSizeChart | X | X | X | X | X | X |
| T4 | yarnWeightChart | X | X | X | X | X | X |
| T5 | knittingAbbreviations | X | X | X | X | X | X |
| T6 | knittingSizeCharts | X | X | X | X | X | X |
| A01 | how-to-measure-knitting-gauge | X | X | X | X | X | X |
| A01 | gauge-swatch-step-by-step | X | X | X | X | X | X |
| A02 | what-is-gauge-in-knitting | X | X | X | X | X | X |
| A02 | gauge-doesnt-match | X | X | X | X | X | X |
| A03 | how-many-stitches-to-cast-on | X | X | X | X | X | X |
| A03 | increase-decrease-evenly | X | X | X | X | X | X |
| A04 | best-yarn-for-beginners | X | X | X | X | X | X |
| A04 | how-much-yarn-do-i-need | X | X | X | X | X | X |
| A04 | how-to-read-yarn-label | X | X | X | X | X | X |
| A05 | yarn-for-sweater | X | X | X | X | X | X |
| A05 | yarn-for-blanket | X | X | X | X | X | X |
| A06 | how-to-substitute-yarn | X | X | X | X | X | X |
| A06 | yarn-weight-substitution | X | X | X | X | X | X |
| A07 | yarn-fibers-compared | X | X | X | X | X | X |
| A07 | identify-mystery-yarn | X | X | X | X | X | X |
| A08 | circular-vs-straight-vs-dpn | X | X | X | X | X | X |
| A08 | knitting-needle-materials | X | X | X | X | X | X |
| A08 | needle-size-for-beginners | X | X | X | X | X | X |
| A09 | knit-first-scarf | X | X | X | X | X | X |
| A09 | how-to-read-knitting-pattern | X | X | X | X | X | X |
| A09 | fix-dropped-stitches | X | X | X | X | X | X |
| A10 | why-knitting-curls | X | X | X | X | X | X |
| A10 | join-new-ball-of-yarn | X | X | X | X | X | X |
| A10 | knitting-pattern-repeats | X | X | X | X | X | X |
| A11 | knitting-pattern-sizes-and-fit | X | X | X | X | X | X |
| A11 | at-the-same-time-knitting | X | X | X | X | X | X |
| A11 | how-to-block-knitting | X | X | X | X | X | X |
| A12 | seam-knitted-pieces | X | X | X | X | X | X |
| A12 | pick-up-stitches | X | X | X | X | X | X |
| A13 | how-to-knit-hat | X | X | X | X | X | X |
| A13 | how-to-knit-socks | X | X | X | X | X | X |
| A14 | best-knitting-apps | X | X | X | X | X | X |
| A14 | track-rows-knitting | X | X | X | X | X | X |
| A14 | organize-knitting-projects | X | X | X | X | X | X |
| A15 | digital-vs-physical-row-counters | X | X | X | X | X | X |
| A15 | free-knitting-calculators | X | X | X | X | X | X |
| A16 | essential-knitting-tools | X | X | X | X | X | X |
| A16 | track-knitting-time | X | X | X | X | X | X |
| L | toolsIndex | X | X | X | X | X | X |
| L | articlesIndex | X | X | X | X | X | X |
| K | gauge-calculations | X | X | X | X | X | X |
| K | yarn | X | X | X | X | X | X |
| K | needles | X | X | X | X | X | X |
| K | techniques | X | X | X | X | X | X |
| K | app-tools | X | X | X | X | X | X |
| Y | Yhteiset tekstit ja kuvat | X | X | X | X | X | X |
| V | Koko kielen yhtenäisyys | X | X | X | X | X | X |

### Toisen kierroksen loki

- Lähtötilanteessa haarassa `codex/play-aluehinnat` oli 228 artikkelia kuudessa kielikansiossa ja 717 osoitetta paikallisessa sivukartassa. Työkalut ja yhteiset tekstit tarkistettiin keskitetysti. Kolme rinnakkaista tekoälyagenttia kävi läpi artikkelit kielipareittain.
- Korean ja espanjan A01–A04 on tarkistettu. Koreassa ohje kertoo nyt jakamaan silmukkamäärän neljällä. Espanjassa silmukan murto-osa erotetaan [virkkauksen medio punto -termistä](https://www.amigosdelcrochet.com/puntos-basicos/).
- Myös japanin, italian ja kummankin portugalin A01–A04 on tarkistettu. Italian rovescio voi viitata työn puoleen tai nurjaan silmukkaan. Brasilian ohjeessa nimetään lisäykset ja kavennukset. Portugalin ohjeessa täsmennettiin neuloen luomista. Vertaa [Gosyo](https://www.gosyo.co.jp/kiso-movie-bou/5-31), [Laines du Nord](https://www.lainesdunord.it/pdf-pattern/332/maglia-trafori/#page=2), [Círculo](https://www.circulo.com.br/receitas/blusa-trico-barroco-max) ja [Meyas](https://meyas.pt/blog/refleccoessobreamostras/).
- A05–A08 on luettu jokaisella kielellä. Esimerkiksi japaniksi sukista puhutaan parina, italiassa erotetaan lapasen peukalo tuumista, koreassa lankojen pitäminen yhdessä langanjuoksuista ja espanjassa pitkä langanpää kerältä tulevasta langasta. Kummassakin portugalissa täsmennettiin valmiin neuleen rinnanympärystä ja Magic Loop -ohjeen työvaiheita. Vertaa [Katia](https://www.katia.com/blog/es/videotutoriales-para-tejer-calcetines-con-magic-loop/), [Mignon Knit](https://mignonknit.com/shop_view/?idx=46), [Rosários 4](https://rosarios4.com/montra/468-colete-vila-real/) ja [Círculo](https://www.circulo.com.br/post/trico-topdown-aprenda-a-personalizar).
- A09–A10 on tarkistettu japaniksi ja italiaksi. Esimerkiksi vasen ja oikea määritetään käyttäjän näkökulmasta, ja turvalangan poisto erotetaan sen asettamisesta.
- Portugalin molemmat versiot A09–A12 on tarkistettu. Portugalissa napituslista on [carcela dos botões](https://rosarios4.com/wp-content/uploads/2019/05/MONOFOLHA_224-3.pdf#page=3). Brasiliassa täsmennettiin [silmukoinnin viimeistelyä](https://blogbyday.euamotrico.com.br/2024/12/como-fazer-o-kitchener-stitch-aula-38.html).
- 36 työkalua, 12 listausta, 30 kategoriasivua ja yhteiset tekstit on tarkistettu. Työkaluissa käytiin läpi myös virheet, tulosvaihtoehdot, UK-, US- ja JP-puikkokoot, lyhenteiden 54 työohjetta kieltä kohti sekä vartalon ja valmiin neuleen mitat. Vertailu englantiin ja suomeen tehtiin kohdekielisten lukukertojen jälkeen. Luontilaskurin ohjeessa ympärysmitta ja tasoneuleen leveys erotetaan.
- Japanin [mallitilkun](https://www.knittercocoon.com/how-to-gauge) neulominen ja tiheyden mittaaminen erotettiin. Puikkojen japanilainen numerointi tarkistettiin [Cloverilta](https://clover.co.jp/seihin/amimonoyouhin.html), nurja kavennus [DMC:ltä](https://www.dmc.com/JP/ja/technique-knitting-abbreviations) ja [japanilaisesta merkkitaulukosta](https://www.mccoy.jp/chie/knit/gihou/bougihou/bou_kigou.html). Koreassa [pm ja sm](https://kobyko.studio/ko/posts/read-us-knitting-patterns) kertovat, milloin [merkki](https://www.banul.co.kr/shop/shopdetail.html?branduid=10700937) asetetaan tai siirretään. Lyhenne alt ei käske jättämään silmukoita neulomatta.
- Espanjaksi [Harvestin etureunukset](https://blog.tincanknits.com/2013/12/24/lets-knit-a-cardigan/) ovat [tapetas](https://www.katia.com/ES/patrones-lanas-estambres-primavera-verano-hombre-chaqueta-6197-53.html). [Nyppyä](https://www.tejamossonrisas.es/como-tejer-bodoques-a-dos-agujas/) tehdessä neulotaan vain sen silmukoilla. Italiassa erotettiin [ferri ja giri](https://www.lainesdunord.it/pattern/263/maglia-con-motivi-a-trafori/) sekä täsmennettiin kavennusten kallistumista. Brasiliassa tasoneule on [em carreiras de ida e volta](https://www.circulo.com.br/receitas/poncho-triangular), Portugalissa em plano. [Portugalilaisessa pipo-ohjeessa](https://meyas.pt/patterns/sentido/) esiintyvä cós säilytettiin. Molemmissa kielimuodoissa palmikon apupuikon paikka kerrotaan ennen seuraavien silmukoiden neulomista.
- Langanmenekin tiedoissa erotetaan käyttäjän mitat ja [valmiin tossun mitat](https://www.purlsoho.com/create/2025/02/01/knit-fold-slippers/). [CYC:n uusi yhdeksäs lankaluokka](https://www.craftyarncouncil.com/standards/yarn-weight-system) ja [mittataulukoiden](https://www.craftyarncouncil.com/standards/body-sizing) kuusi ristiriitaista mittaa on jo selitetty sivuilla. Kahdeksan luokan laskenta ja puuttuvat arvot säilytettiin.
- A09–A12 on tarkistettu koreaksi ja espanjaksi. Koreassa pudonneen silmukan langat ovat silmukan yläpuolella. Espanjassa [steek](https://www.katia.com/blog/es/muestra-tension-circular-steek/) tarkoittaa tässä suljettuna neulotun takin avaamista. Silmukoiden poiminnan lasku 50 × 20 ÷ 10 = 100 on kirjoitettu auki suomenkielisen esimerkin mukaisesti.
- Japani ja italia A11–A12. Rinnan korkeimman kohdan sijainti ilmoitetaan suhteessa kainaloon. Tarkistettiin myös olan rakenne, silmukoiden poimiminen ja leikkauskohdan vahvistus. Oppaissa on lähteet näille ratkaisuille.
- Molemmat portugalin versiot A13–A15. Korjattiin kantapään ja kärjen työohjeita ja erotettiin lisäys nykyiseen silmukkaan (KFB) silmukoiden välisestä lisäyksestä (M1). Portugalin cós on pipoa reunustava osa, canelado neuloksen rakenne.
- Japani ja italia A13–A14. Japanin ohjeessa sukan pituus säädetään jäljellä olevan langan mukaan. Italiaksi kantalappu voi olla [patta](https://www.ravelry.com/patterns/library/adult-joey-socks) tai [listello del tallone](https://www.ravelry.com/patterns/library/metapontum-socks). Kiila on tassello. Tarkistettiin myös sovelluksen varmuuskopioinnin ja historian kuvaukset.
- Portugalin A16 kummassakin kielimuodossa. Aika-arviossa täsmennettiin, mitkä luvut lasketaan yhteen. Kummassakin on 38 eri avainta ja kaikilla omat otsikot, selainotsikot ja kuvaukset.
- Korea ja espanja A13–A16. [Kantalappu](https://brunch.co.kr/%40simplee/2), kantapään kääntö ja kiila ovat 힐 플랩, 힐 턴 ja 거싯. Espanjaksi vastaavasti [solapa, giro ja cuña](https://www.katia.com/blog/es/tejer-talones-de-calcetines/). Koreassa erotetaan puikolle tuleva 마커 (코수링) ja työhön kiinnitettävä 잠금식 단수링. Esimerkeissä tarkistettiin sovelluksen näkymien nimet.
- Yhtenäisyys tarkistettu koreassa, espanjassa ja molemmissa portugaleissa. Artikkelit, työkalut ja sanastot käyttävät samaa käsitteistöä. Brasilian version tricô, ponto, rótulo ja aplicativo eroavat Portugalin tricot-, malha-, cinta- ja aplicação-sanoista. Espanjan medio punto säilyy laskuissa, joissa tarkoitetaan puolen silmukan eroa. Koreassa kavennuksen nimessä mainitaan päällimmäinen silmukka, työohjeessa kallistumissuunta. Vertaa [korealaista kavennusopasta](https://www.youtube.com/watch?v=RYryE1JvyUk).
- Japani ja italia A15–A16. Pituustieto koskee kerässä olevaa lankaa. Kerroksen silmukkamäärä erotetaan puikon pituudesta. Molempien kielten työskentelyajan esimerkit tarkistettiin sovelluksen työskentelyhistorian avulla. Kaikkien kuuden kielen artikkelit on nyt luettu.
- Lopputarkistus kattoi myös japanin ja italian kaikki tekstit. Tiheyden mittaus, sukan osat, apuvälineet ja sovelluksen sanavalinnat verrattiin työkaluihin. Japanin omissa muistiinpanoissa voi käyttää lyhyttä muotoa 混率, sovelluksen nimike on 素材・混用率. Italiaksi laskurin otsikko on Righe, yksikön nimi righe. Kirjainkoot tarkistettiin sovelluksen lähteestä.

### Esimerkkejä toisella kierroksella tehdyistä korjauksista

| Kieli ja sivu | Ennen | Nyt | Miksi |
|---|---|---|---|
| [Japani, sukat](src/content/articles/ja/kutsushita-no-amikata.md) | 脚の長さ | 靴下の丈 | Jäljellä oleva lanka ratkaisee, miten pitkän sukan voi neuloa. Jalan pituus ei muutu. [Sabi](https://www.ravelry.com/patterns/library/sabi-2) ja [ぽてとと](https://potetoto.com/opal6socks/) |
| [Korea, pudonnut silmukka](src/content/articles/ko/ppajin-ko.md) | 빠진 코 아래로 | 빠진 코 위로 | Purkautuneiden kerrosten poikkilangat ovat talteen otettavan silmukan yläpuolella. Ohje etenee alimmasta langasta ylöspäin. [Slow Melodii](https://www.slowmelodii.com/product/cocoknits-%EC%BD%94%EC%BD%94%EB%8B%88%EC%B8%A0-%EB%9C%A8%EA%B0%9C-%EC%88%98%EC%A0%95-%EB%B0%94%EB%8A%98/170/category/1/display/2/?icid=MAIN.product_listmain_1) |
| [Espanja, mallitilkku](src/content/articles/es/medir-la-muestra.md) | contar medios puntos | contar fracciones de punto | Silmukan osa otetaan laskussa huomioon. Medio punto on myös [virkkaustermi](https://crochetconsole.com/medio-punto-o-punto-bajo-a-crochet/). |
| [Italia, lisäykset ja kavennukset](src/content/articles/it/distribuire-aumenti-e-diminuzioni.md) | Sul rovescio il calcolo resta lo stesso. | Se devi aumentare o diminuire su una maglia a rovescio, il calcolo resta lo stesso. | Nurjan silmukan voi neuloa työn kummalla puolella tahansa. [Lana Gatto](https://www.lanagatto.it/wp-content/uploads/2024/12/Booklet_3_AI_2024-2025_IT.pdf#page=7) |
| [Brasilian portugali, Magic Loop](src/content/articles/pt-BR/tipos-de-agulhas.md) | Reposicione o trabalho. | Gire o trabalho até o segundo grupo ficar na frente e as pontas voltarem a apontar para a direita. | Ohje kertoo, missä silmukoiden ja puikonkärkien pitää olla ennen toisen puolikkaan neulomista. [Pris Lopes](https://craftroomideas.com.br/2018/02/23/como-tricotar-com-laco-magico/) |
| [Portugalin portugali, silmukoiden poimiminen](src/content/articles/pt/levantar-malhas.md) | banda dos botões | carcela dos botões | Napituslistasta käytetään [portugalilaisen neuleohjeen](https://rosarios4.com/wp-content/uploads/2019/05/MONOFOLHA_224-3.pdf#page=3) termiä. |

Lisää paikallisia lähteitä ja käyttöesimerkkejä on päivitetty oppaisiin [ja](JAPANESE_TRANSLATION_GUIDE.md), [ko](KOREAN_TRANSLATION_GUIDE.md), [es](SPANISH_TRANSLATION_GUIDE.md), [it](ITALIAN_TRANSLATION_GUIDE.md), [pt-BR](BRAZILIAN_PORTUGUESE_TRANSLATION_GUIDE.md) ja [pt](EUROPEAN_PORTUGUESE_TRANSLATION_GUIDE.md).

### Toisen kierroksen tekninen varmennus 27.12.2026

- `npm run verify:localization` päättyi onnistuneesti korjausten jälkeen. Kaikki 319 testiä läpäistiin, yhtään ei ohitettu. Astro ilmoitti kaksi aiempaan `http-cache-semantics`-toteutukseen liittyvää huomautusta. Virheitä ja varoituksia oli nolla. ESLint, Prettier ja paikallinen tuotantokooste läpäistiin. Testejä tai julkaisuehtoja ei muutettu.
- [SEO-tarkistus](reports/seo-localization-gate.md) läpäistiin. Paikallisesti tarkistettiin 718 HTML-sivua ja julkisesti 411 sivua. Kummassakaan ei ollut SEO-virheitä tai varoituksia. [Osoitevertailu](reports/url-parity-audit.md) vahvisti, että kaikki 411 julkista osoitetta säilyivät. Uusia paikallisia osoitteita on 306, jokaisella kielellä 6 työkalua, 38 artikkelia, 2 listausta ja 5 kategoriaa. Paikallisen sivukartan kaikki 717 osoitetta ovat samat kuin tarkistuksen alussa.
- Kaikkien 228 artikkelin tiedostopolut, käännösavaimet, kategoriat, järjestys, päivämäärät ja Markdown-linkkien kohteet täsmäsivät alkutilanteeseen. Jokaisessa kielessä on 38 yksilöllistä otsikkoa, selainotsikkoa ja kuvausta. Muutoksia tuli 217 artikkeliin. Japanissa muuttui 28 tekstiä, italiassa 37 ja muissa kielissä 38 kussakin. Numeroiden esitystä verrattiin myös vanhaan paikalliseen koosteeseen. Esimerkiksi sukan paria kuvaava 2枚分 vaihtui muotoon 両足分 ja espanjan poimintaesimerkin välivaiheet kirjoitettiin näkyviin. Laskentaa ei muutettu.
- Chrome ja Playwright avasivat kaikki 306 osoitetta sekä 320 että 1366 pikselin leveydellä. Kaikki 612 tarkistusta läpäistiin. Tarkistettiin pääotsikko, kuvaus, kieli, canonical, kielilinkkien vastaavuus, valikoiden avaus, avattavat sisällöt, kuvien alt-attribuutit ja vaakasuuntainen ylivuoto. Koeajossa havaitun kysymysrivin 9 pikselin mittaeron aiheutti avauskuvakkeen kääntyminen. Teksti pysyi reunojen sisällä. Ulkoasua ei muutettu.
- Kaikki 36 työkalua kokeiltiin 320 pikselissä. Luontilaskurissa kokeiltiin tyhjää syötettä, sen korjaamista ja tulosta sentteinä ja tuumina. Langanmenekissä verrattiin 133 esimerkkiä kummassakin yksikössä kuudella kielellä, yhteensä 1 596 tulosta. Tarkistettiin myös molemmat puuttuvat vaihtoehdot. Puikkohaussa käytiin läpi kaikki 39 millimetrikokoa, lankahaussa 8 luokkaa ja sanastoissa 54 lyhennettä sekä ryhmäsuodattimet kieltä kohti. WPI-kokeissa olivat mukana virhe, luokkien väli ja päällekkäiset luokat. Kokotaulukoissa tarkistettiin välilehdet, mobiilivalinnat, näppäimistöohjaus, mittayksiköt ja kuusi vahvistamatonta arvoa. Selaimet ja paikalliset testipalvelimet suljettiin.

### Arvion rajat

Tarkistuksen teki tekoäly. Äidinkieliset neulojat eivät ole tarkistaneet tekstejä, eikä kaikkia ohjeita ole koeneulottu. Suunnittelijoiden lyhenteet, kantapään osien nimet, korean lainasanojen kirjoitusasut ja espanjan alueelliset termit vaihtelevat. Ohjeen oma merkkiselite ratkaisee. Selaintestit tehtiin automaattisesti Chromessa. Fyysistä puhelinta, erillistä ruudunlukijaa tai jokaisen ulkoisen lähdesivun saatavuutta ei testattu. Julkaisua ei tehty.

## Kielentarkistus 27.12.2026

Tämä on erillinen uusintakierros. Yllä olevat erämerkinnät kuvaavat aiempaa työtä. Viiva tarkoittaa odottavaa, K keskeneräistä ja X luettua, lähteisiin verrattua ja tarvittaessa korjattua sisältöä. Viimeiset rivit koskevat listauksia, kategorioita, yhteisiä tekstejä ja loppuvertailua. Teknisten tarkistusten tulokset kirjataan erikseen. Kyseessä on tekoälyn tekemä arvio.

| Erä | Sisältö | ja | ko | es | it | pt-BR | pt |
|---|---|---|---|---|---|---|---|
| T1 | castOnCalculator | X | X | X | X | X | X |
| T2 | yarnEstimator | X | X | X | X | X | X |
| T3 | needleSizeChart | X | X | X | X | X | X |
| T4 | yarnWeightChart | X | X | X | X | X | X |
| T5 | knittingAbbreviations | X | X | X | X | X | X |
| T6 | knittingSizeCharts | X | X | X | X | X | X |
| A01 | how-to-measure-knitting-gauge | X | X | X | X | X | X |
| A01 | gauge-swatch-step-by-step | X | X | X | X | X | X |
| A02 | what-is-gauge-in-knitting | X | X | X | X | X | X |
| A02 | gauge-doesnt-match | X | X | X | X | X | X |
| A03 | how-many-stitches-to-cast-on | X | X | X | X | X | X |
| A03 | increase-decrease-evenly | X | X | X | X | X | X |
| A04 | best-yarn-for-beginners | X | X | X | X | X | X |
| A04 | how-much-yarn-do-i-need | X | X | X | X | X | X |
| A04 | how-to-read-yarn-label | X | X | X | X | X | X |
| A05 | yarn-for-sweater | X | X | X | X | X | X |
| A05 | yarn-for-blanket | X | X | X | X | X | X |
| A06 | how-to-substitute-yarn | X | X | X | X | X | X |
| A06 | yarn-weight-substitution | X | X | X | X | X | X |
| A07 | yarn-fibers-compared | X | X | X | X | X | X |
| A07 | identify-mystery-yarn | X | X | X | X | X | X |
| A08 | circular-vs-straight-vs-dpn | X | X | X | X | X | X |
| A08 | knitting-needle-materials | X | X | X | X | X | X |
| A08 | needle-size-for-beginners | X | X | X | X | X | X |
| A09 | knit-first-scarf | X | X | X | X | X | X |
| A09 | how-to-read-knitting-pattern | X | X | X | X | X | X |
| A09 | fix-dropped-stitches | X | X | X | X | X | X |
| A10 | why-knitting-curls | X | X | X | X | X | X |
| A10 | join-new-ball-of-yarn | X | X | X | X | X | X |
| A10 | knitting-pattern-repeats | X | X | X | X | X | X |
| A11 | knitting-pattern-sizes-and-fit | X | X | X | X | X | X |
| A11 | at-the-same-time-knitting | X | X | X | X | X | X |
| A11 | how-to-block-knitting | X | X | X | X | X | X |
| A12 | seam-knitted-pieces | X | X | X | X | X | X |
| A12 | pick-up-stitches | X | X | X | X | X | X |
| A13 | how-to-knit-hat | X | X | X | X | X | X |
| A13 | how-to-knit-socks | X | X | X | X | X | X |
| A14 | best-knitting-apps | X | X | X | X | X | X |
| A14 | track-rows-knitting | X | X | X | X | X | X |
| A14 | organize-knitting-projects | X | X | X | X | X | X |
| A15 | digital-vs-physical-row-counters | X | X | X | X | X | X |
| A15 | free-knitting-calculators | X | X | X | X | X | X |
| A16 | essential-knitting-tools | X | X | X | X | X | X |
| A16 | track-knitting-time | X | X | X | X | X | X |
| L | toolsIndex | X | X | X | X | X | X |
| L | articlesIndex | X | X | X | X | X | X |
| K | gauge-calculations | X | X | X | X | X | X |
| K | yarn | X | X | X | X | X | X |
| K | needles | X | X | X | X | X | X |
| K | techniques | X | X | X | X | X | X |
| K | app-tools | X | X | X | X | X | X |
| Y | Yhteiset tekstit ja kuvat | X | X | X | X | X | X |
| V | Koko kielen yhtenäisyys | X | X | X | X | X | X |

### Havainnot ja lähteet

Aloitus haarassa `codex/play-aluehinnat`. Paikallisessa sivukartassa oli ennen muutoksia 717 osoitetta. Artikkelit luetaan kielittäin ja verrataan sen jälkeen englannin ja suomen lähteisiin. Työkalut, listaukset, navigaatio, tekstit ja lopputarkistukset käsitellään yhteisesti. Kaikki työ tehdään paikallisesti.

Ensimmäisessä vertailussa luettiin kaikkien kuuden kielen työkalut, hakemistot, kategoriat ja yhteiset tekstit. Korjaukset ovat kesken. Artikkeleissa täsmennettiin jo esimerkiksi japanin 色番 (värinumero), korean 앞단 (neuletakin etureunus) ja espanjan lazada (langankierto) erona työn takaa kulkevaan lankaan. Lähteinä [Hamanaka](https://www.hamanaka.co.jp/qa/teami_q01.html?TB_iframe=true&height=400&keepThis=true&width=410), [1988 Cardigan](https://www.ravelry.com/patterns/library/1988-cardigan) ja [Pim, pam, teje](https://pimpamteje.com/consejos-para-tejer-colorwork/).

Japanin, korean ja espanjan kaikki 38 artikkelia kieltä kohden tarkistettiin. Esimerkiksi toisen sukan aloitus vaihtui koreaksi ilmauksesta 두 번째 코를 잡아 보세요 muotoon 나머지 한 짝의 시작 코를 잡아 보세요. Japanin ja korean suljetun neuleen kerros on ohjeessa 段 tai 단. Laskurin käyttöliittymään viitatessa noudatetaan sovelluksen sanamuotoa. Ks. [amirisu](https://shop.amirisu.com/blogs/essays-1/article-153), [바늘이야기](https://banulpost.com/view.php?it_idx=215) ja [Amelie Vest](https://www.ravelry.com/patterns/library/amelie-vest).

Langanmenekin vertailussa erotettiin valmiin sukan mitat jalan mitoista sekä kahden yhdessä neulottavan langan yhteispituus yhden langan määrästä. Korjattiin yhden silmukan yksikkö neljässä kielessä ja Brackenin suljettu neule, esimerkiksi 28 ferri → 28 giri. Vertailukohtina [Bracken](https://www.ravelry.com/patterns/library/bracken-14) ja [mallitietojen lähdemuistiinpanot](yarn-estimator-data.md#tin-can-knits--bracken). Lyhenteissä erotettiin yhdessä ja erikseen nostetut silmukat. [Tejer en inglés](https://tejereningles.es/cdd/), [Unfilodi](https://www.unfilodi.com/betta-s-knitionary) ja [Lana Gatto](https://www.lanagatto.it/wp-content/uploads/2025/04/Booklet_PE_FILATICLASSICI2025_IT.pdf#page=3) tukevat termejä.

Kaikkien 36 työkalun, 12 hakemiston, 30 kategorian ja yhteisten tekstien kielikierros valmistui. Selaintestien tulokset ovat alla. Portugalissa erotettiin meia (M), malha (m), liga (L), ponto mousse ja kavennukset PPM ja Macv. Brasiliassa käytettiin ilmauksia ponto meia, ponto tricô, cordões de tricô ja mate duplo centrado. Lähteinä [Rosários 4](https://rosarios4.com/abreviaturas/), [Filipa Carneiro](https://rosarios4.com/wp-content/uploads/2024/03/Tutorial_395_Rosarios4_Filipa_Carneiro_Lenco_Camomila_PT.pdf#page=3), [Círculo](https://www.circulo.com.br/receitas/coelha-trico) ja [Pingouin](https://blog.pingouin.com.br/meia-dengo-em-topdown-de-trico-com-o-fio-dengo/). WPI-tunnistimessa säilytettiin nykyinen laskenta ja selitys sen erosta [CYC:n yhdeksään luokkaan](https://www.craftyarncouncil.com/standards/yarn-weight-system).

Loppuvertailussa yhtenäistettiin muun muassa italian gambale (sukan varsi), espanjan punto jersey revés ja korean 손모아 장갑 ([바늘이야기](https://www.banul.co.kr/m/product.html?branduid=10700121)). Työkalujen ensimmäisessä selaintestissä kokeiltiin kuudella kielellä silmukkalaskurin molemmat yksiköt ja virhe, 133 lankamäärää kahdessa yksikössä sekä puuttuvat vaihtoehdot, puikkohaku, WPI-tulokset, lyhennehaku ja kokotaulukoiden välilehdet. Tarkistettiin myös valikko ja työkalujen asettelu 320 ja 1366 pikselin leveyksillä. Kaikki 36 työkalua läpäisivät nämä kokeet.

### Koko kierroksen yhteenveto

Kuusi kielikohtaista loppuvertailua tehtiin. Kaikki 228 artikkelia luettiin ensin kohdekielellä. Sen jälkeen rakennetta, lukuja ja ohjeiden merkitystä verrattiin englantiin ja suomeen. Mittayksiköiltään erilaisia esimerkkejä ei yhdenmukaistettu mekaanisesti. Esimerkiksi italian 22 silmukan mallikerran välivaiheet ja korean seitsemän kerän yhteispaino 350 g tarkennettiin. Sovellusvertailun suomenkielinen versio oli vanhempi, joten tuoreemman englanninkielisen vertailun sisältö ja ajankohta säilytettiin.

| Kieli ja lähteet | Esimerkki ja tarkennettavaa |
|---|---|
| [Japani](JAPANESE_TRANSLATION_GUIDE.md) | 同じ生成りでも → 同じ色番でも. Sama värinumero ei takaa samaa värjäyserää. Kolmen puikon päättely kuvataan työvaiheina, koska かぶせはぎ voi tarkoittaa myös erilaista yhdistämistapaa. |
| [Korea](KOREAN_TRANSLATION_GUIDE.md) | 두 번째 코 → 나머지 한 짝의 시작 코. Luodaan toisen sukan aloitussilmukat. Leikkauskohdan vahvistamisesta ja leikkausvaroista kerrotaan omin sanoin, koska 스틱-nimitys vaihtelee. |
| [Espanja](SPANISH_TRANSLATION_GUIDE.md) | formando una lazada larga → Vuelve a llevar la hebra hasta el extremo derecho por detrás de la labor. Lanka viedään työn takaa langankiertoa tekemättä. Hilera ja vuelta vaihtelevat alueittain, joten ohje kertoo myös työtavan. |
| [Italia](ITALIAN_TRANSLATION_GUIDE.md) | Se hai raddoppiato più maglie → Se hai lavorato più maglie a filo doppio. Kaksinkertainen lanka erotettiin lisäyksistä. Aumento intercalato ja intercalare esiintyvät rinnakkain lähteissä. Sivustolla käytetään ensimmäistä. |
| [Brasilian portugali](BRAZILIAN_PORTUGUESE_TRANSLATION_GUIDE.md) | curva do calcanhar → virada do calcanhar. Kantapään kääntö erotetaan kiilasta. SSK ja mate simples saattavat olla ohjeissa samannimisiä, mutta työvaiheet eroavat. |
| [Portugalin portugali](EUROPEAN_PORTUGUESE_TRANSLATION_GUIDE.md) | ponto de liga → ponto mousse ainaoikeassa neuleessa. Nurja silmukka on malha de liga. Sukassa nesga tarkoittaa kiilaa, jonka kavennukset myös selitetään. |

Kielioppaissa on lähteet, alueelliset vaihtoehdot ja sovelluksen erilliset käyttöliittymätermit. Oman neuleohjeen lyhenneselite ratkaisee työvaiheen. Äidinkielinen ihminen ei ole tarkistanut tekstejä.

### Tekninen varmennus 27.12.2026

- `npm run verify:localization` läpäistiin viimeisten korjausten jälkeen. Astro tarkisti 189 tiedostoa ja ilmoitti 0 virhettä, 0 varoitusta ja 2 vihjettä. ESLint, Prettier ja 319 testiä läpäistiin. WPI-testi tarkistaa nyt myös, että Jumbo esiintyy tuloksessa vain kerran ja Worsted/Aran säilyy nimivaihtoehtona.
- [Kieliversioiden tarkistusraportti](reports/seo-localization-gate.md) ja [osoitevertailu](reports/url-parity-audit.md) vahvistivat 411 nykyistä ja 306 uutta osoitetta, 0 poistoa ja 0 estettä. Paikallinen SEO-tarkistus kattoi 718 HTML-sivua ja julkinen tarkistus 411 sivua. Kummassakaan ei ollut virheitä eikä varoituksia. Paikallisen sivukartan 717 osoitetta vastasivat tarkistusta edeltävää joukkoa. Kaikissa kielissä on 51 sivua ja 38 yksilöllistä artikkeliavainta. Kaikkien 228 artikkelin käännösavaimet ja Markdown-linkkien kohteet täsmäsivät alkutilanteeseen.
- Paikallisen tuotantokoosteen 306 sivua avattiin automaattisesti Chromessa 320 ja 1366 pikselin leveyksillä. Tarkistettiin sivun leveys, otsikot, kuvaukset, canonical- ja kielilinkit, valikot, avattavat sisällöt ja tekstin ylivuodot. Jokaisella kielellä kokeiltiin myös valikon ja kielivalinnan avaamista molemmilla leveyksillä. Kaikki 36 työkalua testattiin 320 pikselissä. Langanmenekissä käytiin läpi 133 esimerkkiä sekä metreinä että jaardeina jokaisella kielellä, yhteensä 1 596 tulosta.
- Kahdessa korean artikkelissa lihavoinnin tähdet jäivät näkyviin sulkujen ja partikkelin rajalla. Korjausten jälkeen molemmat sekä japanin tarkoituksellinen toistomerkki tarkistettiin selaimessa uudelleen kummallakin leveydellä. Lisäksi tarkistettiin kaikkien 306 sivun lopullinen HTML tekstimuotoilun jäänteiden varalta. Uusinnassa ei havaittu virheitä. Selaimet ja paikalliset palvelimet suljettiin. Tämä oli automaattinen selaintarkistus, ei käsin tehty kuvavertailu.
- Ei julkaisua, Git-committia, etäpäivityksiä, PR:ää eikä sovelluksen julkaisuasetusten muutoksia. Julkaisua odotetaan edelleen.

## Työloki

### 27.12.2026 | Lähtötilanne

Projektissa on ennestään keskeneräisiä muutoksia haarassa `codex/play-aluehinnat`. Sovelluksen kielilista ja tuotannon sivukartta tarkistettu. Alkuperäisten 304 artikkelin kieliparit ja polut täsmäsivät, 5/5 artikkelijärjestelmän testiä läpäisty. Työ alkaa japanin koekokonaisuudesta.

### 27.12.2026 | Japani T1 ja A01

**Viimeinen tarkistus.** `npm run verify` läpäisty. Astro tarkisti 171 tiedostoa ja ilmoitti kaksi ennestään käytössä olevaan `http-cache-semantics`-kirjastoon liittyvää vihjettä, ei virheitä eikä varoituksia. ESLint, Prettier ja 251 testiä läpäistiin. Paikallinen tuotantoversio sisälsi 412 rakennettua sivua ja sivukartassa oli 411 osoitetta. Japanin sivuja ei syntynyt eikä rakennetusta HTML:stä löytynyt japanin kielilinkkejä. `git diff --check` läpäisty muutetuille seuratuille tiedostoille. Eräluettelon 38 yksilöllistä artikkeliavainta vastaavat englannin tiedostoja, työkaluja on kuusi ja tämän tiedoston paikalliset linkit tarkistettiin. Sovelluksen ja verkkosivuston pysyvä kattavuustesti kuuluu vaiheeseen 8 ja on vielä tekemättä.

| Sivu | Lähdetiedosto | Paikallinen osoite komennolla `npm run dev` |
|---|---|---|
| ツール一覧 | [Työkalureitti](src/pages/ja/tools/%5B...slug%5D.astro) | `/ja/tools/` |
| 作り目の計算 | [Silmukkalaskuri](src/components/japanese-tools/JapaneseCastOnPage.astro) | `/ja/tools/tsukurime/` |
| 記事一覧 | [Artikkelireitti ja kategoriat](src/pages/ja/articles/%5B...slug%5D.astro) | `/ja/articles/` |
| スワッチの編み方 | [Mallitilkun neulominen](src/content/articles/ja/swatch-no-amikata.md) | `/ja/articles/swatch-no-amikata/` |
| ゲージの測り方 | [Neuletiheyden mittaaminen](src/content/articles/ja/gauge-no-hakarikata.md) | `/ja/articles/gauge-no-hakarikata/` |

**Sanasto ja oma kielentarkistus.** [Oppaassa](JAPANESE_TRANSLATION_GUIDE.md) on lähteet sekä sovelluksen vertailukohdat. Lukijan työnkulku on kokeiltu tilkusta mittaukseen ja laskuriin. Sanavalinnoissa erotellaan tekeminen, valmis tilkku ja mitattu tiheys. Esimerkeissä 30 mitattavaa silmukkaa ja 3 reunasilmukkaa molemmin puolin tekevät 36 silmukkaa. Tiheydellä 21,5 silmukkaa 10 sentillä 20 cm:n leveys antaa 43 silmukkaa ennen laskurin pyöristystä ja 44 sen jälkeen. Äidinkielisen neulojan arviota eikä fyysistä koeneulontaa ole tehty.

**Esikatselu.** [Reittien](src/i18n/routes.ts) `previewJa` rajaa keskeneräisen kielen kehitystilaan. Artikkelit ovat luonnoksia. Niitä ei ole lisätty julkiseen käännöskarttaan. Kummankin tiedoston päiväys seuraa alkuperäistä artikkelia. Viidestä kategoriasta vain neuletiheydessä on vielä sisältöä. Yhteiset sivupohjat, japaninkieliset päivämäärät, kuvien tekstivastineet, navigaatio ja kysymysten avaus ovat käytössä. Laskurin laskentasääntö säilyi ennallaan. Uudet artikkeliavaimet päivitetään [luonnosten testiin](scripts/article-system.test.mjs). Vanhojen 304 artikkelin kattavuus tarkistetaan erikseen.

**Selaintarkistus.** Chrome ja Playwright, 320, 390 ja 1366 pikseliä. Kymmenen japaninkielistä osoitetta avautui ilman vaakasuuntaista ylivuotoa. Kolmen sisältösivun väliset linkit toimivat molempiin suuntiin. Tarkistettu kielen ja osoitteiden metatiedot, kuvien tekstivastineet, 5 + 5 + 4 avautuvan kysymyksen määrä sekä ensimmäisen avaaminen kullakin sivulla. Tyhjät kentät antoivat japaninkielisen virheilmoituksen. Korjattu syöte, desimaalit, lisäys ja vähennys, tuumat, parilliseen pyöristys ja nollatulos tarkistettu. Paikallinen Astro ei tarjoa Cloudflaren `/cdn-cgi/trace`-maantunnistusta. Sen 404 käsiteltiin sivun omalla varatoiminnolla. Ei muita sivu- tai resurssivirheitä viimeisessä tarkistuksessa.

**Täydennykset tuleviin eriin.** Mittausartikkeliin lisätään linkit T2:een, T3:een ja A02:n yleisartikkeliin. Tilkkuartikkeliin lisätään A02:n poikkeavan tiheyden ohje sekä A11:n viimeistelyohje, kun kohteet ovat olemassa. Ennen julkaisua tarvitaan myös virallinen japaninkielinen Google Play -merkki. Projektista puuttui japaninkielinen kuvatiedosto, joten julkaisun jälkeisen merkin väliaikainen kuva on englanninkielinen ja sen tekstivastine japaniksi. Ennen julkaisua näkyvä teksti on japaniksi. Julkaisuvaiheessa poistetaan japanin esikatselurajaus, lisätään hyväksytyt reitit ja vaihdetaan eristyksen testi julkisen kattavuuden testiin. Mitään ei ole julkaistu.

### 27.12.2026 | Japani T2

**毛糸の使用量の目安** on [langanmenekin vertailu](src/components/japanese-tools/JapaneseYarnEstimatorPage.astro). Paikallinen osoite on `/ja/tools/keito-no-shiyouryou/` komennolla `npm run dev`. [Japanin työkalureitti](src/pages/ja/tools/%5B...slug%5D.astro) valitsee sivun työkalun avaimella. [Esikatselureitti](src/i18n/routes.ts) tuo T2:n myös alatunnisteeseen. Työkalukortti ja linkit [mittausartikkelin](src/content/articles/ja/gauge-no-hakarikata.md) ja T2:n välillä toimivat.

**Sanasto ja oma kielentarkistus.** [Kielioppaassa](JAPANESE_TRANSLATION_GUIDE.md) ovat japanilaiset lähteet ja sovelluksen vertailukohdat. Sivustolla lukija tarkistaa valitun ohjeen lankamäärän. Sovelluksen 必要な糸量の計算 laskee kerämäärän käyttäjän antamista tiedoista. Esimerkissä 750 metriä vastaa viittä 150 metrin kerää tai kahta ja puolta 300 metrin kerää, jolloin ostetaan kolme kokonaista kerää. [Valitsimien](src/components/YarnEstimator.astro) ja [tulostekstien](src/i18n/yarnReference.ts) tarkistuksessa erotettiin valmiit mitat vartalon mitoista, ohjeen tarve varatusta määrästä ja yhdessä neulottavien lankojen osuudet toisistaan. Ohjeiden nimet, kokomerkinnät ja alkuperäiset määrät säilyivät. [Yhteistä aineistoa ja laskentaa](src/lib/yarnReferences.ts) ei muutettu. Ulkopuolista äidinkielisen neulojan arviota ei ole tehty.

**Selaintarkistus.** Chrome ja Playwright, leveydet 320, 390 ja 1366 pikseliä. Tarkistettu listan, T1:n, T2:n ja mittausartikkelin reitit, kieli, canonical, T2:n tekstivastine ja kenttien nimet, tuloksen ilmoitusalue, näppäimistökäyttö, molemmat avautuvat kysymykset ja tekstin mahtuminen. Kaikilla leveyksillä kokeiltiin vaihteluväli, kahden langan yhteismäärä, kaksi vertailua vailla olevaa työtyyppiä, jokainen tyhjä valinta, väärä koko ja virheellinen yksikkö sekä onnistunut uusi valinta. Lyhyt 該当なし näkyy valikoissa ja koko ohje tulosalueella. Lisäksi 320 pikselissä kaikki 133 tapausta 19 ohjeesta tarkistettiin sekä metreinä että jaardeina, yhteensä 266 tulosta. Luvut, tiheydet, materiaalit ja lähdelinkkien osoitteet täsmäsivät aineistoon. Englannin ja suomen oletustulos ja puuttuva vertailu tarkistettiin myös. Paikallisen Cloudflare-maantunnistuksen odotetun 404-vastauksen lisäksi ei havaittu sivu- tai resurssivirheitä.

**Projektin tarkistus.** `npm run test:articles` 15/15, `npm run test:yarn-labels` 30/30, `npm run check` ja `npm run verify` läpäisty. Astro tarkisti 172 tiedostoa, 0 virhettä, 0 varoitusta ja kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier ja 253 testiä läpäisty. Paikallisen tuotantoversion 412 HTML-sivulla ja 411 osoitteen sivukartassa ei ollut japanin reittejä tai kielilinkkejä. Kahdeksalla julkisella kielellä säilyivät 48 työkalua ja 304 artikkelia. `git diff --check` läpäisty erän seuratuissa tiedostoissa. Esikatselupalvelin ja testiselain suljettiin. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on T3. Mittausartikkelista puuttuvat vielä T3:n ja A02:n yleisartikkelin linkit. Tilkkuartikkelista puuttuvat A02:n poikkeavan tiheyden ohje ja A11:n viimeistelyohje. Linkitä T2 myös A04:n langanmenekki- ja vyöteohjeisiin niiden valmistuessa. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua.

### 27.12.2026 | Japani T3

**棒針の号数と太さの対応表** on [puikkokokojen vertailutaulukko](src/components/japanese-tools/JapaneseNeedleSizeChartPage.astro). Paikallinen osoite on `/ja/tools/boubari-no-gousuu/` komennolla `npm run dev`. [Esikatselureitti](src/i18n/routes.ts), [työkalulista ja sivuvalinta](src/pages/ja/tools/%5B...slug%5D.astro), alatunniste ja [mittausartikkelin](src/content/articles/ja/gauge-no-hakarikata.md) linkit molempiin suuntiin on tarkistettu. [Kuvan tekstivastine](src/lib/knitwork.ts) kuvaa tummanharmaata tilkkua, jossa on valkoisia palloja.

**Sanasto ja oma kielentarkistus.** [Kielioppaaseen](JAPANESE_TRANSLATION_GUIDE.md) lisättiin Cloverin ja Tulipin kokotiedot, japanilaisia neuleohjeita ja sovelluksen sanasto. Esimerkeissä erotetaan puikon halkaisija, pyöröpuikon pituus ja sukkapuikkojen lukumäärä. Japanin 6号 on 3,9 mm, US 6 on 4,0 mm ja perinteinen UK 6 on 5,0 mm. Lankaluokkien englanninkieliset nimet säilytettiin vyötteiden lukemista varten. T3:ssa selitetään vanhan kahdeksan luokan ja uuden yhdeksän luokan ero. [Yhteinen numerodata](src/lib/toolReferenceData.ts) säilyi ennallaan. Ulkopuolista äidinkielisen neulojan arviota ei ole tehty.

**Selaintarkistus.** Chrome ja Playwright, leveydet 320, 390, 600, 601, 640, 768 ja 1366 pikseliä. Kaikki 39 riviä ja 195 solua verrattiin yhteiseen aineistoon. Korteissa otsikot tulivat taulukosta ja vastasivat sarakkeita. Lyhyemmät otsikot poistivat tablettileveydellä havaitun sivuttaisvierityksen. 320 pikselissä [haku](src/lib/toolSearch.ts) tarkistettiin kaikilla 39 millimetrimitalla, 23 US-, 17 UK- ja 16 japanilaisella merkinnällä. Leveyksillä 320, 390 ja 1366 tarkistettiin myös täyslevyiset merkit, nollien erottelu, US 17:n ja 19:n useat vastineet, tyhjä ja virheellinen haku, uusi onnistunut haku, haun tyhjennys näppäimistöllä, neljä avautuvaa kysymystä, metatiedot, kuva ja linkit. Hakukentän nimi ja tulosalueen tekstit tarkistettiin selaimessa. Varsinaista ruudunlukijaa ei käytetty. T1 ja T2 sekä englannin ja suomen puikkotaulukoiden haku tarkistettiin. Ainoa odotettu 404 oli paikallisen esikatselun `/cdn-cgi/trace`. Testiselain ja esikatselupalvelin suljettiin.

**Projektin tarkistus.** `npm run test:articles` 15/15, `npm run test:design` 147/147, `npm run check` ja `npm run verify` läpäisty. Astro tarkisti 173 tiedostoa, 0 virhettä, 0 varoitusta ja kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier, 254 testiä ja `git diff --check` erän seuratuissa tiedostoissa läpäisty. Paikallisen tuotantoversion 412 HTML-sivulla ja 411 osoitteen sivukartassa ei ollut japanin reittejä tai kielilinkkejä. Kahdeksalla julkisella kielellä säilyivät 48 työkalua ja 304 artikkelia. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on T4. Lisää T3:een linkit T4:n lankavahvuuksiin ja A08:n puikkomateriaaleihin, kun kohteet valmistuvat. Mittausartikkeli odottaa A02:n yleisartikkelia, tilkkuartikkeli A02:n tiheysongelmien ohjetta ja A11:n viimeistelyohjetta. T2 odottaa A04:n langanmenekki- ja vyöteohjeita. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua.

### 27.12.2026 | Japani T4

**毛糸の太さの比較表** on [lankavahvuustaulukko](src/components/japanese-tools/JapaneseYarnWeightChartPage.astro), jossa käytetään [yhteistä WPI-tunnistinta](src/components/WpiIdentifier.astro). Paikallinen osoite on `/ja/tools/keito-no-futosa/` komennolla `npm run dev`. Tarkistettu [esikatselureitti](src/i18n/routes.ts), [työkalulista ja sivuvalinta](src/pages/ja/tools/%5B...slug%5D.astro), alatunniste, linkit [T3:een](src/components/japanese-tools/JapaneseNeedleSizeChartPage.astro) ja takaisin sekä linkit T1:een, T2:een ja mittausartikkeliin. [Kuvan tekstivastine](src/lib/knitwork.ts) kuvaa harmaata tilkkua, jossa on oranssia ja mustaa kirjoneuletta.

**Sanasto ja oma kielentarkistus.** [Kielioppaaseen](JAPANESE_TRANSLATION_GUIDE.md) lisättiin Hamanakan, DMC Japanin, sumirenoiro-neulojan ja sovelluksen sanastoa. 糸の太さ tarkoittaa langan paksuutta, 1玉の重さ kerän painoa ja 1インチあたりの巻き数 kierroksia 2,54 cm:n matkalla. Neuletiheys lasketaan neulotusta tilkusta. Esimerkiksi 並太 löytyy kahdesta luokasta. Lähin lanka valitaan tilkun ja ohjeen perusteella. [Yhteiset kahdeksan luokkaa](src/lib/toolReferenceData.ts) säilyivät. Sivulla selitetään, miksi 1–4 WPI kuuluu tässä Jumbo-luokkaan ja miten [nykyinen CYC-taulukko](https://www.craftyarncouncil.com/standards/yarn-weight-system) jakaa sen Jumbo- ja Giant-luokkiin. Ulkopuolista äidinkielisen neulojan arviota ei ole tehty.

**Selaintarkistus.** Chrome ja Playwright, leveydet 320, 390, 768, 769 ja 1366 pikseliä. Kaikki kahdeksan riviä avattiin näppäimistöllä. Vyötemerkintöjä, tiheyttä, millimetrejä, US-kokoja ja WPI-arvoja verrattiin yhteiseen aineistoon. Avatun rivin merkki ylitti käytettävissä olevan tilan enimmillään kolmella pikselillä. Korjauksen jälkeen ylitystä ei ollut. Leveyksillä 320, 390 ja 1366 tarkistettiin myös haku japanilaisilla ja kansainvälisillä nimillä, CYC-numeroilla ja täyslevyisillä merkeillä, tyhjä ja tulokseton haku, uusi haku, tyhjennys näppäimistöllä, neljä kysymystä, metatiedot, kuva ja linkit. WPI-tulokset tarkistettiin välillä 1–40 puolen yksikön välein (79 arvoa). 12 WPI antaa Fine-, Light- ja Medium-luokat, 4,5 WPI jää luokkien väliin. Myös tyhjä kenttä, virhetilat, korjattu arvo, pilkku ja piste, täyslevyiset numerot, kenttien nimet ja tulosilmoitukset tarkistettiin. Varsinaista ruudunlukijaa ei käytetty. Ilman JavaScriptiä taulukko ja mittausohje toimivat. Englannin ja suomen WPI-tulokset tarkistettiin. Ainoa odotettu 404 oli paikallisen esikatselun `/cdn-cgi/trace`. Testiselaimet ja esikatselupalvelimet suljettiin.

**Projektin tarkistus.** `npm run test:articles` 15/15, `npm run test:design` 152/152, `npm run check` ja `npm run verify` läpäisty. Astro tarkisti 174 tiedostoa, 0 virhettä, 0 varoitusta ja kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier, 259 testiä ja `git diff --check` erän seuratuissa tiedostoissa läpäisty. Paikallisen tuotantoversion 412 HTML-sivulla ja 411 osoitteen sivukartassa ei ollut japanin reittejä tai kielilinkkejä. Kahdeksalla julkisella kielellä säilyivät 48 työkalua ja 304 artikkelia. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on T5. Lisää T4:ään linkit A06:n langanvaihto-ohjeeseen ja A07:n vyötteettömän langan tunnistukseen, kun kohteet valmistuvat. T3 odottaa A08:n puikkomateriaaleja, T2 A04:n langanmenekki- ja vyöteohjeita, mittausartikkeli A02:n yleisartikkelia ja tilkkuartikkeli A02:n tiheysongelmien ohjetta sekä A11:n viimeistelyohjetta. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Kaikkien kielten taulukoiden ja tunnistimen siirto yhdeksään lankaluokkaan on erillinen muutos.

### 27.12.2026 | Japani T5

**棒針編みの略語** on [neulelyhenteiden hakusivu](src/components/japanese-tools/JapaneseKnittingAbbreviationsPage.astro). Paikallinen osoite on `/ja/tools/boubari-ryakugo/` komennolla `npm run dev`. Tarkistettu [esikatselureitti](src/i18n/routes.ts), [työkalulista ja sivuvalinta](src/pages/ja/tools/%5B...slug%5D.astro), alatunniste, [kuvan tekstivastine](src/lib/knitwork.ts) sekä linkit molempiin suuntiin [puikkotaulukon](src/components/japanese-tools/JapaneseNeedleSizeChartPage.astro) ja [mittausartikkelin](src/content/articles/ja/gauge-no-hakarikata.md) kanssa.

**Sanasto ja oma kielentarkistus.** [Kielioppaaseen](JAPANESE_TRANSLATION_GUIDE.md) kirjattiin japanilaisia valmistajien, neulejulkaisijan ja neulojien esimerkkejä. Vertailin niitä sovelluksen `abbr_`-teksteihin sekä englannin ja suomen sivuihin. Jokaisella 54 lyhenteellä on englanninkielinen selitys, japanilainen termi ja käytännön ohje. Japanin 左上2目一度 (k2tog) kertoo vasemman silmukan jäävän päälle, vaikka kavennus kallistuu oikealle. Selityksissä erotetaan myös ssk ja skp, sk2p ja s2kp, lisäysten suunnat, apupuikon sijainti sekä merkin asettaminen ja siirtäminen. Ulkopuolista äidinkielisen neulojan arviota ei ole tehty.

**Selaintarkistus.** Chrome ja Playwright, leveydet 320, 390, 768, 769, 980 ja 1366 pikseliä. Kaikki 54 merkintää ja niiden ryhmät täsmäsivät vertailuun eikä vaakasuuntaista ylitystä ollut. 320 pikselissä haettiin jokainen lyhenne sekä tavallisilla että täyslevyisillä merkeillä. Leveyksillä 320, 390 ja 1366 tarkistettiin japanin- ja englanninkieliset haut, yksikkö- ja monikkomuodot, kaikki seitsemän ryhmää ja koko lista, haun ja suodattimen yhdistäminen, tulokseton haku, uusi onnistunut haku ja tyhjennys näppäimistöllä. Samoin tarkistettiin neljä kysymystä, metatiedot, kuva, linkit, kenttien nimet, suodattimien valintatilat ja tulosilmoitukset. Varsinaista ruudunlukijaa ei käytetty. Ilman JavaScriptiä kaikki merkinnät näkyivät. Englannin ja suomen sivuilla tarkistettiin haku ja pitsisuodatin. Ainoa odotettu 404 oli paikallisen esikatselun `/cdn-cgi/trace`. Testiselain ja esikatselupalvelin suljettiin.

**Projektin tarkistus.** `npm run test:articles` 15/15, `npm run test:design` 153/153, `npm run check` ja `npm run verify` läpäisty. [Uusi testi](scripts/design-token-hygiene.test.mjs) vertaa lyhenteitä ja suodatinryhmiä englantiin. Astro tarkisti 175 tiedostoa, 0 virhettä, 0 varoitusta ja kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier, 260 testiä ja `git diff --check` erän seuratuissa tiedostoissa läpäisty. Paikallisen tuotantoversion 412 HTML-sivulla ja 411 osoitteen sivukartassa ei ollut japanin reittejä tai kielilinkkejä. Kahdeksalla julkisella kielellä säilyivät 48 työkalua ja 304 artikkelia. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on T6. T5 odottaa A09:n ohjetta neuleohjeen lukemiseen. T4 odottaa A06:n langanvaihto-ohjetta ja A07:n vyötteettömän langan tunnistusta, T3 A08:n puikkomateriaaleja ja T2 A04:n langanmenekki- ja vyöteohjeita. Mittausartikkeli odottaa A02:n yleisartikkelia ja tilkkuartikkeli A02:n tiheysongelmien ohjetta sekä A11:n viimeistelyohjetta. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani T6

**編み物のサイズ表** on [neuleiden kokotaulukkosivu](src/components/japanese-tools/JapaneseKnittingSizeChartsPage.astro). Paikallinen osoite on `/ja/tools/saizu-hyou/` komennolla `npm run dev`. Sivulla on kuusi välilehteä, kymmenen taulukkoa ja neljä kysymystä vastauksineen. Tarkistettu [esikatselureitti](src/i18n/routes.ts), [työkalulista ja sivuvalinta](src/pages/ja/tools/%5B...slug%5D.astro), alatunniste, [kuvan tekstivastine](src/lib/knitwork.ts) sekä linkit molempiin suuntiin [langanmenekkiarvion](src/components/japanese-tools/JapaneseYarnEstimatorPage.astro), [mittausohjeen](src/content/articles/ja/gauge-no-hakarikata.md) ja [tilkkuohjeen](src/content/articles/ja/swatch-no-amikata.md) kanssa.

**Sanasto ja oma kielentarkistus.** Vertailin japanilaisia neuleohjeita, sovelluksen `size_`-tekstejä sekä englannin ja suomen sivuja. Kirjasin [kielioppaaseen](JAPANESE_TRANSLATION_GUIDE.md) lähteet ja mittauskohdat. Sivulla erotetaan vartalon mitat, valmiin neuleen mitat ja väljyys. Esimerkiksi 胸囲 on ympärysmitta ja 身幅 tasolla mitattu leveys. Lasten US-koot erotetaan iästä ja japanilaisista pituuskoista. Ulkopuolista äidinkielisen neulojan arviota ei ole tehty.

**Luvut.** [Taulukkotesti](scripts/size-chart.test.mjs) tarkistaa myös japanin 291 mittaparia sekä kuusi ristiriitaista kohtaa senttimetreinä ja tuumina. Molemmissa yksiköissä säilytettiin alkuperäinen pyöristys. Craft Yarn Councilin PDF:n sivujen 17–18 mukaan naisten 5XL-koon olkavarren ympärys on 19,5 tuumaa ja miesten selän mitta päättyy lantioon. Kuuden selvittämättömän kohdan kummassakin yksikössä lukee 数値未確認. Arvoja ei päätelty muuntamalla.

**Selaintarkistus.** Chrome ja Playwright, leveydet 320, 390, 600, 601, 768 ja 1366 pikseliä. Kaikki 297 kohtaa täsmäsivät englannin aineistoon kummassakin yksikössä kaikilla leveyksillä. Tarkistettiin välilehdet, näppäimistö, sarakeotsikot, yksiköt, seitsemän mobiilivalitsimen kaikki 30 kokoa, valinnan säilyminen leveyttä vaihdettaessa sekä saavutettavat nimet, tilat ja puuttuvien lukujen selite. Varsinaista ruudunlukijaa ei käytetty. Korjattiin 601 pikselissä liian leveä kiinteä otsikkosarake. Leveimmät taulukot vierivät tarvittaessa omassa kehyksessään, sivu ei levinnyt vaakasuunnassa. Leveyksillä 320 ja 1366 tarkistettiin myös kysymykset ja niiden rakenteiset tiedot, kuva, metatiedot ja linkit. Englannin ja suomen sivuilla tarkistettiin miesten välilehti ja molemmat yksiköt. Ensimmäinen suomen kokeilu haki englannin välilehtitunnistetta. Uusinta oikealla `miehet`-tunnisteella läpäistiin. Ainoa odotettu 404 oli paikallisen esikatselun `/cdn-cgi/trace`. Testiselain ja esikatselupalvelin suljettiin.

**Projektin tarkistus.** `npm run test:articles` 15/15, `npm run test:design` 161/161, `npm run check` ja `npm run verify` läpäisty. Astro tarkisti 176 tiedostoa, 0 virhettä, 0 varoitusta ja kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier, 268 testiä ja `git diff --check` erän seuratuissa tiedostoissa läpäisty. Paikallisen tuotantoversion 412 HTML-sivulla ja 411 osoitteen sivukartassa ei ollut japanin reittejä tai kielilinkkejä. Kahdeksalla julkisella kielellä säilyivät 48 työkalua ja 304 artikkelia, joilla on 38 eri artikkeliavainta. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A02. Lisää mittausohjeeseen linkki neuletiheyden perusteisiin ja tilkkuohjeeseen linkki tiheysongelmien ratkaisuun. T6 odottaa A05:n puseron langanmenekkiohjetta. T5 odottaa A09:n ohjetta neuleohjeen lukemiseen, T4 A06:n langanvaihto-ohjetta ja A07:n vyötteettömän langan tunnistusta, T3 A08:n puikkomateriaaleja, T2 A04:n langanmenekki- ja vyöteohjeita sekä tilkkuohje A11:n viimeistelyohjetta. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A02

**[編み物のゲージとは？](src/content/articles/ja/gauge-to-wa.md)** käsittelee neulekäsialaa, käsialan muuttumista työn aikana, puikkoja, lankaa, mallineuletta, viimeistelyä ja väljyyttä. Paikallinen osoite on `/ja/articles/gauge-to-wa/`. **[ゲージが合わないときは？](src/content/articles/ja/gauge-ga-awanai.md)** auttaa arvioimaan mittauseron, kokeilemaan toista puikkoa ja ratkaisemaan, milloin myös muotoilua tai lankaa on syytä tarkistaa. Osoite on `/ja/articles/gauge-ga-awanai/`. Kummankin näkee komennolla `npm run dev`. Molemmat ovat luonnoksia. Avain, kategoria, järjestys (1 ja 3) ja päiväys 1.5.2026 vastaavat alkuperäisiä. Julkaistujen artikkelien käännöskarttaa ei muutettu.

**Sanasto ja oma kielentarkistus.** Tarkistin japaninkieliset tekstit, vertasin niitä englannin ja suomen versioihin sekä sovelluksen sanastoon ja täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md). 横ゲージ tarkoittaa leveyssuunnan silmukkatiheyttä ja 縦ゲージ korkeussuunnan kerrostiheyttä. Jos samalla matkalla on liikaa silmukoita, kokeillaan paksumpaa puikkoa. Jos niitä on liian vähän, kokeillaan ohuempaa. Tarkistin esimerkkien silmukka- ja kerrosmäärät, yksiköt, prosentit, puikkojen halkaisijat ja kavennusvälit. Kun 200 silmukkaa neulotaan tiheydellä 19 s / 10 cm, ympärys on noin 105,3 cm. Englannin US 3 on [puikkotaulukossa](src/lib/toolReferenceData.ts) 3,25 mm, Japanin 3号 on 3,0 mm. Ulkopuolista äidinkielisen neulojan arviota ei ole tehty.

**Linkit ja esikatselu.** Tarkistettu Chrome- ja Playwright-kokeessa leveydet 320, 390, 768 ja 1366 pikseliä. [Japanin artikkelilista](src/pages/ja/articles/%5B...slug%5D.astro) näyttää kolme ensimmäistä, ja linkki ほか1件を見る vie kaikki neljä ohjetta sisältävään kategoriaan. Tarkistettu järjestys, otsikot, metakuvaukset, avainsanat, päiväykset, canonical-osoitteet, rakenteiset tiedot, [kuvien tekstivastineet](src/lib/knitwork.ts) ja tekstin mahtuminen. Kaikki 7 ja 5 kysymystä avattiin näppäimistöllä. Varsinaista ruudunlukijaa ei käytetty. Leveyksillä 320 ja 1366 seurattiin molempiin suuntiin linkit A02:n juttujen välillä, A01:n molempiin ohjeisiin sekä työkaluihin T1, T2, T3 ja T6. Silmukkalaskurissa kokeiltiin virhettä ja uutta laskua, jossa 21,5 s / 10 cm ja 20 cm antoivat 44 silmukkaa.

**Korjatut havainnot.** Kahden puikkokoon lihavointimerkit näkyivät tekstissä. Viimeisen vastauksen toinen kappale jäi [kysymysosion](src/lib/articleFaqPlugin.mjs) ulkopuolelle. Korjattiin molemmat ja tarkistettiin selaimessa uudelleen. Ensimmäisen selainkokeen mittaus laski myös vinon tilkkukuvan reunat mukaan. Tarkennettu mittaus osoitti, että tekstit mahtuivat palstalle eikä sivu levinnyt vaakasuunnassa. Testissä vaihdettiin tavallisten kappaleiden ja kiinteiden kenttätunnisteiden tilalle sivun todelliset avattavat kysymykset ja laskurin kenttien nimet. Ainoa odotettu 404 oli paikallisen esikatselun `/cdn-cgi/trace`. Testiselain ja esikatselupalvelin suljettiin.

**Projektin tarkistus.** `npm run test:articles` 15/15, `npm run test:cast-on` 24/24, `npm run test:yarn-labels` 30/30, `npm run test:design` 161/161, `npm run check` ja `npm run verify` läpäisty. [Luonnosten tarkistus](scripts/article-system.test.mjs) kattaa neljä japaninkielistä artikkelia ja [tuotantoversion tarkistus](scripts/language-switcher.test.mjs) myös A02:n lähtösivut. Astro tarkisti 176 tiedostoa, 0 virhettä, 0 varoitusta ja kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier, 268 testiä ja `git diff --check` erän seuratuissa tiedostoissa läpäisty. Paikallisen tuotantoversion 412 HTML-sivulla ja 411 osoitteen sivukartassa ei ollut japanin reittejä tai kielilinkkejä. Kahdeksalla julkisella kielellä säilyivät 48 työkalua ja 304 artikkelia, joilla on 38 eri artikkeliavainta. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A03. Linkitä poikkeavan tiheyden ohje A06:n langanvaihtoon sekä perusteet A07:n kuituvertailuun, A08:n puikkomateriaaleihin ja A11:n viimeistelyohjeeseen, kun kohteet valmistuvat. T1 odottaa A03:n luontiohjetta, T2 A04:n langanmenekki- ja vyöteohjeita, T3 A08:n puikkomateriaaleja, T4 A06:n langanvaihtoa ja A07:n vyötteettömän langan tunnistusta, T5 A09:n ohjeenlukua, T6 A05:n puseron langanmenekkiä sekä tilkkuohje A11:n viimeistelyä. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A03

**[作り目は何目にする？](src/content/articles/ja/tsukurime-no-kazu.md)** auttaa valitsemaan aloitussilmukoiden määrän ja luontitavan. Paikallinen osoite on `/ja/articles/tsukurime-no-kazu/`. **[増し目と減らし目を均等に入れるには？](src/content/articles/ja/mashime-herashime-no-kankaku.md)** näyttää, miten lisäykset ja kavennukset jaetaan tasaisesti taso- ja suljetussa neuleessa myös silloin, kun jako ei mene tasan. Osoite on `/ja/articles/mashime-herashime-no-kankaku/`. Molemmat näkyvät komennolla `npm run dev`. Englannin avaimet, kategoria, järjestys (5 ja 6) ja päiväys 1.5.2026 säilyivät. Luonnoksia ei lisätty julkaistujen artikkelien käännöskarttaan.

**Sanasto ja oma kielentarkistus.** Tarkistin japanin tekstit, vertasin niitä englannin ja suomen versioihin sekä sovelluksen sanastoon ja täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md). Tarkistin seitsemän laskuriesimerkkiä, mallikerrat, reunasilmukat, senttimetrit ja tuumat. Laskuri pyöristää 97 silmukkaa 98:aan. Kuuden silmukan mallikerralle lähin määrä on 96, kahden lisäsilmukan kanssa 98. Tarkistin myös viisi lisäys- ja viisi kavennusesimerkkiä sekä kuusi pikaohjetta. Kun 75 silmukkaan lisätään kahdeksan, kumpikin jako käyttää kaikki alkuperäiset silmukat ja päätyy 83:een. Tasoneuleessa viimeinen lisäys välilangasta tehdään ennen reunaa. Sivustolla ei ole erillistä jakolaskuria. Äidinkielinen neuloja ei ole arvioinut tekstejä.

**Esikatselu.** Tarkistin Chromessa leveydet 320, 390, 768 ja 1366 px, artikkelilistan kolme ensimmäistä korttia, linkin ほか3件を見る, kategorian kaikki kuusi korttia, otsikot, hakutekstit, avainsanat, päiväykset, kuvien tekstivastineet, canonical-osoitteet ja artikkelien rakenteiset tiedot. Avasin kaikki 7 ja 6 vastausta näppäimistöllä. Korjasin kaavassa näkyneet lihavointimerkit ja korvasin kapeilla näytöillä huonosti rivittyneen taulukon kahdella luettelolla. Jokaisen pikaohjeen alku- ja loppumäärä pysyivät samalla rivillä 320 px:n leveydestä alkaen. Sivuilla ei ollut vaakaylivuotoa. En testannut ruudunlukijalla.

**Linkit ja laskuri.** Kokeilin 320 ja 1366 px:n leveyksillä artikkelien keskinäiset linkit sekä meno- ja paluulinkit silmukkalaskuriin, lyhenteisiin, mallitilkkuun, neuletiheyden mittaamiseen ja tiheysongelmien ohjeeseen. Kokeilin virheellisen nollasyötteen, korjauksen, yksikön vaihdon sekä viisi senttimetri- ja kaksi tuumaesimerkkiä. Purl Sohon molemmat ohjeet löytyivät verkkohaulla, vaikka suora komentorivihaku palautti 403. Kielioppaan sunao knitting -lähde pyysi suorassa haussa varmennusta. Noriko Ichikawan siirtyneen ohjeen linkki päivitettiin nykyiseen tekniikkaluetteloon.

**Tarkistukset.** `npm run verify` läpäisty. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi aiempaa `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Paikallisen tuotantoversion 412 HTML-sivua ja sivukartan 411 osoitetta tarkistettiin. Kahdeksan julkisen kielen 48 työkalua ja 304 artikkelia löytyivät, japanin luonnoksia tai kielilinkkejä ei ollut mukana. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A04. Linkitä T2 langanmenekki- ja vyöteohjeisiin. Jakamisohje odottaa A13:n pipo-ohjetta ja molemmat A03:n artikkelit A15:n laskurivertailua. A02 odottaa A06:n langanvaihtoa, A07:n kuituvertailua, A08:n puikkomateriaaleja ja A11:n viimeistelyä. T3 odottaa A08:n puikkomateriaaleja, T4 A06:n langanvaihtoa ja A07:n vyötteettömän langan tunnistusta, T5 A09:n ohjeenlukua, T6 A05:n puseron langanmenekkiä sekä tilkkuohje A11:n viimeistelyä. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A04

**[初めての棒針編み、毛糸はどれを選ぶ？](src/content/articles/ja/hajimete-no-keito-erabi.md)** käsittelee ensimmäisen harjoituslangan valintaa, silmukoiden erottumista, langan halkeilua, purkamista ja hankintamäärää. Osoite on `/ja/articles/hajimete-no-keito-erabi/`. **[毛糸は何玉必要？](src/content/articles/ja/keito-no-tamasuu.md)** opastaa laskemaan kerämäärän ohjeen, mallitilkun tai jäljellä olevan langan painon avulla. Osoite on `/ja/articles/keito-no-tamasuu/`. **[毛糸のラベルの読み方](src/content/articles/ja/keito-no-raberu-no-yomikata.md)** selittää vyötteen tiedot, värinumeron, värjäyserän ja hoitomerkinnät. Osoite on `/ja/articles/keito-no-raberu-no-yomikata/`. Kaikki kolme ovat paikallisia luonnoksia, jotka näkyvät komennolla `npm run dev` kategoriassa [毛糸の選び方](src/lib/categories.ts) polussa `/ja/articles/category/keito/`. Avaimet, kategoria, järjestys 1–3, päiväys 1.5.2026 ja vyöteohjeen päivityspäivä 17.10.2026 vastaavat lähteitä. Julkaistujen artikkelien käännöskartta säilyi ennallaan.

**Sanasto ja oma kielentarkistus.** Tarkistin japanin tekstit, vertasin niitä englannin ja suomen versioihin sekä sovelluksen sanastoon ja täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md). Vyöteohje erottaa sivuston aiemmat kahdeksan lankaluokkaa CYC:n nykyisestä yhdeksästä. Tarkistin pesumerkkien merkitykset GINETEXin ja Japanin kuluttajaviranomaisen ohjeista. Äidinkielinen neuloja ei ole arvioinut tekstejä.

**Laskut.** Tarkistin esimerkkien yksiköt, pinta-alat, pyöristykset ja kerämäärät. Novice Sweater XS:n 250 g vastaa 750 metriä eli viittä 150 metrin kerää. Vaihtoesimerkissä 1 020 metriin tarvitaan seitsemän 150 metrin kerää. 63 gramman jäännös vastaa lähteiden kahdella eri langalla noin 126 metriä tai 139 jaardia. Pinta-alaesimerkissä 9 g:n tilkun pinta-ala on 225 cm² ja 4 500 cm²:n neuleeseen kuluu arviolta 180 g.

**Esikatselu.** Tarkistin Chromessa leveydet 320, 390, 768 ja 1366 px, molempien kategorioiden linkit, kuusi neuletiheysartikkelia ja kolme uutta lanka-artikkelia. Tarkistin otsikot, kortit, hakutekstit, avainsanat, päiväykset, kuvien tekstivastineet, canonical-osoitteet ja artikkelien rakenteiset tiedot. Avasin näppäimistöllä kaikki 6, 6 ja 4 vastausta. Tekstit mahtuivat sivuille ilman vaakaylivuotoa. En testannut ruudunlukijalla.

**Linkit ja työkalut.** Kokeilin 320 ja 1366 px:n leveyksillä uusien artikkelien kaikki 15 sivuston sisäistä linkkiä ja paluureitit. Näihin kuuluivat T2, T3, T4 ja aiemmat ohjeet neuletiheyden perusteista, mittaamisesta ja mallitilkusta. Tarkistin langanmenekkityökalun ilmoituksen puuttuvasta esimerkistä ja vaihdoin takaisin Novice Sweater XS:ään. Tulos oli 750 metriä tai pyöristettynä 820 jaardia. WPI-tunnistimessa nolla antoi virheen ja 12 osui luokkiin Fine, Light ja Medium. Tarkistin myös Worsted-haun. Ensimmäinen selainajo keskeytyi tarkistusskriptin puuttuvaan muuttujaan. Korjasin skriptin ja ajoin kokeen kokonaan uudelleen.

**Tarkistukset.** `npm run verify` läpäistiin. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi aiempaa `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Tarkistin paikallisen tuotantoversion 412 HTML-sivua sekä sivukartan 411 osoitetta. Kaikkien kahdeksan julkisen kielen 48 työkalua ja 304 artikkelia löytyivät. Japanin luonnokset ja kielilinkit jäivät pois. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A05. Yhdistä villapaidan ja peiton menekkiohjeet T2:een ja yleiseen menekkiohjeeseen sekä villapaita T6:een. Menekki- ja vyöteohje odottavat A06:n langanvaihtoa, vyöteohje ja aloittelijan lankavalinta A07:n kuituvertailua. Yhdistä aloittelijan ohje myös vyötteettömän langan tunnistukseen (A07), puikon valintaan (A08), ensimmäiseen huiviin (A09) ja neulevälineisiin (A16) sekä menekkiohje huiviin (A09). Jakamisohje odottaa A13:n pipo-ohjetta ja molemmat A03:n artikkelit A15:n laskurivertailua. A02 odottaa A06:n langanvaihtoa, A07:n kuituvertailua, A08:n puikkomateriaaleja ja A11:n viimeistelyä. T3 odottaa A08:n puikkomateriaaleja, T4 A06:n langanvaihtoa ja A07:n vyötteettömän langan tunnistusta, T5 A09:n ohjeenlukua ja tilkkuohje A11:n viimeistelyä. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A05

**[セーター1着に毛糸は何玉必要？](src/content/articles/ja/sweater-no-tamasuu.md)** käsittelee villapaidan kokoa, väljyyttä, hihoihin tarvittavan langan varaamista ja vartalo-osan pidentämistä. Osoite on `/ja/articles/sweater-no-tamasuu/`. **[ブランケットを編むには毛糸が何玉必要？](src/content/articles/ja/blanket-no-tamasuu.md)** vertaa kahden DROPS-peiton lankamääriä ja neuvoo arvioimaan oman peiton menekin mallitilkusta. Osoite on `/ja/articles/blanket-no-tamasuu/`. Molemmat näkyvät paikallisesti komennolla `npm run dev` kategoriassa `/ja/articles/category/keito/`. Avaimet, kategoria, järjestys 4–5, päiväys 1.5.2026 ja päivityspäivä 17.10.2026 vastaavat lähteitä. Luonnoksia ei lisätty julkaistujen artikkelien käännöskarttaan.

**Sanasto ja oma kielentarkistus.** Tarkistin japanin tekstit, vertasin niitä englannin ja suomen versioihin sekä sovelluksen sanastoon ja täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md). Tarkistin esimerkkien mitat, neuletiheydet ja lankamäärät suunnittelijoiden ja lankavalmistajien tiedoista. Novice Sweaterin S, M ja XL vastaavat T2:n esimerkkejä. Bright Cuddles Blanket ja Strawberry Sky ovat artikkelin esimerkkejä. T2:ssa voi vertailla esimerkiksi Piece Of Cake Blanket -ohjeen kahta kokoa. Äidinkielinen neuloja ei ole arvioinut tekstejä.

**Laskut.** Tarkistin Novice Sweaterin 6, 7 ja 8 kerän sekä DROPS-peittojen 6, 9, 12 ja 11 kerän sisältämät metrit. Tarkistin jaardimuunnokset, pyöristykset ja erilliset pinta-alaesimerkit. Kun 20 × 20 cm:n tilkku painaa 16 g, 100 cm:n ympärykselle neulottava 5 cm:n lisäys vaatii noin 20 g. Peiton esimerkissä 18 g:n tilkku samassa koossa vastaa 80 × 120 cm:n alalla noin 432 grammaa eli yhdeksää 50 g:n kerää ennen erillisiä reunuksia ja muita varauksia.

**Esikatselu.** Tarkistin Chromessa leveydet 320, 390, 768 ja 1366 px. Lankakategorian kolme ensimmäistä korttia jäivät artikkelilistalle. Linkki ほか2件を見る vei kaikkiin viiteen artikkeliin ja neuletiheyskategoriasta löytyi kuusi ohjetta. Tarkistin otsikot, hakutekstit, avainsanat, päiväykset, kuvien tekstivastineet, neuletakin suunnittelijatiedon, canonical-osoitteet ja artikkelien rakenteiset tiedot. Avasin kaikki yhdeksän vastausta näppäimistöllä. Kokoesimerkkien otsikot pysyivät yhdellä rivillä ja sivut mahtuivat näytölle ilman vaakaylivuotoa. En testannut ruudunlukijalla.

**Linkit ja työkalut.** Kokeilin 320 ja 1366 px:n leveyksillä uudet linkit ja paluureitit T2:een, T6:een ja yleiseen menekkiohjeeseen. Kokeilin puuttuvan esimerkin ilmoituksen ja paluun toimiviin valintoihin. Tarkistin langanmenekkityökalun viiden esimerkin tulokset sekä metreinä että jaardeina ja vaihdoin naisten ja miesten kokotaulukot tuumista takaisin senttimetreihin.

**Tarkistukset.** `npm run verify` läpäistiin. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi aiempaa `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Tarkistin paikallisen tuotantoversion 412 HTML-sivua sekä sivukartan 411 osoitetta. Kaikkien kahdeksan julkisen kielen 48 työkalua ja 304 artikkelia löytyivät. Japanin luonnokset ja kielilinkit jäivät pois. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A06. Yhdistä langanvaihto-ohjeet T4:ään, A02:n poikkeavan tiheyden ohjeeseen, A04:n menekki- ja vyöteohjeisiin sekä A05:n villapaitaohjeeseen. Vyöteohje ja aloittelijan lankavalinta odottavat A07:n kuituvertailua. Yhdistä aloittelijan ohje myös vyötteettömän langan tunnistukseen (A07), puikon valintaan (A08), ensimmäiseen huiviin (A09) ja neulevälineisiin (A16) sekä menekkiohje huiviin (A09). Jakamisohje odottaa A13:n pipo-ohjetta ja molemmat A03:n artikkelit A15:n laskurivertailua. A02:n perusteet odottavat A07:n kuituvertailua, A08:n puikkomateriaaleja ja A11:n viimeistelyä. T3 odottaa A08:n puikkomateriaaleja, T4 A07:n vyötteettömän langan tunnistusta, T5 A09:n ohjeenlukua ja tilkkuohje A11:n viimeistelyä. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A06

**[指定糸の代わりに、どの毛糸を選べばいい？](src/content/articles/ja/daiyou-ito-no-erabikata.md)** neuvoo valitsemaan korvaavan langan, arvioimaan pestyä mallitilkkua ja laskemaan ostomäärän langan pituudesta. Osoite on `/ja/articles/daiyou-ito-no-erabikata/`. **[指定より太い糸や細い糸で編むとき、目数はどう変える？](src/content/articles/ja/futosa-no-chigau-keito.md)** käsittelee eri vahvuuteen vaihtamista, vartalo-osan ja hihansuun silmukkamääriä, kerrosmääriä, mallikertoja ja kaksinkertaista lankaa. Osoite on `/ja/articles/futosa-no-chigau-keito/`. Molemmat näkyvät paikallisesti komennolla `npm run dev` kategoriassa `/ja/articles/category/keito/`. Avaimet, kategoria, järjestys 6–7, päiväys 1.5.2026 ja päivityspäivä 17.10.2026 vastaavat lähteitä. Luonnokset jäivät pois julkaistujen artikkelien käännöskartasta.

**Sanasto ja oma kielentarkistus.** Tarkistin japanin tekstit, vertasin niitä englannin ja suomen versioihin sekä sovelluksen sanastoon ja täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md). Tarkistin japaninkielisistä neulelähteistä korvaavan langan, mittojen muuntamisen ja usean langan yhdistämisen ilmaukset. Molemmat artikkelit erottavat langan paksuuden kerän painosta. Worsted ja Aran kuuluvat samaan Medium-luokkaan. Äidinkielinen neuloja ei ole arvioinut tekstejä.

**Laskut.** Tarkistin jaardien ja metrien muunnokset sekä pyöristykset. Viisi 220 jaardin kerää vastaa lähtömäärältään 1 100 jaardia. Seitsemässä 164 jaardin kerässä on 48 jaardia enemmän. Tarkistin erikseen 100 cm:n ja 40 tuuman ympärysesimerkit, hihansuun, kerrosmäärät ja 8 × n + 2 silmukan mallikerran. Kun 10 cm:llä on 24 silmukkaa, 100 cm:lle laskettu 240 silmukkaa ei sovi mallikertaan. Vaihtoehdot ovat 234 ja 242 silmukkaa. Kaksinkertaisen langan 300 metriin tarvitaan kumpaakin lankaa 300 metriä.

**Esikatselu.** Tarkistin Chromessa leveydet 320, 390, 768 ja 1366 px. Lankakategorian kolme ensimmäistä korttia näkyivät artikkelilistalla ja linkki ほか4件を見る vei kaikkiin seitsemään artikkeliin. Neuletiheyskategoriassa oli kuusi ohjetta. Tarkistin otsikot, hakutekstit, avainsanat, päiväykset, kuvien tekstivastineet, canonical-osoitteet ja artikkelien rakenteiset tiedot. Avasin kaikki kymmenen vastausta näppäimistöllä. Sivut mahtuivat näytölle ilman vaakaylivuotoa. En testannut ruudunlukijalla.

**Linkit ja työkalut.** Kokeilin 320 ja 1366 px:n leveyksillä molempien artikkelien sisäiset linkit ja paluureitit. Tarkistin T1:n virheen ja korjatut laskut sekä senttimetreinä että tuumina, T2:n puuttuvan esimerkin ilmoituksen ja viisi toimivaa valintaa metreinä ja jaardeina sekä T4:n Worsted-haun. WPI-tunnistin hylkäsi nollan ja näytti arvolla 12 vaihtoehdot Fine, Light ja Medium. Paikallinen esikatselupalvelin suljettiin.

**Tarkistukset.** `npm run verify` läpäistiin. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi aiempaa `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Tarkistin paikallisen tuotantoversion 412 HTML-sivua sekä sivukartan 411 osoitetta. Kaikkien kahdeksan julkisen kielen 48 työkalua ja 304 artikkelia löytyivät. Japanin luonnokset ja kielilinkit jäivät pois. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A07. Yhdistä kuituvertailu T2:een, A02:n perusteisiin, A04:n aloittelija- ja vyöteohjeisiin sekä A06:n korvaavan langan valintaan. Yhdistä vyötteettömän langan tunnistus T4:ään, aloittelijan ohjeeseen ja kuituvertailuun. A06:n korvaavan langan valinta odottaa myös A09:n ohjeenlukua, A11:n koon ja istuvuuden ohjetta ja A15:n laskurivertailua. Yhdistä aloittelijan ohje puikon valintaan (A08), ensimmäiseen huiviin (A09) ja neulevälineisiin (A16) sekä menekkiohje huiviin (A09). Jakamisohje odottaa A13:n pipo-ohjetta ja molemmat A03:n artikkelit A15:n laskurivertailua. A02:n perusteet odottavat A08:n puikkomateriaaleja ja A11:n viimeistelyä. T3 odottaa A08:n puikkomateriaaleja, T5 A09:n ohjeenlukua ja tilkkuohje A11:n viimeistelyä. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A07

**[ウール、綿、アクリル、どの糸で編む？](src/content/articles/ja/keito-no-sozai.md)** vertaa kahdeksaa kuitua ja niiden sekoitteita neulepinnan, pesun ja käyttötarkoituksen kannalta. Osoite on `/ja/articles/keito-no-sozai/`. **[ラベルのない毛糸、太さや素材はどう調べる？](src/content/articles/ja/raberu-no-nai-keito.md)** neuvoo arvioimaan paksuutta, tekemään mallitilkun ja tunnistamaan koepesun rajat. Osoite on `/ja/articles/raberu-no-nai-keito/`. Molemmat näkyvät paikallisesti komennolla `npm run dev` kategoriassa `/ja/articles/category/keito/`. Avaimet, kategoria, järjestys 8–9, päiväys 1.5.2026 ja päivityspäivä 17.10.2026 vastaavat lähteitä. Luonnokset jäivät pois julkaistujen artikkelien käännöskartasta.

**Sanasto ja oma kielentarkistus.** Tarkistin japanin tekstit, vertasin niitä englannin ja suomen versioihin sekä sovelluksen sanastoon ja täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md). Tarkistin japaninkielisistä lähteistä muun muassa sekoitesuhteiden, kuituanalyysin, lämpökäsittelyn ja värin siirtymisen ilmaukset. Tarkistin sovelluksen julkaisutyötilan lähdekoodista, että projektin ensimmäisen muistiinpanon tekeminen kuuluu Pro-versioon ja kokeiluun. Kokeilun aikana luotua muistiinpanoa voi muokata sen jälkeenkin. Sovellusta ei ajettu. Äidinkielinen neuloja ei ole arvioinut tekstejä.

**Esimerkit ja rajaukset.** Tarkistin paino-osuudet 90/10 ja 50/50 sekä mitat 1 tuuma = 2,54 cm ja 4 tuumaa = 10,16 cm. Vertailin kahdeksaa WPI-väliä molempiin lähdeartikkeleihin, CYC:n mittausohjeeseen ja T4:n tietoihin. Erotin CYC:n nykyisen yhdeksän luokan taulukon sivuston käyttämästä kahdeksasta luokasta. Tuntuma, WPI ja koepesu eivät yksilöi kuitua tai alkuperäistä hoito-ohjetta. Polttokoetta ei neuvota tekemään. Kuituvertailussa on lähteiden mukaisesti seitsemän pääosiota ilman erillistä kysymysosiota.

**Esikatselu.** Tarkistin Chromessa leveydet 320, 390, 768 ja 1366 px. Lankakategorian kolme ensimmäistä korttia näkyivät artikkelilistalla ja linkki ほか6件を見る vei kaikkiin yhdeksään artikkeliin. Neuletiheyskategoriassa oli kuusi ohjetta. Tarkistin otsikot, hakutekstit, avainsanat, päiväykset, kuvien tekstivastineet, canonical-osoitteet ja artikkelien rakenteiset tiedot. Avasin kaikki kolme vastausta näppäimistöllä. Sivut mahtuivat näytölle ilman vaakaylivuotoa. En testannut ruudunlukijalla.

**Linkit ja työkalut.** Kokeilin 320 ja 1366 px:n leveyksillä molempien artikkelien sisäiset linkit ja paluureitit. T2:ssa tarkistin puuttuvan esimerkin ilmoituksen ja Novice Sweaterin S-, M- ja XL-koot metreinä ja jaardeina. T4:ssä tarkistin DK-haun, WPI-tuloksen `aria-live`-asetuksen, virheet 0 ja 41, paluun sallittuihin arvoihin, luokkien rajat, päällekkäisyydet ja väliin jäävän arvon 4,5. Sekä 12 että １２ antoivat ehdokkaat Fine, Light ja Medium. Selain ja esikatselupalvelin suljettiin.

**Tarkistukset.** `npm run verify` läpäistiin. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi aiempaa `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Tarkistin paikallisen tuotantoversion 412 HTML-sivua sekä sivukartan 411 osoitetta. Kaikkien kahdeksan julkisen kielen 48 työkalua ja 304 artikkelia löytyivät. Japanin luonnokset ja kielilinkit jäivät pois. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A08. Yhdistä puikkomateriaalit T3:een ja A02:n perusteisiin sekä aloittelijan puikkokoko A04:n lankavalintaan. A07:n kuituvertailu odottaa A11:n viimeistelyohjetta. Tarkista myös A10:n langanvaihdon ja A11:n viimeistelyn yhteydet A07:ään. A06:n korvaavan langan valinta odottaa A09:n ohjeenlukua, A11:n koon ja istuvuuden ohjetta ja A15:n laskurivertailua. Yhdistä aloittelijan lankavalinta ensimmäiseen huiviin (A09) ja neulevälineisiin (A16) sekä menekkiohje huiviin (A09). Jakamisohje odottaa A13:n pipo-ohjetta ja molemmat A03:n artikkelit A15:n laskurivertailua. A02:n perusteet ja tilkkuohje odottavat A11:n viimeistelyä ja T5 A09:n ohjeenlukua. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A08

**[2本針、輪針、4本針と5本針はどう使い分ける？](src/content/articles/ja/boubari-no-shurui.md)** käsittelee puikkotyypit, pyöröpuikon pituuden, kahden pyöröpuikon tekniikan ja Magic Loopin. **[金属、木、竹の棒針、どれが編みやすい？](src/content/articles/ja/boubari-no-sozai.md)** vertaa seitsemää materiaalia tai materiaaliryhmää ja erottaa pinnan, kärjen ja liitoksen vaikutuksen. **[初めての棒針、何号を買えばいい？](src/content/articles/ja/hajimete-no-boubari-no-gousuu.md)** opastaa valitsemaan ensimmäiset puikot lankavyötteen ja mallitilkun avulla. Paikallinen esikatselu avautuu komennolla `npm run dev` kohdasta `/ja/articles/category/amibari/`. Osoitteet ovat `/ja/articles/boubari-no-shurui/`, `/ja/articles/boubari-no-sozai/` ja `/ja/articles/hajimete-no-boubari-no-gousuu/`. Avaimet, kategoria, järjestys 1–3, päiväys 1.5.2026 sekä päivitykset 17., 17. ja 18.10.2026 vastaavat lähteitä.

**Sanasto ja oma kielentarkistus.** Luin japaninkieliset työvaiheet ja vertasin sisältöä, taulukoita, lähdelinkkejä sekä kuutta kysymystä kussakin artikkelissa englannin ja suomen versioihin. Täydensin [kielioppaan](JAPANESE_TRANSLATION_GUIDE.md) japaninkielisillä neuleohjeilla ja valmistajien tiedoilla. Tarkistin sovelluksen julkaisutyötilan lähdekoodista puikkotyyppien ja kavennusten vastineet sekä kokojen vertailua koskevan huomautuksen. Sovellusta ei ajettu. Äidinkielinen neuloja ei ole arvioinut tekstejä.

**Esimerkit.** Tarkistin 60 silmukan jaot 3 × 20 ja 4 × 15, tuumamuunnokset ja pyöröpuikon nimellispituuden 20 cm + 2 × 10 cm = 40 cm. ChiaoGoo ilmoittaa pelkän kaapelin pituuden, KnitPro pituuden ilmoitettujen kärkien kanssa. Vertailin kahdeksaa puikkokokoa T3:n tietoihin ja Medium-luokan puikkosuositusta T4:ään. US 8 ja vanha UK 6 ovat 5,0 mm. Japanin 8号 on 4,5 mm. Jos vyötteessä lukee 8〜10号, esimerkin 9号 (4,8 mm) on yksi kokeiltava koko.

**Esikatselu.** Tarkistin Chromessa leveydet 320, 390, 768 ja 1366 px, kolmen kategorian kortit järjestyksineen (6, 9 ja 3), otsikot, hakutekstit, avainsanat, päiväykset, kuvien tekstivastineet, canonical-osoitteet ja rakenteiset tiedot. Korjasin kaksi näkyviin jäänyttä lihavointimerkintää sekä japanin tyyleissä kapeat taulukkosarakkeet ja yhden pitkän kysymyksen rivittymisen. Tarkistin molempien taulukoiden solut ja saavutettavat nimet. Leveitä taulukoita pystyi vierittämään nuolinäppäimellä ja ensimmäinen sarake pysyi näkyvissä. Kaikki 18 vastausta avautuivat näppäimistöllä. Sivut mahtuivat näytölle ilman vaakaylivuotoa. En testannut ruudunlukijalla.

**Linkit ja haku.** Kokeilin 320 ja 1366 px:n leveyksillä linkit molempiin suuntiin artikkelien kesken sekä T3:een, A02:n perusteisiin ja A04:n lankavalintaan. T3:ssa tarkistin tuloksettoman haun 99号, toimivan uuden haun ８号, japanilaiset, amerikkalaiset ja brittiläiset koot, millimetrihaun, tilailmoitukset sekä kaikkien 39 rivin palautumisen haun tyhjennyksellä. Selain ja esikatselupalvelin suljettiin.

**Tarkistukset.** `npm run verify` läpäistiin. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi aiempaa `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Tarkistin paikallisen tuotantoversion 412 HTML-sivua ja sivukartan 411 osoitetta. Kaikki kahdeksan julkaistua kieltä, 48 työkalua ja 304 artikkelia löytyivät. Japanin luonnokset jäivät pois tuotantoversiosta, kielivalitsimesta, kielilinkeistä, sivukartasta ja `articleTranslations`-kartasta. Mitään ei julkaistu.

**Jäljellä.** Seuraava erä on A09. Yhdistä ensimmäinen huivi A08:n puikkokokoon, A04:n lankavalintaan ja menekkiin sekä ohjeen lukeminen T5:een, A01:n mittausohjeeseen ja A06:n langan korvaamiseen. A08:n puikkotyypit odottavat A13:n sukka- ja pipo-ohjeita. Tarkista A10:n langanvaihdon ja A11:n viimeistelyn yhteydet A07:ään. A11:n viimeistelyyn liittyvät myös A02:n perusteet ja tilkkuohje. A06 odottaa A11:n koon ja istuvuuden ohjetta sekä A15:n laskurivertailua. Yhdistä A03:n jakamisohje A13:n pipoon, molemmat A03:n artikkelit A15:n laskurivertailuun ja A04:n aloittelijaohje A16:n neulevälineisiin. Virallinen japaninkielinen Google Play -merkki ja vaiheessa 8 kuvattu kattavuustesti tarvitaan ennen julkaisua. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Japani A09–A16 ja koko kielen tarkistus

Uusia artikkeleita on 20. Ne ovat `draft: true` ja `lang: ja`. Kaikilla 38 artikkelilla on oma lähdettä vastaava `translationKey`. Esikatselussa `npm run dev` avaa sivuston, jonka japaninkieliset listaukset ovat `/ja/articles/` ja `/ja/tools/`. Uudet kategoriat ovat `/ja/articles/category/amikata/` ja `/ja/articles/category/app/`.

| Erä | Artikkeli ja tiedosto | Paikallinen osoite |
|---|---|---|
| **A09** | [初めてのマフラーをガーター編みで編む](src/content/articles/ja/hajimete-no-mafuraa.md) | `/ja/articles/hajimete-no-mafuraa/` |
| **A09** | [英文の編み方、どこから読めばいい？](src/content/articles/ja/eibun-pataan-no-yomikata.md) | `/ja/articles/eibun-pataan-no-yomikata/` |
| **A09** | [棒針から目が落ちたら、どう直す？](src/content/articles/ja/otoshita-me-no-naoshikata.md) | `/ja/articles/otoshita-me-no-naoshikata/` |
| **A10** | [メリヤス編みの端が丸まるのはなぜ？](src/content/articles/ja/meriyasu-ami-ga-marumaru.md) | `/ja/articles/meriyasu-ami-ga-marumaru/` |
| **A10** | [毛糸があと少し。次の玉にどうつなぐ？](src/content/articles/ja/keito-no-tsunagikata.md) | `/ja/articles/keito-no-tsunagikata/` |
| **A10** | [英文パターンの「繰り返し」は何回編む？](src/content/articles/ja/moyou-no-kurikaeshi.md) | `/ja/articles/moyou-no-kurikaeshi/` |
| **A11** | [セーターのサイズ、ゆとりは何cmにする？](src/content/articles/ja/saizu-to-yutori.md) | `/ja/articles/saizu-to-yutori/` |
| **A11** | [「同時に」とあったら、どの段で減らす？](src/content/articles/ja/douji-ni-amu.md) | `/ja/articles/douji-ni-amu/` |
| **A11** | [編み上がったら、どう形を整える？](src/content/articles/ja/burokkingu-no-shikata.md) | `/ja/articles/burokkingu-no-shikata/` |
| **A12** | [編み地のとじはぎ、どの糸をすくう？](src/content/articles/ja/toji-hagi.md) | `/ja/articles/toji-hagi/` |
| **A12** | [衿ぐりや前立ての拾い目は何目？](src/content/articles/ja/hiroi-me.md) | `/ja/articles/hiroi-me/` |
| **A13** | [ニット帽は何目で編み始める？](src/content/articles/ja/nitto-boushi-no-amikata.md) | `/ja/articles/nitto-boushi-no-amikata/` |
| **A13** | [初めての靴下、かかとはどこから編む？](src/content/articles/ja/kutsushita-no-amikata.md) | `/ja/articles/kutsushita-no-amikata/` |
| **A14** | [編み物アプリの選び方と6つのアプリの比較](src/content/articles/ja/amimono-apuri-no-erabikata.md) | `/ja/articles/amimono-apuri-no-erabikata/` |
| **A14** | [何段編んだか忘れないための7つの方法](src/content/articles/ja/dansuu-no-kazoekata.md) | `/ja/articles/dansuu-no-kazoekata/` |
| **A14** | [編みかけの作品をしまう前に残しておくメモ](src/content/articles/ja/amikake-no-kanri.md) | `/ja/articles/amikake-no-kanri/` |
| **A15** | [段数カウンターは手で回す？　指に付ける？　アプリで数える？](src/content/articles/ja/dansuu-kauntaa-no-erabikata.md) | `/ja/articles/dansuu-kauntaa-no-erabikata/` |
| **A15** | [編み物の計算　作り目の数と毛糸の量、増減の間隔](src/content/articles/ja/amimono-no-keisan.md) | `/ja/articles/amimono-no-keisan/` |
| **A16** | [棒針編みを始めるとき、何をそろえる？](src/content/articles/ja/boubari-ami-no-dougu.md) | `/ja/articles/boubari-ami-no-dougu/` |
| **A16** | [編み上がりまであと何時間？　編み物の時間の記録と見積もり方](src/content/articles/ja/amimono-no-jikan.md) | `/ja/articles/amimono-no-jikan/` |

**Sisältö ja oma kielentarkistus**

- A09. Huivissa 30 silmukkaa antaa 15 cm leveän työn tiheydellä 20 s / 10 cm. Ainaoikein neulotun työn 20 harjannetta vastaa 40 kerrosta. Englanninkielisen ohjeen silmukkamäärä muuttuu 80:stä 74:ään. Pudonneessa silmukassa tarkistin korjaussuunnan molemmilta puolilta ja ainaoikeassa.
- A10. Erotin reunojen rullautumisen, neljän liitostavan valinnan ja mallikertojen laskemisen. Kuuden kerroksen jakso kolmesti tekee 18 kerrosta, ensimmäisen jälkeen vielä kolmesti 24.
- A11. Erotin vartalonmitan ja valmiin neuleen mitan. Tarkistin yhtä aikaa etenevien kavennusten taulukon, jäljelle jäävät 22 silmukkaa ja viimeistelyssä kuidun hoito-ohjeet. Yhdistin aiempiin tilkku-, tiheys-, kuitu- ja langanvaihto-ohjeisiin.
- A12. Tarkistin saumojen ja silmukoinnin työjärjestyksen sekä silmukoiden poiminnan. Suhde 20/28 on 5/7. Kun reunassa on 140 kerrosta, 100, 102 tai 104 silmukan poiminnassa ohitetaan 40, 38 tai 36 kohtaa.
- A13. Pipoesimerkin lähtötulos on 102 silmukkaa. Vaihtoehdoilla 96 ja 104 silmukkaa kavennusosa on noin 7,5 ja 8,2 cm korkea. Sukissa erotin jalkaterän ympäryksen ja pituuden, kantapään vaiheet sekä yhden sukan ja parin langat.
- A14. Yhdistin englannin kuuden sovelluksen ja Ravelryn vertailun suomen valintakriteereihin. Sovellusvertailun päivityspäivä 22.12.2026 on englanninkielisestä lähteestä, suomen versio on vanhempi. Lisäsin My Row Counterin valmistajan ohjeesta lankavaraston ja Ravelry-tuonnin tiedot. Erotin valmiit kerrokset, seuraavan kerroksen ja mallikerran kohdan. Tarkistin projektien, laskureiden, muistiinpanojen ja kokeilun rajat sovelluskoodista.
- A15. Erotin mekaaniset ja sähköiset kerroslaskurit sekä sovellukset. Silmukkalaskuri pyöristää 49,45 silmukkaa 50:een. Mallikerta ja reunat vaativat esimerkissä 52 silmukkaa. Langan vertailutiedot vastaavat T2:n 133 esimerkkiä 19 ohjeesta. Laskurioppaasta on vastavuoroiset linkit kaikkiin kuuteen työkaluun.
- A16. Perusvälineissä erotin puikolle ja neuleeseen kiinnitettävät merkit sekä silmukoiden lepuuttamisen ja varmistuslangan. Ajankäytössä 45 min ja 20 kerrosta antaa keskiarvon 2 min 15 s. Tarkistin, milloin sovellus näyttää kerroskohtaisen ajan ja miten se pyöristetään.

Vertasin japaninkielisiä työvaiheita englannin ja suomen artikkeleihin. Tarkistin erikseen 43 laskutulosta sekä uusien tiedostojen avaimet, järjestyksen, kategoriat, päiväykset, viiden taulukon rakenteet ja englanninkielisten lähteiden ulkoisten linkkien säilymisen. Täydensin [kielioppaan ja lähteet](JAPANESE_TRANSLATION_GUIDE.md), [kuvien kuvaukset](src/lib/knitwork.ts), [artikkelitestin](scripts/article-system.test.mjs) ja [julkaisurajauksen testin](scripts/language-switcher.test.mjs). Äidinkielinen neuloja ei ole arvioinut tekstejä. Sovelluksia ei ajettu, fyysistä koeneulontaa tai ruudunlukijakoetta ei tehty.

**Selain ja linkit**

- Paikallisen Chromen esikatselussa 320 ja 1366 pikselin leveyksillä kaikki 51 sivua avautuivat. Tarkistin otsikot, kielitiedot, canonical-osoitteet, kuvien kuvaukset, japanin sisäiset kohteet ja sivun leveyden. Kategorioissa oli 6, 9, 3, 13 ja 7 artikkelia. A09–A16:n 67 sisältölinkkiparia toimivat kumpaankin suuntaan. A08:n avoimet linkitykset on täydennetty.
- Tarkistin 20 uutta artikkelia ja kategoriakortit myös 390 ja 768 pikselin leveyksillä. Otsikot, hakutekstit, tunnisteet, järjestys, kuvat, rakenteiset tiedot, taulukoiden näppäimistövieritys ja kaikki 106 kysymystä tarkistettiin. Korjasin kysymysten erottelun, poimintaohjeen lähdeviitteen sijainnin, puuttuvat japaninkieliset kuvatekstit sekä aikaseurantaohjeen rivin ylityksen 320 pikselissä. Uusinta läpäistiin kaikilla neljällä leveydellä.
- Molemmilla pääleveyksillä kokeilin T1:n virheen jälkeen tuloksia 50, 102, 192 ja 224 sekä tuumaesimerkkiä 50. T2:n puuttuvan vertailun jälkeen Novice Sweater S antoi 900 m. T3:ssa tarkistin tyhjän hakutuloksen, eri maiden kokoja ja 39 rivin palautuksen. T4:ssä 41:n virheestä pääsi luvulla １２ luokkiin 2, 3 ja 4. T5:ssä tyhjästä tuloksesta pääsi hakuihin `k2tog` ja `psso` sekä takaisin 54 lyhenteeseen. T6:ssa vaihdoin näppäimistöllä ryhmää ja mittayksikköä. Avasin myös artikkeleita työkaluista ja uusista kategorioista ja palasin takaisin.
- Ensimmäinen koko kielen tarkistus odotti virheellisesti myös työkaluilta ja listauksilta samoja kielilinkkejä kuin artikkeliluonnoksilta. Tarkistin reiteistä esikatselun rajauksen. Luonnoksilla ei ole kielilinkkejä. Työkalut, listaukset ja kategoriat näyttävät esikatselussa myös japanin. Korjattu tarkistus läpäistiin. Paikallisen Cloudflare-polun `/cdn-cgi/trace` odotetun 404-vastauksen lisäksi selaimessa ei ilmennyt pyyntö- tai sivuvirheitä. Selain ja palvelin suljettiin.

**Projektin tarkistukset ja julkaisu.** `npm run verify` läpäistiin. Astro tarkisti 176 tiedostoa ilman virheitä tai varoituksia. Kaksi ennestään tuttua `http-cache-semantics`-vihjettä säilyi. ESLint, Prettier ja 268 testiä läpäistiin. Rakennetun sivuston 412 HTML-tiedostossa ja sivukartan 411 osoitteessa ei näkynyt japanin luonnoksia, kielivalintaa tai kielilinkkejä. Tarkistin myös, että kahdeksan julkaistun kielen kaikki 48 työkalua ja 304 artikkelia ovat mukana ja että `articleTranslations` ei sisällä japanin luonnoksia. Mitään ei julkaistu.

**Jäljellä.** Japanin paikallinen sisältö ja koko kielen tarkistus ovat valmiit. Seuraava kieli on korea. Ennen japanin julkaisua tarvitaan hyväksyntä, virallinen japaninkielinen Google Play -merkki, vaiheen 8 pysyvä kattavuustesti ja vaiheen 7 julkaisutoimet. Lankaluokituksen mahdollinen päivitys on erillinen muutos.

### 27.12.2026 | Korea, espanja, italia, Brasilian portugali ja Portugalin portugali T1–T6 ja A01–A16

Käyttäjä pyysi tekemään jäljellä olevat kielet loppuun ilman eräkohtaisia kuittauksia ja antoi luvan käyttää rinnakkaisia Codex-agentteja. Jaoin artikkelien kirjoittamisen ja kieliasun tarkistamisen tekijöittäin. Tein yhteiset sivupohjat, viisi sanastoa, työkalut ja korean A01–A10. Muut Codex-agentit kirjoittivat espanjan, italian ja molempien portugalien artikkelit sekä korean A11–A16. Vertasimme tekstejä englannin ja suomen lähteisiin ja sovelluksen `play-production`-työtilaan. Tein yhteiset selain-, linkki- ja tuotantotarkistukset.

**Sanastot ja esikatselu**

- [Korea](KOREAN_TRANSLATION_GUIDE.md) käyttää kohteliasta puhuttelua. 게이지 tarkoittaa tiheyttä ja 스와치 tilkkua. 코 ja 단 erotetaan sovelluksen kierrosyksiköstä 바퀴.
- [Espanja](SPANISH_TRANSLATION_GUIDE.md) erottaa esimerkiksi tasossa neulotun kerroksen ja suljetun neuleen kierroksen ja käsittelee alueellisia nimityksiä.
- [Italia](ITALIAN_TRANSLATION_GUIDE.md) erottaa silmukan, kerroksen ja kierroksen sekä mallikerran ja reunasilmukat.
- [Brasilian portugali](BRAZILIAN_PORTUGUESE_TRANSLATION_GUIDE.md) käyttää muun muassa sanoja `tricô`, `receita`, `ponto` ja `aplicativo`. [Portugalin portugali](EUROPEAN_PORTUGUESE_TRANSLATION_GUIDE.md) käyttää sanoja `tricot`, `instruções`, `malha` ja `aplicação`. Kieliavainta `pt-BR` vastaa polku `/pt-br/` ja avainta `pt` polku `/pt/`.
- [Yhteinen esikatselureitti](src/pages/%5Blang%5D/%5B...path%5D.astro) käyttää sivuston työkalu-, artikkeli- ja kategoriatietoja. Luonnokset säilyvät omissa kielikansioissa. Työkalusivu näyttää siihen viittaavat artikkelit. Yksittäisellä luonnoksella ei ole julkaistujen sivujen kielilinkkejä.
- [Kattavuustesti](scripts/article-system.test.mjs) vertaa sovelluksen ja sivuston kieliä, tunnistaa erikseen julkiset ja esikatselukielet ja tarkistaa työkalut avaimittain. Jokaisessa esikatselukielessä vaaditaan samat 38 artikkeliavainta, oikea kieli, luonnostila, kategoria ja järjestys. [Kielivalitsimen testi](scripts/language-switcher.test.mjs) tarkistaa rakennetun version.

**Työkalut kaikilla viidellä kielellä**

- T1. Korjasin puolikkaan silmukan esimerkin. Kun tiheys on 21,5 s / 10 cm ja leveys 20 cm, lasku antaa 43 ja laskuri pyöristää 44:ään. Tarkistin myös korean desimaalipisteen ja neljän muun version pilkun säätöpainikkeella. Virheellisen nollan jälkeen sain tulokset 50, 102, 192 ja 224. Tuumaesimerkki antoi 50.
- T2. Tarkistin vertailutietojen puuttumisen ja paluun toimivaan valintaan. Novice Sweater S antoi 900 m. Teksteissä kerrotaan, mitä nimettyä ohjetta ja kokoa arvio koskee.
- T3. Tarkistin tyhjän tuloksen, JP 8:n, US 000:n, UK 6:n, US 7:n, desimaalipilkun ja paluun kaikkiin 39 riviin. Lisäsin ja testasin koreaksi myös japanilaisen puikkokoon haut `일본 8호` ja `６호`.
- T4. Virheellisen WPI-arvon 41 jälkeen 12 palautti luokat 2, 3 ja 4, koreassa myös merkeillä `１２`. Haku palautui tyhjästä tuloksesta DK-luokkaan. Sivuston nykyiset luokat säilyivät. Mahdollinen yhteisen luokituksen päivitys on erillinen työ.
- T5. Tarkistin 54 lyhennettä, paikallisen termin haun, englannin `k2tog`- ja `psso`-haut, tyhjän tuloksen, luokkarajauksen ja palautuksen. Englannin lyhenne, paikallinen termi ja työvaihe ovat erikseen.
- T6. Vertailin taulukoiden 297 mittaparia japanin versioon. Kuusi vahvistamatonta kohtaa jää ilman lukua. Tarkistin ryhmän ja mittayksikön vaihdon näppäimistöllä sekä puhelimen kokovalitsimen.

**Artikkelien tarkistuskohteet**

- A01–A03. Mittauskohta ja tilkun viimeistely, silmukka- ja kerrostiheyden ero, neuletiheyden korjaus, luotavien silmukoiden määrä ja tasaiset lisäykset ja kavennukset. 4 tuumaa on 10,16 cm.
- A04–A07. Aloittelijan lanka ja vyöte, menekin pyöristys kokonaisiin keriin, villapaita- ja peittoesimerkit, korvaavan langan pituus, paksuus ja kuidut sekä WPI-arvion rajat.
- A08–A10. Puikkotyypit, materiaali ja millimetrikoko, ensimmäisen huivin työvaiheet, englanninkielisen ohjeen lukeminen, pudonneen silmukan suunta, rullautuvat reunat, langan liitos ja mallikerta.
- A11–A13. Vartalon ja valmiin vaatteen mitat, samanaikaiset muotoilut, viimeistely, saumat, poimitut silmukat, pipon päälaen kavennukset ja sukan kantapään vaiheet.
- A14–A16. Sovelluksen valinta, kerrosten ja keskeneräisten töiden seuranta, fyysiset ja digitaaliset laskurit, selainlaskurit, perustarvikkeet ja ajankäyttö. Tarkistin sovelluskoodista myös toistoalueen sijainnin ja projektimuistiinpanot. Selainlaskureissa ei tallenneta projekteja.

| Kieli | Artikkeleita | Artikkelien UKK-vastauksia | Molempiin suuntiin linkitettyjä artikkelipareja | Linkkejä artikkeleista työkaluihin |
|---|---:|---:|---:|---:|
| Korea | 38 | 196 | 94 | 41 |
| Espanja | 38 | 201 | 110 | 41 |
| Italia | 38 | 199 | 100 | 38 |
| Brasilian portugali | 38 | 200 | 90 | 35 |
| Portugalin portugali | 38 | 200 | 90 | 35 |
| Yhteensä | 190 | 996 | 484 | 190 |

**Selaintarkistus ja korjaukset**

- Tarkistin Chromessa jokaisen kielen kaikki 51 sivua 320 ja 1366 pikselin leveyksillä. Kussakin kielessä viiteen kategoriaan jakautui 6, 9, 3, 13 ja 7 artikkelia. Tarkistin sivuotsikot, kuvaukset, kortit, päiväykset, avainsanat, kuvat ja vaihtoehtoiset tekstit, kielimerkinnät, canonical-osoitteet, rakenteiset tiedot, avautuvat vastaukset sekä sivun ja tekstin leveyden. Vierittyvissä artikkelitaulukoissa tarkistin myös näppäimistökäytön. Työkalujen 17 UKK-vastausta kieltä kohden tarkistettiin avoimina 320 pikselissä. Tarkistin myös kokotaulukoiden välilehdet ja puikkotaulukon kapean näkymän otsikot.
- Tarkistin kaikilta 65 työkalu-, listaus- ja kategoriasivulta esikatselun 14 kielivalintaa ja viiden uuden kielen vastaavat kielilinkit. Kokeilin vaihtoa näppäimistöllä puhelinnäkymässä myös portugalien välillä. Tarkistin työkalulinkit molempiin suuntiin, artikkelilinkkien kohteet ja vastalinkit sekä englanninkielisten lähteiden ulkoisten linkkien säilymisen teksteissä. Ulkoisten sivujen saatavuutta ei testattu kattavasti.
- Korjasimme portugalinkielisen vastauksen rivittymisen kapealla näytöllä sekä portugalien alueellisia ilmaisuja. Kolmessa korean artikkelissa korostusmerkit jäivät näkyviin sulkeiden ja niitä seuraavan partikkelin vuoksi. Siirsin sulkeet korostuksen ulkopuolelle. Ensimmäiset työkalutestit keskeytyivät T2:n valitsimen odotukseen. Uusinta onnistui, kun estin automaattisen uudelleenlatauksen ja käytin sivun omaa valitsinta. Korjasin tarkistuskoodissa myös kielilinkin osoitteen lukemisen. Avatun UKK-kohdan kääntyvä pluskuvake kasvatti elementin sisäleveyttä. Tarkistin erikseen tekstin ja koko sivun rajat, joissa ei ollut ylitystä. Paikallisen Cloudflare-polun `/cdn-cgi/trace` odotetun 404-vastauksen lisäksi lopullisissa ajoissa ei näkynyt virhevastauksia tai selaimen sivuvirheitä.
- Kyse on Codexin omasta tarkistuksesta. Ulkopuolinen äidinkielinen neuloja ei ole arvioinut tekstejä. Testit tehtiin selaimen eri leveyksillä. Fyysisellä puhelimella, ruudunlukijalla tai neuloen ei kokeiltu ohjeita eikä Android-sovelluksia ajettu.

**Projektin tarkistukset**

Ensimmäinen artikkelitesti ilmoitti keskeneräisistä luonnossarjoista. Astro löysi langanmenekkityökalun tyyppimäärityksestä puutteen, joka korjattiin. Ensimmäinen `npm run verify` pysähtyi tiedoston `YarnWeights.astro` linkin rivinvaihtoon. Muotoilin tiedoston Prettierillä ja tarkistin sen erikseen. Uusi `npm run verify` läpäistiin. Astro tarkisti 189 tiedostoa ja ilmoitti 0 virhettä, 0 varoitusta sekä kaksi aiempaa `http-cache-semantics`-vihjettä. ESLint, Prettier ja 289 testiä läpäistiin. Tietoturvatarkistus kattoi kaikkien 412 HTML-sivun CSP-käytännön. Muutettujen seurattujen tiedostojen `git diff --check` meni läpi.

Tarkistin erikseen rakennetun `dist`-hakemiston. Kaikkien kahdeksan julkisen kielen 48 työkalua ja 304 artikkelia löytyivät sekä levyltä että sivukartasta. Julkaistussa käännöskartassa oli 38 artikkeliavainta. Kuudelle esikatselukielelle ei syntynyt tuotantohakemistoja, kielivalintoja, kielilinkkejä tai osoitteita 412 HTML-sivulle tai sivukartan 411 osoitteeseen. Testiselaimet ja esikatselupalvelimet suljettiin.

**Valmius.** Kaikilla 14 kielellä on paikallisesti 6 työkalua ja 38 artikkelia. Käännöseriä tai odottavia sisäisiä linkkejä ei jäänyt. Kuuden esikatselukielen hyväksyntä, viralliset kielikohtaiset Google Play -merkit ja vaihe 7 ovat erillisiä julkaisutoimia. Sivustoa ei julkaistu eikä muutoksia viety GitHubiin.

### 27.12.2026 | Kuuden kielen julkaisuvalmistelu

**Vain paikallinen valmistelu.** Käyttäjä pyysi kaikkien kuuden kielen valmistelua ja kielijulkaisulle rajattua tarkistusta. Käyttäjä kielsi julkaisemisen tässä vaiheessa. Sivustoa ei julkaistu, sovelluksen julkaisuasetuksia ei muutettu eikä muutoksia viety GitHubiin.

- Japanin, korean, espanjan, italian ja molempien portugalin versioiden 228 artikkelia siirrettiin luonnoksista käännöskarttaan. Niiden lisäksi tuotantokoosteeseen tuli 36 työkalua, 12 listausta ja 30 kategoriaa. Reittien alkuosat ovat `/ja/`, `/ko/`, `/es/`, `/it/`, `/pt-br/` ja `/pt/`. Brasilian portugalin kielikoodi on `pt-BR`.
- [Googlen Partner Marketing Hubista](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/?folder=65627) haettiin alkuperäiset värilliset digikäyttöön tarkoitetut PNG-merkit (`jajp`, `kokr`, `eses`, `itit`, `ptbr`, `ptpt`). [Merkit](public/images/badges) vastaavat latauksia tavulleen. Japanin kuva on 270 × 80 px ja muut 478 × 142 px. Ennen sovelluksen julkaisua käyttäjälle näkyy edelleen käännetty ennakkoteksti.
- Ensimmäisen hakukonetarkistuksen 52 huomautusta korjattiin muokkaamalla sivujen hakuotsikoita ja kuvauksia. Kaikkien 714 kielikohtaisen sivun kieli, ensisijainen osoite, kielivalitsin, 14 vastavuoroista kielilinkkiä ja `x-default` tarkistettiin. Uusilla sivuilla tarkistettiin 570 merkin kuvatiedostot, mitat, vaihtoehtoiset tekstit, Google Play -linkit ja piilotus ennen sovelluksen julkaisua.
- Chromessa tarkistettiin paikallisesta koosteesta työkalulista, silmukkalaskuri, puikkokategoria ja mallitilkkuartikkeli kaikilla kuudella kielellä 320 ja 1366 pikselin leveyksillä. Näillä 48 sivukäynnillä tarkistettiin 72 merkin näkyminen vaihtamalla tilaa vain testiselaimessa, kielenvaihto näppäimistöllä sekä laskurin tulos 50 silmukkaa. Leveyden ylityksiä tai selainvirheitä ei löytynyt. Ulkopuolista äidinkielistä arviota ei ole tehty.

**Julkaisun tarkistus.** Tavallinen `npm run seo:gate` estää edelleen kaikki lisäykset. Erikseen valittava `--localization-release` hyväksyy vain täsmälleen nämä 306 lisäystä, kun kaikki 411 vanhaa osoitetta säilyvät. Vertailu perustuu ennen muutosta esikatselureiteistä ja artikkelien tiedostonimistä koottuun luetteloon. Aakkosjärjestykseen lajiteltujen täydellisten osoitteiden SHA-256 on `13168308046174800708026e9ede1207f1cde1dc1cba7b824152a34437bd5d9b`, jokaisen osoitteen perässä on LF-rivinvaihto. [Testi](scripts/seo-release-gate.test.mjs) tarkistaa myös puuttuvan, väärän, ylimääräisen ja toistetun osoitteen, poiston sekä hakukonevirheet.

**Tulos.** `npm run verify:localization` läpäistiin. Astro tarkisti 189 tiedostoa ja ilmoitti kaksi aiempaa `http-cache-semantics`-vihjettä, 0 virhettä ja 0 varoitusta. ESLint, Prettier ja 319 testiä läpäistiin. Sisällön suojauskäytäntö tarkistettiin 718 HTML-sivulta. Hakukone- ja linkkitarkistukset löysivät 718 paikalliselta ja 411 julkiselta sivulta 0 virhettä ja 0 varoitusta. Paikallisen sivukartan 717 osoitteesta 411 on nykyisiä ja 306 vastaa täsmälleen esikatselun osoitteita. Poistoja ei ollut. Kielijulkaisun raportissa `reports/seo-localization-gate.md` ei ollut esteitä. Erikseen ajettu `npm run seo:gate` pysähtyi odotetusti vain näihin 306 lisäykseen. Muutettujen seurattujen koodi- ja testitiedostojen `git diff --check` läpäistiin.
