# KnitTools Spanish writing guide

This guide covers `es` knitting articles and tools. Keep article drafts out of the public translation map.

## Voice, gauge and units

Address the reader with tú. Use teje, mide, cuenta and comprueba. Introduce muestra de tensión, then use muestra for the swatch and puntos y vueltas en 10 cm for gauge. Distinguish tejido en plano from en circular. Introduce hileras or pasadas when a vuelta in a flat pattern could be mistaken for a full trip back and forth. Write 21,5 puntos and 4,5 mm.

Use punto del derecho, punto del revés, punto jersey, punto bobo (Santa Clara in parts of Latin America), elástico, hebra, menguar or disminuir and cerrar los puntos. Agujas is the general term. Some Chilean patterns use palillos. Distinguish grosor, metraje, ovillo, madeja and lote de tinte. Jersey or suéter, contorno de pecho and holgura describe the garment and its fit. Use mm for diameter and cm for lengths.

## App and pattern vocabulary

Check the Android play-production worktree under `app/src/main/res/values-es/`. Use strings.xml and reference_strings.xml for labels and terminology. Check strings_count_recovery.xml for the action _¿Has perdido la cuenta?_ in _Historial del contador_. Use the full operation in a tutorial. Keep the original abbreviation visible in pattern examples.

| App key or pattern term | Spanish |
|---|---|
| `tool_cast_on_calculator` | Calculadora de montaje |
| `tool_yarn_estimator` | Calculadora de hilo |
| `measure_swatch` | Usar las medidas de la muestra |
| `counter_unit_rows` | filas |
| `counter_unit_rounds` | vueltas |
| `tab_insights` | Estadísticas |
| CO | Montar |
| BO | Rematar |
| k | Derecho |
| p | Revés |
| yo | Lazada |
| k2tog | Tejer 2 juntos del derecho |
| ssk | Deslizar, deslizar, tejer del derecho |
| M1L | Aumentar 1 punto inclinado hacia la izquierda |
| M1R | Aumentar 1 punto inclinado hacia la derecha |

Use _Cantidad de hilo_ on the website and _Calculadora de hilo_ for the Android control. Keep the two browser calculators separate from Android projects and counters. Check the source quantity, unit and named size in the yarn comparison. Follow the published gauge and dimensions before rounding to whole balls. Distinguish US, old UK and Japanese needle numbers from the diameter in mm. Use the site's existing eight yarn categories and explain the current CYC difference. WPI is a range, not a fibre test.

## Sources in context

- [Katia, following patterns and adjusting the sample](https://www.katia.com/blog/es/consejos-para-seguir-patrones-de-revistas-katia-tejer-sin-dudas/)
- [Katia, circular knitting](https://www.katia.com/blog/es/tejer-con-agujas-circulares-patrones-trucos-sin-costuras/)
- [Revesderecho, montaje](https://www.revesderecho.com/blogs/the-blog/montaje-de-puntos)
- [Revesderecho, muestra de tensión and regional terms](https://www.revesderecho.com/blogs/the-blog/conociendo-tu-hilado)
- [Craft Yarn Council body measurements](https://www.craftyarncouncil.com/standards/body-sizing) and [yarn categories](https://www.craftyarncouncil.com/standards/yarn-weight-system) for the shared numerical references.

## Article terminology checked against Spanish knitting sources

- Keep _muestra_ for the knitted piece and _tensión_ for the count over a stated distance. Distinguish the full _contorno_ from the _ancho en plano_. A hat worked in the round uses the full finished circumference in the width field. See [Tejer en inglés on sizing and holgura](https://tejereningles.es/elegir-talla/) and [Katia on circular swatches](https://www.katia.com/blog/es/muestra-tension-circular-steek/).
- Use _hebra_ for yarn carried loosely behind a swatch, _hebra flotante_ for a strand in colourwork and _bucle_ for a loop pulled through an edge. Reserve _lazada_ for a yarn over in stitch instructions. See [Pim, pam, teje on stranded knitting](https://pimpamteje.com/consejos-para-tejer-colorwork/) and [We Are Knitters on dropped stitches](https://blog.weareknitters.es/trucos-para-tejer/como-recuperar-puntos-en-tu-labor/).
- For M1, explain _aumento intercalado_ with the horizontal strand between stitches. Specify insertion direction for M1L and M1R. For an overlap join say _teje un punto con las dos hebras juntas_. The term _punto doble_ already occurs in German short rows. Compare [Guía para tejer bien, a knitter's pattern discussion](https://guiaparatejerbien.foroactivo.com/t532-patron-de-booties-o-zapatitos-para-bebe) with [Filipa Carneiro's Spanish pattern key](https://rosarios4.com/wp-content/uploads/2024/04/Tutorial_400_Hibisco_Tam1_Filipa_Carneiro_Rosarios4_ES.pdf#page=7).
- Use _punto Kitchener_ or _costura invisible con puntos vivos_ for grafting. Describe the path of the yarn needle and which stitches stay on the knitting needles. Compare [Tejer en inglés](https://tejereningles.es/kitchener-stitch-punto-kitchener-costura-invisible/) and [Mamma DIY](https://www.mammadiy.es/2021/02/14/como-hacer-costura-invisible-a-dos-agujas/).
- Distinguish _marcador con cierre_ on the fabric, _anilla_ between stitches and _cuentavueltas_ for a running count. Compare [Katia's locking markers](https://www.katia.com/ES/articulo-60-marcadores-de-puntos-de-colores-7103.html) and [counter](https://www.katia.com/ES/articulo-cuentavueltas-redondo-imantado-7475.html). Keep the app's _filas_ and _vueltas_ in descriptions of its controls.

## Further checks for instructions

- For gauge, use _contar fracciones de punto_ and explain what happens when the mark falls _a mitad de un punto_. A difference of _medio punto_ is clear in a calculation. Avoid _contar medios puntos_ in a standalone heading or search snippet, as _medio punto_ is also a crochet term for _punto bajo_. Compare [Katia's knitting guidance](https://www.katia.com/blog/es/consejos-para-seguir-patrones-de-revistas-katia-tejer-sin-dudas/) with [Crochet con Sole](https://crochetconsole.com/medio-punto-o-punto-bajo-a-crochet/) and [Amigos del Crochet](https://www.amigosdelcrochet.com/puntos-basicos/).
- In a [montaje de hebra larga](https://tejereningles.es/aprende-tejer-2/), name the _cabo largo_ and the _hebra que va al ovillo_. Explain slipping a stitch as _deslizar sin tejer como si fueras a tejer del derecho_ when the direction matters. [Tejer en inglés](https://tejereningles.es/ssk-ddt/) and [Knitidea](https://www.knitidea.es/tutoriales-para-tejer/disminuciones/disminucion-ddt-ssk-en-ingles/) show local abbreviations for SSK. Keep the printed abbreviation visible.
- Use _tintada_ or _lote de tinte_ for yarn dyed together and _número de color_ for the shade. See [a knitter's account of matching tintadas](https://conejosatutiplen.blogspot.com/2014/03/que-es-la-tintada-de-un-ovillo-por-que.html). With circular needles distinguish _bucle de cable_ from a loop of yarn. [Katia's sock tutorials](https://www.katia.com/blog/es/videotutoriales-para-tejer-calcetines-con-magic-loop/) retain _magic loop_.
- In the [Harvest cardigan](https://blog.tincanknits.com/2013/12/24/lets-knit-a-cardigan/), distinguish _las tapetas de los delanteros_ from the whole _delanteros_. See [Katia's use of tapetas](https://www.katia.com/ES/patrones-lanas-estambres-primavera-verano-hombre-chaqueta-6197-53.html).
- Describe a _steek_ with the order of the operations. In a cardigan, _abrir una chaqueta tejida en circular_ explains which part is worked in the round. The pattern specifies where to reinforce the fabric and cut. Compare [Tejer en inglés](https://tejereningles.es/steek-tecnica-para-cortar-punto/) and [Katia](https://www.katia.com/blog/es/muestra-tension-circular-steek/).
- For a sock use _solapa del talón_ for the flap, _giro del talón_ for the turn and _cuña_ for the triangular shaping at each side. In _talón de última hora_ instructions, distinguish a planned opening with waste yarn from cutting the knitted tube. Compare [Katia's six methods](https://www.katia.com/blog/es/tejer-talones-de-calcetines/) and [Tejer en inglés](https://tejereningles.es/afterthought-heel/).
- A _devanadera_ or _devanadora_ holds the open _madeja_ while the _ovilladora_ winds the _ovillo_. Compare [Garmon Yarns](https://www.garmonyarns.com/blogs/blog/devanadora-de-lana-manual-como-elegirla-bien) and [Chile Costura](https://chilecostura.cl/madejero-lana-sh-001).

## Working through the examples

- In a [muestra de tensión](https://tejereningles.es/muestra-de-tension/), specify the stitch pattern, measurement span and washing state. When sizes are at stake, write _si te caben 18 puntos en 10 cm_ before changing the count. Otherwise readers may think the number of stitches on the needle changed.
- For [kfb](https://tejereningles.es/kfb-dft/) and pfb, use _hebra delantera_ and _hebra trasera_ of the same stitch. Tell the reader when to release it from the left needle. Compare [Knitidea’s related increase](https://www.knitidea.es/videos/video-tutoriales/aumento-dfdf-kfbf-en-ingles/). Keep these distinct from the _hebra horizontal entre dos puntos_ lifted for M1.
- The paper band is the _etiqueta_ or _faja_ as in [Katia](https://www.katia.com/blog/es/informacion-etiquetas-ovillos-lanas/). A calculation using a weighed sample yields grams. Convert those grams with the actual _metros por ovillo_ and _gramos por ovillo_ before describing a result in metres.
- [Afieltrarse](https://www.katia.com/blog/es/lana-para-afieltrar-consejos-patrones/) describes wool compacting and losing stitch definition. Keep it distinct from _encoger_, a change in size. Follow the [care instructions](https://www.katia.com/blog/es/cuidar-prendas-de-lana/) for the specific yarn.

## Reading pattern instructions

- For MB (_make bobble_), give _bodoque_ and direct readers to the specific pattern instructions. _Garbanzo_ also occurs. Compare [Tejamos Sonrisas](https://www.tejamossonrisas.es/como-tejer-bodoques-a-dos-agujas/) and [Labores y Punto](https://www.laboresypunto.es/dos-agujas/muestras-de-puntos/tejer-punto-bodoque-o-garbanzo-grande-dos-agujas).
- Use _punto retorcido_ for a stitch whose legs cross, as in [punto jersey retorcido](https://blog.weareknitters.es/puntos-tejer/punto-jersey-retorcido/). A _cruce_ may involve several stitches in a cable. Distinguish both from a [punto suelto](https://www.laboresypunto.es/cursos-trucos-tips-para-tejer/recuperar-colocar-puntos-sueltos-en-aguja).
- For _saddle shoulder_, use _hombro martillo_ and describe the strip across the top of the shoulder. Compare [Ali Llago](https://www.ravelry.com/patterns/library/espinillo-cardi) and [Beagle.knits](https://www.ravelry.com/patterns/library/acebo-vest). For sizing, distinguish _ancho de sisa a sisa_ from _contorno de pecho_, as in [Soraya García’s sizing advice](https://www.ravelry.com/patterns/library/fringe-sweater).

## Finishing and accessories

- For a neckband, explain _levantar puntos_ by showing how to pull a new loop through the edge. Distinguish this from _volver a poner en la aguja los puntos en espera_. Compare [Fermina Tejidos](https://www.youtube.com/watch?v=XylarIiZ8Ko) and [DROPS](https://www.garnstudio.com/video.php?id=1787&lang=es).
- Use _coronilla_ for the crown of a hat. Explain whether it is shaped with decreases from the brim up or increases from the top down. Compare [Gorro Base](https://www.ravelry.com/patterns/library/gorro-base) and [Gorro Newyorker](https://www.ravelry.com/patterns/library/gorro-newyorker).
- Use _varillas de bloqueo_ along an edge and _alfileres_ to hold them in place. _Alambres de bloqueo_ also occurs. Compare [Tejamos Sonrisas](https://tejamossonrisastienda.es/producto/set-varillas-de-bloqueo-knitpro/) and [Tessiland](https://www.tessiland.com/es/herramientas-de-sastrera/13253-alambre-para-bloqueo-de-encaje-knitpro.html). Distinguish the measuring window of a _regla para muestras_ from the holes of a _calibrador de agujas_, as in [Clover](https://www.clover-mfg.com/es/project/sweet-grapes-cowl/).

## Cast-ons and colourwork

- In a _montaje tejido_ the new loop is drawn through the last stitch. In a _montaje de cable_ draw a loop between the two stitches nearest the tip. In both, place the new loop on the left needle and leave the existing stitches in place. Compare [this Spanish cast-on demonstration](https://www.youtube.com/watch?v=MuzFQtrSA2E) and [Punto y Lana](https://puntoylana.com/como-montar-puntos-en-dos-agujas-paso-a-paso-para-principiantes/).
- In _intarsia_ allow a separate supply of yarn for each area of colour. In _jacquard_ count the _hebras flotantes_ on the reverse too. Compare [El Arte de Tejer](https://www.artedetejer.com/nota-de-la-editora/tecnicas-de-color-que-no-puedes-dejar-de-aprender), [Knitidea](https://www.knitidea.es/tutoriales-para-tejer/intarsia-y-como-manejar-los-hilos/) and [Katia's pattern collection](https://www.katia.com/blog/es/patrones-faciles-de-punto-revista-katia-ninos/).

## Repairing stitches

- Introduce the _línea de vida_ as a _hilo de seguridad_ passed through every live stitch on a completed row, including yarn overs. Leave the markers out. A dropped stitch can be secured individually with a _marcador con cierre_. See [Tejamos Sonrisas](https://www.tejamossonrisas.es/como-corregir-errores-al-tejer/) and [Woolanie](https://woolanie.com/aprende/lifeline-en-tejido-como-usarlo/).

## Joining seams

- For _costura invisible vertical_ or _punto de colchón_, explain how to pick up the horizontal strands between the edge column and the next one on each piece. Use _punto Kitchener_ for grafting two sets of live stitches. Compare [Knitidea](https://www.knitidea.es/tutoriales-para-tejer/unir-dos-piezas-en-vertical-con-aguja/) and [Lyra Tejidos](https://lyratejidos.com.ar/blog/como-hacer-costuras-invisibles-tejido-dos-agujas).

## Trying a new needle size and starting a cast-on

- After a change of needle size, write _teje otra muestra y vuelve a contar los puntos y las vueltas_. See [Katia's magazine instructions](https://www.katia.com/blog/es/consejos-para-seguir-patrones-de-revistas-katia-tejer-sin-dudas/) and [Tejer en inglés](https://tejereningles.es/muestra-de-tension/). In [Top Artemisa](https://www.ravelry.com/patterns/library/top-artemisa), _palillo_ can refer to a knitting needle. Compare [Revesderecho](https://www.revesderecho.com/products/palillo-circular-80-cm-natural-symphonie).
- For a _montaje de cable_ starting with a _nudo corredizo_, make the second stitch as for a _montaje tejido_. Only then can the needle go between two stitches. If these stitches already exist, start at the gap. See [We Are Knitters](https://blog.weareknitters.es/puntos-tejer/montar-puntos-cable-cast/). In SSK, slip the stitches one at a time knitwise and insert the left needle through both from the front before working them together. See [Knitidea](https://www.knitidea.es/tutoriales-para-tejer/disminucion-ddt-ssk-en-ingles/).

## Yarn ends and garment construction

- For the _unión rusa_, identify the two yarn ends by where they lead, _hacia la labor_ and _hacia el ovillo nuevo_. Where _cabos_ could mean the plies, refer to each end as _la punta de la hebra_. See [We Are Knitters](https://blog.weareknitters.es/trucos-para-tejer/unir-lana-o-algodon-con-el-metodo-ruso/).
- _Hombro martillo_ is attested for _saddle shoulder_. Describe the strip across the top of the shoulder when introducing it. See [Espinillo Cardi](https://www.ravelry.com/patterns/library/espinillo-cardi) and [DROPS White Water Jacket](https://www.garnstudio.com/pattern.php?cid=23&id=10068&page=5). For blocking, distinguish _lavar_, _dejar en remojo_ and _enrollar en una toalla_ in [DROPS care instructions](https://www.garnstudio.com/yarn-care.php?cid=23).

## Variants in sock patterns

- _Escudete_ is another name for a gusset. Identify its location in the specific construction before describing increases or decreases. Compare [Calcetines miércoles](https://www.ravelry.com/patterns/library/calcetines-miercoles), [French Braid](https://aprendeatejer.com/product/calcetines-french-braid/) and [Cobijeru](https://tejereningles.es/producto/cobijeru/).
