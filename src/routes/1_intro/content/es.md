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
  text: 'Las dos de la Premier que todavía llevan apuestas en 2026-27. Detectamos cada marca, la ubicamos en la prenda y marcamos las que son casas de apuestas.'
  bet: 'apuestas'
  maker: 'fabricante'
without:
  title: 'Los {n} países donde no encontramos ninguna'
  text: 'Ninguna casa de apuestas online en las camisetas que analizamos. No descarta que las lleven en la espalda o en otras prendas, que no miramos.'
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
  note: 'Suma de todos los países. El año es el de inicio de la temporada (2019-20 cuenta como 2019). Dejamos afuera la indumentaria porque la mayoría de esas marcas son fabricantes y no sponsors.'
scenarios:
  title: 'Los 10 escenarios con más apuestas'
  unit: '% de camisetas con al menos una casa de apuestas online, por país, división y temporada. Solo torneos completos: {total} con {min} camisetas o más'
  incomplete: 'Quedan afuera {n} torneos de los que no tenemos la información completa: les faltan camisetas o no figuran en Transfermarkt, así que no sabemos quiénes jugaron.'
  division1: '1.ª división'
  division2: '2.ª división'
  argentina: '**¿Y Argentina?** La Primera División 2026 no llega al top 10: está en el puesto **{rank} de {total}**, con {bet} de {kits} camisetas ({pct}). El promedio de ese año en todos los países es {average}.'
  record: 'Es, además, el valor más alto que tuvo la Primera argentina.'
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
	import CountriesWithout from '../components/CountriesWithout.svelte';
	import Figure from '../components/Figure.svelte';
	import IndustryTrend from '../components/IndustryTrend.svelte';
	import KitAnalysis from '../components/KitAnalysis.svelte';
	import BrazilShirts from '../components/regulations/BrazilShirts.svelte';
	import Regulations from '../components/regulations/Regulations.svelte';
	import Scenarios from '../components/Scenarios.svelte';
	import StatTiles from '../components/StatTiles.svelte';

	let { v } = $props();
</script>

El 21 de noviembre de 2026, Boca y Atlético Mineiro jugaron en Barranquilla la final de la Copa Sudamericana ([ganó Boca, 2-0][final]). Unas semanas antes, la foto habría sido otra: una casa de apuestas en el pecho de cada uno.

<Figure
	src="news/boca-mineiro-sponsors.webp"
	alt="Camiseta de Boca con Betsson y camiseta de Atlético Mineiro con H2bet"
	caption="Antes de la prohibición en Brasil: Betsson en Boca, H2bet en Mineiro."
/>

Pero en septiembre el gobierno de Brasil [prohibió las apuestas online y su publicidad][brasil], con una medida provisional que sigue vigente mientras el Congreso la trata. Mineiro [perdió el patrocinio de H2bet][h2bet], pasó semanas sin sponsor principal y [estrenó uno nuevo][nuevo], ajeno a las apuestas, justo en la final.

<Figure
	src="news/sudamericana-2026-final.webp"
	alt="Final de la Sudamericana 2026: Mineiro con Torcedor Premiado, Boca con Betsson"
	caption="La final: Mineiro con Torcedor Premiado, Boca con Betsson."
/>

### No es un fenómeno local

Las casas de apuestas avanzaron sobre casi todas las ligas y divisiones que miramos: aparecieron alguna vez en {v.betCountries} de los {v.countries} países. En Brasil, antes de que el gobierno [prohibiera las apuestas y su publicidad](https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/), las llevaban {v.brazilBet} de los {v.brazilKits} clubes de Primera en {v.brazilSeason}; el pico que encontramos en nuestro análisis fue en {v.brazilPeakYear}, con {v.brazilPeak}.

<BrazilShirts />

En otros países la regulación ya se ve en las camisetas.

<Regulations />

<KitAnalysis />

<CountriesWithout />

### Qué miramos

Analizamos **{v.kits} camisetas** de las dos primeras divisiones de **{v.countries} países**, de {v.from} a {v.to}, buscando sponsors de casas de apuestas. Las fotos son de Football Kit Archive y casi todas ({v.home}) muestran la camiseta local, de frente.

Eso permite comparar miles de camisetas con el mismo criterio, pero tiene límites: las marcas que van en la espalda, el pantalón u otras prendas no aparecen. Pasa, por ejemplo, con [Sportsbet en la espalda][sportsbet] de la camiseta de Gimnasia y Esgrima La Plata. Más adelante lo vemos en detalle.

<StatTiles />

<BrandRanking />

<BrandExplorer />

### El rubro que más creció

En {v.from} las apuestas online estaban en el {v.start} de las camisetas. En {v.to} están en el **{v.end}**, primeras entre todos los rubros. En {v.from} aparecían en {v.leaguesFirst} liga; en {v.to}, en {v.leaguesLast}.

<IndustryTrend />

<Scenarios />

### Mucho más que camisetas

La camiseta es apenas una de las puertas de entrada.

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
<Card title="Clubes, sin tocar la camiseta">

En España no pueden estar en la camiseta, pero OlyBet firmó igual como socio fuera del país con el [Betis][betis] y con [Osasuna][osasuna]. Por eso no aparece en nuestra base.

</Card>
</Cards>

Y tal vez uno de los casos más resonantes de los últimos tiempos no fue una camiseta, sino [un aviso que recreó a Maradona con inteligencia artificial][maradona]. Con él empieza la historia en Argentina.

<!-- Fuentes. Para la vista previa de cada link, sumar su URL en ../previews.ts -->

[final]: https://en.wikipedia.org/wiki/2026_Copa_Sudamericana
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
