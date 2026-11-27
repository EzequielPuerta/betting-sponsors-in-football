---
country:
  'Alemania': 'Alemania'
  'Argentina': 'Argentina'
  'Belgica': 'Bélgica'
  'Bolivia': 'Bolivia'
  'Brasil': 'Brasil'
  'Chile': 'Chile'
  'Colombia': 'Colombia'
  'Ecuador': 'Ecuador'
  'España': 'España'
  'Estados Unidos': 'Estados Unidos'
  'Francia': 'Francia'
  'Holanda': 'Países Bajos'
  'Inglaterra': 'Inglaterra'
  'Italia': 'Italia'
  'Mexico': 'México'
  'Paraguay': 'Paraguay'
  'Peru': 'Perú'
  'Portugal': 'Portugal'
  'Uruguay': 'Uruguay'
  'Venezuela': 'Venezuela'
chart:
  noData: 'sin datos suficientes'
  division1: 'Primera'
  division2: 'Segunda'
  unit: '% de las camisetas de cada temporada con una casa de apuestas online'
  front: 'En el cuerpo'
  sleeve: 'Solo en la manga'
  frontCount: '{n} de {total} en el cuerpo'
  sleeveCount: '{n} solo en la manga'
  photo: 'Flamengo contra Santos, 8 de octubre de 2026, con la frase en el lugar del sponsor principal.'
  photoAlt: 'Camiseta de Flamengo con la frase “Proibir não é proteger”'
rule:
  ban: 'Prohibición'
  limit: 'Restricción'
  deal: 'Acuerdo de clubes'
  law: 'Ley'
survivors:
  title: 'Siguen en 2026'
  none: 'ninguna'
  sleeve: 'manga'
explorer:
  country: 'País'
  search: 'Elegí un país'
  clear: 'Quitar la selección'
  empty: 'Sin resultados'
  note: 'No se dibujan los años con menos de 10 camisetas.'
---

<script>
	import Step from '$lib/components/scrolly/Step.svelte';
	import TextBlock from '$lib/components/TextBlock.svelte';
	import BanExplorer from '../components/BanExplorer.svelte';
	import BanStory from '../components/BanStory.svelte';
	import LogoCrops from '../components/LogoCrops.svelte';
	import Survivors from '../components/Survivors.svelte';

	let { v } = $props();
</script>

<TextBlock>

### Lo que pasó en otros lugares

Argentina acaba de prohibir la publicidad de apuestas. Otros países ya probaron, con reglas muy distintas. Los recorremos **de la más amplia a la más flexible**, para ver qué pasó en las camisetas y si las marcas encontraron cómo quedarse.

Contamos camisetas con una casa de apuestas online, separando las que la llevan en el cuerpo de las que la dejan solo en la manga. Como las fotos son de frente, **las mangas están subcontadas**.

</TextBlock>

<BanStory>

<Step view="brasil" refresh>

#### Brasil: prohibir las apuestas

La regla más amplia: desde septiembre de 2026, una [medida provisoria prohíbe operar y publicitar apuestas][mp]. Todavía la tiene que aprobar el Congreso, y [varios clubes pidieron frenarla en la Corte][justicia].

Nuestras fotos son anteriores: **{v.brazil.bet} de {v.brazil.kits}** en Primera y **{v.brazil2.bet} de {v.brazil2.kits}** en Segunda.

<Survivors country="Brasil" />

</Step>

<Step view="flamengo">

#### “Prohibir no es proteger”

El efecto fue inmediato y también la respuesta. Hubo clubes que salieron sin sponsor principal, y Flamengo usó ese lugar, que era de Betano, [para protestar contra la medida del gobierno de Lula][flamengo].

</Step>

<Step view="holanda">

#### Países Bajos: fuera del deporte

Desde julio de 2025, los operadores online [no pueden patrocinar clubes ni competiciones][holanda].

De un pico de {v.netherlandsBefore.bet} de {v.netherlandsBefore.kits} camisetas de Primera a **{v.netherlands.bet} de {v.netherlands.kits}**.

<Survivors country="Holanda" />

</Step>

<Step view="espana">

#### España: fuera de la camiseta

Un decreto de 2020 dice que [no se admite el patrocinio en camisetas ni equipaciones][boe]; los contratos vigentes duraron hasta mediados de 2021.

En Primera, de {v.spainBefore.bet} de {v.spainBefore.kits} a **{v.spain.bet} de {v.spain.kits}**, y así sigue.

<Survivors country="España" />

</Step>

<Step view="italia">

#### Italia: el disfraz

En el papel [está prohibida toda publicidad, incluso indirecta][italia], y el patrocinio desde 2019. Pero las marcas volvieron con otro apellido: _.sport_, _.live_, sitios de noticias o resultados.

En 2026 hay **{v.italy.bet} de {v.italy.kits}** en Primera.

<LogoCrops country="Italia" />

<Survivors country="Italia" />

</Step>

<Step view="belgica">

#### Bélgica: noticias y diarios

Desde 2025 [la casa de apuestas no puede ir en el frente][belgica]. Atrás o en las mangas [se admite solo el logo, chico y sin eslogan][belgica2], y en 2028 sale de las camisetas profesionales.

Pero el regulador, mientras la justicia no resuelva, [no sanciona las submarcas que no mencionan el juego][belgica]. En el pecho aparecen _News_, _Daily_ o _Score_.

Son **{v.belgium.bet} de {v.belgium.kits}** camisetas en Primera.

<LogoCrops country="Belgica" />

<div class="font-sans text-sm leading-snug text-base-content/60">De Segunda tenemos pocas camisetas ({v.belgium2.kits} en {v.belgium2.year}) y no dibujamos los años con menos de 10: ese salto hay que leerlo con cuidado.</div>

<Survivors country="Belgica" />

</Step>

<Step view="inglaterra">

#### Inglaterra: del frente a la manga

No es una ley. Los clubes de la Premier [acordaron en 2023 sacarlas solo del frente][premier] desde 2026-27: mangas y ropa de entrenamiento siguen permitidas.

En Primera pasó de {v.englandBefore.bet} de {v.englandBefore.kits} a {v.england.front} en el cuerpo y **{v.england.sleeve} en la manga**. En Segunda siguen {v.england2.front} en el cuerpo.

<LogoCrops country="Inglaterra" />

<Survivors country="Inglaterra" />

</Step>

<Step view="argentina">

#### Argentina: lo que viene

La ley [prohíbe el patrocinio, incluida la ropa deportiva][ley]. Se parte de **{v.argentina.bet} de {v.argentina.kits}** camisetas en Primera.

<Survivors country="Argentina" />

</Step>

</BanStory>

<TextBlock>

### ¿Funciona prohibir?

En las camisetas, depende de cómo esté escrita la regla y de cómo se controle. Donde la prohibición alcanzó al patrocinio sin atajos, como en España y Países Bajos, las apuestas desaparecieron de las fotos. Donde quedó una puerta, las marcas la usaron: un apellido nuevo en Italia y Bélgica, la manga en Inglaterra.

Eso no dice si se apuesta menos: solo qué se ve en la camiseta. En Argentina habrá que mirar tres cosas: si el frente se vacía, si aparecen las mangas y si las casas vuelven disfrazadas de medio o de app.

### Compará vos

Los 20 países que miramos, en sus dos primeras divisiones.

</TextBlock>

<div class="column -mt-8 pb-10">

<BanExplorer />

</div>

<!-- Fuentes. Para la vista previa de cada link, sumar su URL en ../previews.ts -->

[mp]: https://www.metropoles.com/esportes/brasileirao-retorna-com-clubes-sem-patrocinio-de-bets-nos-uniformes
[justicia]: https://www.lance.com.br/futebol-nacional/por-que-sao-paulo-corinthians-e-atletico-mg-jogaram-com-bets-na-camisa.html
[flamengo]: https://www.cnnbrasil.com.br/esportes/futebol/flamengo/flamengo-protesta-em-camisa-contra-a-mp-das-bets-proibir-nao-e-proteger/
[holanda]: https://www.government.nl/latest/news/2025/06/30/new-justice-and-security-laws-as-of-1-july-2025
[boe]: https://www.boe.es/buscar/doc.php?id=BOE-A-2020-13495
[italia]: https://www.nss-sports.com/en/long-form/47031/how-italian-football-circumvents-the-betting-advertising-ban
[belgica]: https://gamingcommission.be/en/rd-advertising
[belgica2]: https://powerplay.be/belgian-ban-on-gambling-advertising-in-the-sports-sector/
[premier]: https://bettorsinsider.com/soccer/2026/08/18/premier-league-shirt-sponsorships-transform-this-season-as-20-year-gambling-sponsor-era-ends-under-new-uk-ban/
[ley]: https://www.parlamentario.com/2026/11/26/el-senado-convirtio-en-ley-el-proyecto-de-prevencion-de-la-ludopatia-y-regulacion-de-las-apuestas-online/
