---
# Rotulos de los graficos y tarjetas de esta pagina; el texto corrido va abajo.
# Entre llaves, los numeros que pone cada componente. En los que llevan link o negrita vale [texto](url) y **negrita**.
common:
  count: '{bet} de {kits}'
  team: '{n} equipo'
  teams: '{n} equipos'
regulations:
  spain: 'España [las prohibió en las camisetas](https://www.lamoncloa.gob.es/consejodeministros/Paginas/enlaces/031120-enlace-juego.aspx)'
  netherlands: 'Países Bajos [prohibió el patrocinio deportivo](https://igamingbusiness.com/gaming/gaming-regulation/game-over-for-gambling-sponsorship-in-dutch-sport-as-ban-comes-into-effect/)'
  england: 'La Premier League [acordó sacarlas del frente](https://www.premierleague.com/en/news/3147426)'
  shirtsIn: 'camisetas en'
  sleeve: 'Las {n} que quedan las llevan en la manga.'
  with: 'camisetas con apuestas'
  brazilShirts: 'camisetas con apuestas en la Primera de Brasil, {season}'
analysis:
  title: 'Cómo se lee una camiseta'
  text: 'Las dos de la Premier que todavía llevan referencias a casas de apuestas durante 2026. Detectamos cada marca, la ubicamos en la prenda y marcamos las que pertenecen a dicho rubro.'
  bet: 'apuestas'
  maker: 'fabricante'
without:
  title: 'Los {n} países donde no encontré ninguna'
  text: 'Ninguna casa de apuestas online apareció como sponsor en las camisetas que analicé. Esto no descarta que se me haya pasado alguna o que las lleven en la espalda u otras prendas.'
stats:
  kits: 'camisetas analizadas'
  teams: 'equipos'
  brands: 'marcas sponsor distintas, de todos los rubros'
  betBrands: 'marcas de apuestas online: el {share} de las marcas'
  betKits: 'camisetas con al menos una: el {share}'
  betTeams: 'equipos que las llevaron: el {share}'
  betCountries: 'de {total} países con algún caso'
brands:
  title: 'Las 10 marcas que más camisetas patrocinaron'
  unit: 'Camisetas con la marca, entre las analizadas'
trend:
  title: 'Los 6 rubros con más presencia, año por año'
  unit: '% de las camisetas de cada temporada con al menos un sponsor del rubro'
  change: '{from} en {year} → {to} en {last}'
  note: 'Suma de todos los países. El año es el de inicio de la temporada (2019-20 cuenta como 2019). Dejé afuera el rubro indumentaria porque la gran mayoría de esas marcas figuran en la vestimenta como fabricantes y no como sponsors.'
scenarios:
  title: 'La hegemonía de las casas de apuestas: el top 10'
  unit: '% de camisetas con al menos una casa de apuestas online, por país, división y temporada. Solo torneos completos: {total} con {min} camisetas o más'
  incomplete: 'Quedan afuera {n} torneos de los que no tengo la información completa: les faltan camisetas o no figuran en Transfermarkt, así que no sé quiénes jugaron.'
  division1: '1.ª división'
  division2: '2.ª división'
  argentina: 'El valor más alto del rubro en la Primera argentina fue de {pct}, con {bet} de {kits} camisetas, y se dio durante {season}. Está en el puesto **{rank} de {total}**, bastante lejos del top 10, y aun así es el rubro presente en más camisetas del torneo. El promedio de ese año en todos los países es de {average}.'
# Como se muestran los nombres que vienen de los datos (la clave es el valor tal como esta en el json)
industry:
  'Finanzas': 'Finanzas'
  'Alimentos y bebidas': 'Alimentos y bebidas'
  'Apuestas Online': 'Apuestas online'
  'Retail y e-commerce': 'Retail y e-commerce'
  'Construcción': 'Construcción'
  'Telecomunicaciones': 'Telecomunicaciones'
region:
  'pecho': 'pecho'
  'pecho_superior': 'pecho superior'
  'cuello': 'cuello'
  'manga': 'manga'
  'parte_baja': 'parte baja'
check:
  title: 'Ejemplo: la {division} división de {country} durante la temporada {season}'
  division1: 'primera'
  division2: 'segunda'
  unit: 'Cada camiseta descargada se compara con los equipos que jugaron esa temporada, según Transfermarkt.'
  source: 'Football Kit Archive'
  downloaded: '{n} camisetas descargadas'
  compared: 'Cruce con Transfermarkt'
  comparedText: 'Quién jugó esa temporada y de quién hay camiseta.'
  ok: '{n} validadas: según Transfermarkt, el equipo jugó esa temporada.'
  no: '{n} descartadas: según Transfermarkt, el equipo no jugó esa temporada.'
  missing: '{n} faltantes: el equipo jugó según Transfermarkt, pero no hay camiseta disponible en Football Kit Archive.'
boxes:
  title: 'La relación de aspecto de los logos identificados'
  unit: 'Cada punto es un rectángulo que contiene un logo, según su ancho y su alto en la foto (en píxeles). Ambos ejes están en escala logarítmica. Sobre la diagonal, la caja es cuadrada.'
  x: 'ancho (px)'
  y: 'alto (px)'
  none: '{n} sin identificar'
  all: '{n} identificadas (sponsor, fabricante o escudo)'
  sponsors: '{n} identificadas como sponsor'
  buttonFirst: 'Toda marca'
  buttonLater: 'Solo sponsors'
  aria: 'Gráfico de puntos con el ancho y el alto de cada caja detectada. Los sponsors identificados quedan casi todos por debajo de la diagonal: son cajas más anchas que altas.'
boxesSecond:
  title: 'Sponsors identificados después de rotar las camisetas'
  unit: 'Cada punto es una caja, según su ancho y su alto en la foto original (en píxeles). Ambos ejes están en escala logarítmica. Sobre la diagonal, la caja es cuadrada.'
  x: 'ancho (px)'
  y: 'alto (px)'
  none: '{n} sin identificar'
  sponsors: '{n} identificadas como sponsor en la primera pasada'
  added: '{n} que sumó la segunda pasada'
  buttonFirst: 'Primera pasada'
  buttonLater: 'Con la segunda'
  firstGroup: 'Primera pasada: {n} sponsors identificados'
  secondGroup: 'Los {n} que sumó la segunda pasada'
  below: 'Debajo de la diagonal (más anchos que altos)'
  above: 'Encima de la diagonal (más altos que anchos)'
  aria: 'Gráfico de puntos con el ancho y el alto de cada caja detectada. Las que sumó la segunda pasada, en azul, se reparten a ambos lados de la diagonal, muchas de ellas más altas que anchas.'
anatomy:
  title: 'Así se ven los logos en una camiseta'
  unit: 'Cada rectángulo es una caja donde encontró un logo. Al lado, su recorte, lo que leyó el OCR y lo que decidió con cada uno.'
  noText: 'logo sin texto'
  auto: 'automático'
  ignored: 'ignorado'
  none: 'sin identificar'
  sponsor: 'sponsor'
  fabricante: 'fabricante'
  club: 'escudo'
  texto: 'por texto'
  posicion: 'por posición'
  hint: 'Pasá el mouse por una caja o por una fila (o tocala) para ver cómo se decidió.'
  why1: 'El OCR estaba muy seguro ({ocr}) de haber leído “{text}”. Eso se compara, letra por letra, con los nombres que Football Kit Archive indica para la camiseta (sponsor, fabricante y club): coinciden 5 de 6 letras con {match} ({score}) y, como supera el mínimo de 60 %, se le asigna solo.'
  why2: 'Sin texto que leer, el programa usa la convención de las camisetas: en el pecho superior, el escudo va del lado izquierdo de quien la usa. Y el club ya se sabe por la ficha: River Plate.'
  why3: 'Tampoco tiene texto: por convención, el fabricante va del lado derecho de quien la usa y es chico (mide menos del 2 % de la camiseta), así que se le asigna el que figura para la camiseta, adidas.'
  why4: 'El OCR leyó “{text}” dentro del escudo. Como ya se había capturado el escudo entero, esta caja repite lo mismo y se ignoró: interesaba el escudo, no el logo que lleva adentro.'
  why5: 'Es un logo diminuto en la parte baja de la camiseta: sin texto y sin una posición conocida, no se pudo asociar a ninguna marca.'
explorer:
  title: 'Explorá las marcas'
  unit: 'Cada camiseta con una casa de apuestas online, por país, división y marca.'
  country: 'País'
  division: 'División'
  division1: 'Primera'
  division2: 'Segunda'
  brand: 'Marca'
  all: 'Todas'
  clear: 'Quitar la selección'
  empty: 'Sin resultados'
  hint: 'Elegí un país o una marca'
  kits: 'Camisetas'
  teams: 'Equipos'
  brands: 'Marcas'
  seasons: 'Temporadas'
  countries: 'Países'
  close: 'Cerrar'
  nothing: 'No hay camisetas con esa combinación.'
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
---

<script>
	import BrandRanking from '../components/BrandRanking.svelte';
	import BrandExplorer from '../components/brands/BrandExplorer.svelte';
	import Card from '$lib/components/Card.svelte';
	import Cards from '$lib/components/Cards.svelte';
	import BoxSizes from '../components/BoxSizes.svelte';
	import CountriesWithout from '../components/CountriesWithout.svelte';
	import Figure from '../components/Figure.svelte';
	import IndustryTrend from '../components/IndustryTrend.svelte';
	import FigurePair from '../components/FigurePair.svelte';
	import KitAnatomy from '../components/KitAnatomy.svelte';
	import KitAnalysis from '../components/KitAnalysis.svelte';
	import BrazilShirts from '../components/regulations/BrazilShirts.svelte';
	import Regulations from '../components/regulations/Regulations.svelte';
	import Scenarios from '../components/Scenarios.svelte';
	import SeasonCheck from '../components/SeasonCheck.svelte';
	import StatTiles from '../components/StatTiles.svelte';

	let { v } = $props();
</script>

Sí, soy argentino, pero nunca fui muy futbolero. Lo he intentado, pero creo que es algo que se adquiere en cierta etapa de la vida que, en mi caso, ya ha pasado. Quizás por eso, al ver las notas de la prensa en los días previos a la [final de la Copa Sudamericana][final] entre Boca y Atlético Mineiro, lo que más me llamaba la atención no era cómo llegaban los planteles a la fecha decisiva, sino la “casualidad” de ver casas de apuestas en las camisetas de ambos.

<Figure
	src="news/boca-mineiro-sponsors.webp"
	alt="Camiseta de Boca con Betsson y camiseta de Atlético Mineiro con H2bet"
	caption="Antes de la prohibición en Brasil: Betsson en Boca, H2bet en Mineiro."
/>

La historia ya es conocida: ganó Boca, 2 a 0. Tal vez tan conocida como que en septiembre el gobierno de Brasil [prohibió las apuestas online y su publicidad][brasil], con una medida provisional que sigue vigente mientras el Congreso la trata. Por eso Mineiro [perdió el patrocinio de H2bet][h2bet] y, luego de semanas sin sponsor principal, [estrenó uno nuevo][nuevo], ajeno al mundo de las apuestas, justo en la final.

<Figure
	src="news/sudamericana-2026-final.webp"
	alt="Final de la Sudamericana 2026: Mineiro con Torcedor Premiado, Boca con Betsson"
	caption="La final: Mineiro con Torcedor Premiado, Boca con Betsson."
/>

El patrocinio de las casas de apuestas en el deporte, especialmente en el fútbol, está en pleno debate público en la Argentina. En ese contexto me surgieron algunas preguntas. ¿Cuántos clubes están siendo patrocinados por casas de apuestas, acá y afuera? ¿Cómo habrá sido la evolución en nuestras tierras, en la región y en las principales ligas de Europa? En Argentina vemos varias marcas del rubro: ¿son las mismas en todo el mundo o proliferaron muchas otras? No di con demasiada información al respecto, pero sí me encontré con [Football Kit Archive](https://www.footballkitarchive.com), una web que hace las veces de base de datos colaborativa de camisetas de fútbol. No es infalible, pero es bastante completa.

Ya dije que no soy muy futbolero. Otra cosa que no soy es periodista. Pero sí soy programador, así que me puse a descargar de esa web las camisetas de la primera y la segunda división de {v.countries} países (los de Sudamérica, las principales ligas de Europa, México y Estados Unidos), desde {v.from} hasta {v.to}.

Descargué miles de camisetas, una por cada combinación de club, liga y temporada, priorizando la de local. Como dije, la fuente no es infalible: muchas correspondían a clubes que no habían participado del torneo que indicaban. Para esos casos usé otra web, [Transfermarkt](https://www.transfermarkt.com), de donde obtuve los equipos participantes de cada liga y temporada. Cruzando ambas fuentes descarté las camisetas de clubes que, según Transfermarkt, no habían jugado esa temporada. Al final me quedaron casi 16 mil.

<SeasonCheck />

El resultado no es perfecto. Obtuve la camiseta de 9 de cada 10 equipos que figuran como participantes, y tres de cada cuatro torneos están completos. Además, para algunas temporadas, sobre todo de los primeros años en Sudamérica, Transfermarkt no tiene el listado y ahí, por descarte, me quedé con lo que había en Football Kit Archive.

Con las imágenes reunidas, un programa ubicó los logos con OWLv2 (un modelo de visión que detecta objetos a partir de una descripción en texto) y leyó sus textos mediante OCR para identificar los sponsors. Después revisé y corregí varios a mano, y muchos otros con la ayuda de IA generativa.

<KitAnatomy />

<BoxSizes />

Como se aprecia en el gráfico anterior, la gran mayoría de los logos identificados como sponsors (es decir, no eran marcas de fabricantes ni escudos de clubes) tienen un ancho mucho mayor a su alto: son logos horizontales. Los sponsors ubicados en diagonal o en vertical están subrepresentados.

Para mejorar esa situación decidí rotar las imágenes de todas las camisetas a 90º y 270º y volver a procesarlas, con el objetivo de mejorar la identificación de aquellas marcas con disposición vertical.

<BoxSizes variant="second" />

El cambio se ve a simple vista. De los sponsors que identificó la primera pasada, 19 de cada 20 eran logos horizontales. Por su parte, de los nuevos identificados en la segunda ejecución, casi la mitad (49 %) están en vertical. Eran marcas que el programa tenía delante y originalmente “no sabía leer”. Si bien 186 cajas no es una cantidad enorme, es una ventaja considerable: son casi 200 logos más, y 17 de las 45 marcas que aparecieron en esta pasada son completamente nuevas.

Por último, codo a codo con Claude Code, clasificamos cerca de 4.000 marcas en casi 30 rubros. Seguramente se haya colado algún error en esa clasificación, pero con semejante volumen de datos es un margen que me parece razonable aceptar.

Casi todas las fotos descargadas ({v.home}) muestran la camiseta local de frente, así que las marcas que figuran en la espalda, el pantalón u otras prendas no aparecen en el análisis. Pasa, por ejemplo, con [Sportsbet en la espalda][sportsbet] de la camiseta 2025 de Gimnasia y Esgrima La Plata.

<FigurePair
items={[
{
src: 'news/gimnasia-frente.webp',
href: 'https://www.footballkitarchive.com/gimnasia-y-esgrima-la-plata-2025-home-kit-344163/',
alt: 'Frente de la camiseta 2025 de Gimnasia y Esgrima La Plata, con RapiCuotas en el pecho',
caption: 'El frente de la camiseta 2025 de Gimnasia y Esgrima La Plata, obtenida de Football Kit Archive: no figura Sportsbet.'
},
{
src: 'news/gimnasia-sportsbet.webp',
href: 'https://www.instagram.com/p/DMBVCpvvcTk/',
alt: 'Espalda de la camiseta de Gimnasia y Esgrima La Plata con Sportsbet debajo del número',
caption: 'Sportsbet aparece en la espalda de esa misma camiseta. Extraído de la cuenta de Instagram oficial de Gimnasia y Esgrima La Plata.'
}
]}
/>

Hechas las aclaraciones, estas son algunas de las primeras cosas que encontré al analizar los datos.

### No es un fenómeno local

Las casas de apuestas avanzaron sobre casi todas las ligas y divisiones analizadas: aparecieron al menos una vez en {v.betCountries} de los {v.countries} países. En Brasil, durante {v.brazilSeason} y antes de que el gobierno [prohibiera las apuestas y su publicidad](https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/), las llevaban {v.brazilBet} de los {v.brazilKits} clubes de Primera. El pico que encontramos en nuestro análisis fue de {v.brazilPeak} camisetas en {v.brazilPeakYear} en la Primera división, y de {v.brazilSecondPeak} en la segunda división durante {v.brazilSecondPeakYear}.

<BrazilShirts />

En otros países la regulación ya se refleja en las camisetas.

<Regulations />

<KitAnalysis />

<CountriesWithout />

### Los números que impactan

<StatTiles />

<BrandRanking />

<BrandExplorer />

### El rubro que más creció

En {v.from} las apuestas online estaban en el {v.start} de las camisetas. En {v.to} están en el **{v.end}**, primeras entre todos los rubros. En {v.from} aparecían en {v.leaguesFirst} liga; en {v.to}, en {v.leaguesLast}.

<IndustryTrend />

<Scenarios />

### Mucho más que camisetas

Esta es apenas una de las tantas puertas de entrada.

<Cards>
<Card title="Selecciones">

Betano [es sponsor de la Selección Argentina][seleccion] desde la previa del Mundial 2026.

</Card>
<Card title="Jugadores">

Emiliano “Dibu” Martínez tiene [una relación comercial con Bplay][dibu], que le valió una investigación en Inglaterra.

</Card>
<Card title="Ligas">

La primera división de Colombia [pasó a llamarse Liga BetPlay][colombia] en 2020, y la argentina [tuvo a Betano en su nombre][lpf] en 2024 y 2025.

</Card>
<Card title="Copas">

La Copa de Brasil [se vendió como Copa Betano][copa] desde 2023.

</Card>
<Card title="Estadios">

El estadio del Stoke City [pasó a ser el bet365 Stadium][stoke]. En Bahía, la Fonte Nova [tuvo que suspender su acuerdo][bahia] con Casa de Apostas por la prohibición.

</Card>
<Card title="Clubes">

En España no pueden estar en la camiseta, pero aun así la casa de apuestas OlyBet firmó como socio fuera del país con el [Betis][betis] y con [Osasuna][osasuna]. Por eso no aparece en la base de camisetas analizadas.

</Card>
</Cards>

Y no caben dudas de que uno de los casos recientes más resonantes no fue una camiseta, sino [un aviso que en pleno Mundial 2026 recreó a Maradona con inteligencia artificial][maradona]. Dejando de lado el [blooper de TyC Sports, que emitió por error otra pieza de la misma campaña][blooper], preparada para el caso de que la Selección Argentina quedara eliminada del Mundial, la crítica apuntaba al uso de la imagen de una figura deportiva popular, que ya no está entre nosotros, para promocionar una plataforma que en cierto punto atenta contra el propio deporte.

<!-- Fuentes. Para la vista previa de cada link, sumar su URL en ../previews.ts -->

[final]: https://www.tycsports.com/copa-sudamericana/conmebol-copa-sudamericana-2026-atletico-mineiro-vs-boca-juniors-final-id772262.html
[brasil]: https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/
[h2bet]: https://www.otempo.com.br/sports/atletico/2026/10/3/atletico-confirma-fim-de-contrato-com-patrocinador-master-apos-mp-que-proibe-bets
[nuevo]: https://www.otempo.com.br/sports/atletico/2026/11/18/atletico-tera-patrocinador-master-para-final-da-sul-americana-com-direito-a-promocao-para-a-massa
[sportsbet]: https://www.instagram.com/p/DMBVCpvvcTk/
[seleccion]: https://focusgn.com/latinoamerica/la-afa-firma-un-convenio-de-patrocinio-con-betano
[dibu]: https://chequeado.com/el-explicador/por-que-investigan-al-dibu-martinez-por-promocionar-apuestas-y-que-regulaciones-existen-en-el-futbol/
[colombia]: https://igamingbusiness.com/marketing-affiliates/betplay-to-sponsor-colombian-football-league
[lpf]: https://www.ligaprofesional.ar/notas/institucional/2024/05/10/betano-nuevo-naming-sponsor-de-la-lpf/
[copa]: https://insideworldfootball.com/?p=138195
[stoke]: https://www.skysports.com/football/news/11095/10252178
[bahia]: https://atarde.com.br/esportes/fonte-nova-suspende-acordo-com-casa-de-apostas-apos-proibicao-das-bets-1403715
[betis]: https://casinobeats.com/2023/10/25/real-betis-olybet-deal/
[osasuna]: https://casinobeats.com/2023/02/08/olybet-partnership-laliga-osasuna/
[maradona]: https://www.24horas.cl/internacional/noticias/escandalo-en-argentina-por-casa-de-apuestas-que-uso-imagen-de-maradona
[blooper]: https://www.infocielo.com/tendencias/tyc-sports-emitio-por-error-un-spot-con-la-voz-de-maradona-lamentando-la-eliminacion-de-argentina
