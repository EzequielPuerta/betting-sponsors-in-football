---
# Rotulos de los componentes (botones, graficos, tarjetas, video). El texto que se lee de corrido va abajo.
# Entre llaves, lo que completa cada componente. En los que llevan formato vale **negrita**.
maradona:
  aria: 'La publicidad con Maradona'
  # textos sobre el video, en orden: t* mientras se reproduce solo, s* con el scroll
  t0:
    kicker: 'Publicidad de BetWarrior'
    text: 'En pleno Mundial 2026, una casa de apuestas lanzó esta publicidad en Argentina...'
  t1:
    text: '...en medio del debate por la creciente ludopatía.'
  t2:
    text: 'La voz suena como la de Diego Maradona'
  t3:
    text: 'quien murió en noviembre de 2020.'
  s0:
    kicker: 'Paremos la pelota'
    text: 'Su imagen y su voz fueron recreadas con inteligencia artificial con fines publicitarios.'
  s1:
    text: 'En medio de fuertes críticas, se reveló que la familia lo había autorizado.'
  final:
    kicker: 'Hasta dónde llegan las casas de apuestas'
    text: '¿Qué ocurre en el fútbol de todos los días?'
  scrollHint: 'Seguí bajando ↓'
  soundOn: 'Activar sonido'
  soundOff: 'Silenciar'
  youtube: 'Ver el video en YouTube'
  skip: 'Saltar video'
pick:
  feedback:
    none: 'Todavía no elegiste ninguno. Hacé clic en cualquier punto.'
    partialOne: 'Elegiste {home} {homeGoals}–{awayGoals} {away}. Falta uno.'
    partialMany: 'Elegiste {home} {homeGoals}–{awayGoals} {away}. Faltan {missing}.'
    doneOne: 'Listo: {goals} goles repartidos en {rounds} fecha. Seguí bajando.'
    doneMany: 'Listo: {goals} goles repartidos en {rounds} fechas. Seguí bajando.'
  hint:
    picked: 'Elegido · tocá para sacarlo'
    max: 'Ya elegiste todos los que podías'
    pick: 'Tocá para elegirlo'
  list:
    remove: 'Sacar este partido'
    empty: '{n} · sin elegir'
    random: 'Elegir al azar'
    clear: 'Borrar'
gate:
  one: 'Falta 1 partido para seguir. Elegilos con un clic, o usá «Elegir al azar».'
  many: 'Faltan {missing} partidos para seguir. Elegilos con un clic, o usá «Elegir al azar».'
chart:
  matchday: 'Fecha del torneo'
  kickoff: 'Horario de inicio'
  goals: 'Goles'
  matches: 'Partidos'
  legend:
    impact: 'Impacto de sponsors de apuestas'
  round:
    short: 'F'
    long: 'Fecha'
  matchCount:
    one: '{n} partido'
    many: '{n} partidos'
  avgIndex: 'Índice promedio'
  avgIndexRound: 'Índice promedio de la fecha'
  seasonAverage: 'Promedio de la temporada: {value}'
impactLabel:
  none: 'Ninguno'
  one: 'Uno de los dos'
  both: 'Los dos'
pickLabel:
  rest: 'Resto'
  picked: 'Elegido'
match:
  tooltipTitle: 'Fecha {round} · {date}, {time}'
  meta: 'Fecha {round} · {date}'
  index: 'índice {value}'
results:
  method: 'Cómo se calcula el índice de cada partido'
  kicker: 'Tu resultado'
  headline: 'En **{withBet} de tus {max} partidos** hubo casas de apuestas en las camisetas'
  sightings: 'Entre los dos equipos de cada partido se vieron **{sightings} {brandWord}** en total, de **{brands} {companyWord}** ({names}).'
  brandOne: 'marca'
  brandMany: 'marcas'
  companyOne: 'casa distinta'
  companyMany: 'casas distintas'
  noBet: 'Ninguna camiseta de los equipos de tus partidos llevaba una casa de apuestas.'
  closing: '¿Tuviste suerte o mala suerte? Para saberlo hay que mirar los {total} partidos, no solo {max}.'
  average:
    kicker: 'Índice promedio de tus partidos'
  incomplete:
    title: 'Todavía te faltan partidos'
    text: 'Elegiste {picked} de {max}. Volvé al gráfico o dejá que el azar complete el resto.'
    button: 'Completar al azar'
  index:
    col: 'Índice'
    none: 'Ninguno de los dos equipos tiene una casa de apuestas en la camiseta'
    one: 'Solo uno de los dos equipos la tiene'
    both: 'Los dos equipos la tienen'
    note: 'En cualquier zona visible de la camiseta de frente: pecho, pecho superior, cuello, manga o parte baja.'
  when:
    col: 'Cuando…'
kit:
  none: 'Sin sponsors detectados'
impact:
  stat:
    total: 'partidos en la primera fase'
    atLeastOne: 'con al menos un equipo con casa de apuestas'
    both: 'con los dos equipos con casa de apuestas'
    average: 'índice promedio de toda la temporada'
  # como se nombra el puesto del rubro de apuestas: "el segundo rubro"
  ranks:
    r1: 'primer'
    r2: 'segundo'
    r3: 'tercer'
    r4: 'cuarto'
    r5: 'quinto'
    other: '{n}.º'
  overtaken: '{industry} las supera por poco, con {clubs}.'
wheel:
  aria: 'Rubro del sponsor principal de cada club'
  center: 'Sponsor principal'
  clubs: '{n} clubes'
  noSponsor: 'Sin sponsor'
  industry: 'Rubro'
  bet: 'Casa de apuestas'
# Como se muestran los nombres que vienen de los datos (la clave es el valor tal como esta en el json)
industry:
  'Consumo masivo': 'Consumo masivo'
  'Finanzas': 'Finanzas'
  'Apuestas': 'Apuestas'
  'Alimentos y bebidas': 'Alimentos y bebidas'
  'Construcción': 'Construcción'
  'Gubernamental': 'Gubernamental'
  'Organismos y gremios': 'Organismos y gremios'
  'Química y plásticos': 'Química y plásticos'
  'Retail y e-commerce': 'Retail y e-commerce'
  'Salud': 'Salud'
  'Servicios': 'Servicios'
  'Sin sponsor': 'Sin sponsor'
  'Otros': 'Otros'
  'Apuestas Online': 'Apuestas online'
  'Aseguradoras': 'Aseguradoras'
  'Automotriz': 'Automotriz'
  'Educación': 'Educación'
  'Electrodomésticos': 'Electrodomésticos'
  'Energía': 'Energía'
  'Indumentaria y textil': 'Indumentaria y textil'
  'Maquinaria y equipos': 'Maquinaria y equipos'
  'Minería y metales': 'Minería y metales'
  'Prensa': 'Prensa'
  'Tecnología': 'Tecnología'
  'Telecomunicaciones': 'Telecomunicaciones'
  'Transporte y logística': 'Transporte y logística'
  'Turismo': 'Turismo'
region:
  'pecho': 'pecho'
  'pecho_superior': 'pecho superior'
  'cuello': 'cuello'
  'manga': 'manga'
  'parte_baja': 'parte baja'
evolution:
  unitFiltered: 'Cada miniatura es una camiseta. Arriba de cada año, cuántas llevan lo que elegiste sobre el total. Tocá una para verla.'
  stats:
    ofAll: 'de todas las camisetas'
    ofTeam: 'de las camisetas de {team}'
    ofCategory: 'de las que llevan algo de {category}'
    count: '{n} de {total}'
  search:
    clear: 'Quitar la selección'
    empty: 'Sin resultados'
  team:
    label: 'Equipo'
    all: 'Todos'
    unit: 'Las camisetas de {team}, año por año, con las marcas que detectamos. Tocá una para verla.'
    noBrands: 'sin marcas'
    noKit: 'sin camiseta'
  filter:
    label: 'Rubro o marca'
    all: 'Casas de apuestas (vista original)'
    categories: 'Rubros'
    brands: 'Marcas'
    rest: 'El resto'
  title: 'Las camisetas de Primera, año por año'
  unit: 'Cada miniatura es una camiseta. Arriba de cada año, cuántas llevan casa de apuestas sobre el total. Tocá una para verla.'
  legend:
    online: 'Apuestas online'
    traditional: 'Apuestas tradicionales (bingos, casinos, loterías)'
    none: 'Sin casa de apuestas'
  badge:
    online: 'online'
    traditional: 'tradicional'
  open: '{team}, {year}: ver la camiseta'
  prev: 'Camiseta anterior'
  next: 'Camiseta siguiente'
  close: 'Cerrar'
  position: '{n} de {total}'
  noBrands: 'No detectamos marcas en esta camiseta.'
  maker: 'fabricante'
---

<script>
	import KitEvolution from '../charts/evolution/KitEvolution.svelte';
	import Impact from '../components/impact/Impact.svelte';
	import Maradona from '../components/maradona/Maradona.svelte';
	import Mark from '../components/story/Mark.svelte';
	import Note from '../components/story/Note.svelte';
	import Pick from '../components/pick/Pick.svelte';
	import PickFeedback from '../components/pick/PickFeedback.svelte';
	import PickList from '../components/pick/PickList.svelte';
	import Results from '../components/result/Results.svelte';
	import SeasonStats from '../components/impact/SeasonStats.svelte';
	import Step from '$lib/components/scrolly/Step.svelte';
	import TextBlock from '$lib/components/TextBlock.svelte';

	let { v } = $props();
</script>

<Maradona />

<TextBlock>

Cuando mirás un partido de la Liga Profesional, ¿cuántas veces ves el logo de una casa de apuestas en las camisetas?

Antes de contestar, probemos con partidos de verdad: los {v.total} que se jugaron en la primera fase del último torneo.

</TextBlock>

<!-- primer scrolly: el lector elige partidos. Cada <Step> es un paso; `view` es el estado del grafico -->
<Pick>

<Step view="overview" refresh>

La primera fase del Torneo Clausura de la Liga Profesional dejó **{v.total} partidos** en {v.rounds} fechas.

</Step>

<Step view="overview">

Cada punto es uno de esos partidos. Lo ubicamos según la **fecha del torneo** y el **horario** en que arrancó.

</Step>

<Step view="overview">

El tamaño marca los **goles**: los partidos más chicos terminaron con pocos, los más grandes con muchos.

</Step>

<Step view="pick" height={3}>

Ahora te toca a vos. Elegí **{v.maxPicks} partidos al azar**, con un clic sobre <Mark color="rest">cualquier punto</Mark>.

<PickFeedback />

<PickList />

</Step>

</Pick>

<Results />

<!-- segundo scrolly: toda la temporada -->
<Impact>

<Step view="all" refresh>

Volvamos al gráfico completo, con los **{v.total} partidos**. Los tuyos están marcados en el color de tu selección.

</Step>

<Step view="impact">

Ahora pintamos cada partido según el **índice de sponsors de casas de apuestas online**: <Mark color="none">0</Mark> si ninguno de los dos equipos tiene una en la camiseta, <Mark color="one">{v.half}</Mark> si la tiene uno y <Mark color="both">1</Mark> si la tienen los dos.

</Step>

<Step view="impact">

En <Mark color="none">{v.none} partidos ({v.nonePct})</Mark> ninguno de los dos equipos tenía una casa de apuestas en el pecho, la manga o cualquier otra zona visible de la camiseta. En <Mark color="one">{v.one} ({v.onePct})</Mark> la tenía uno, y en <Mark color="both">{v.both} ({v.bothPct})</Mark>, los dos.

</Step>

<Step view="impact" height={1.5}>

En más de la mitad de los partidos de la primera fase (**{v.atLeastOnePct}**) hubieras visto una casa de apuestas en alguna camiseta.

<SeasonStats />

</Step>

<Step view="bars">

Si juntamos los partidos de cada fecha, la pregunta es cuánto pesa cada tipo. Cada barra es una fecha y cada color, la cantidad de partidos de ese nivel.

</Step>

<Step view="line">

{#if v.flat}

Promediamos el índice de cada fecha y la línea quedó **perfectamente plana**: {v.average} en las {v.rounds} fechas.

<Note>

No es casualidad: en cada fecha juega cada equipo una vez, y {v.betTeams} de {v.teams} equipos llevan una casa de apuestas en la camiseta.

</Note>

{:else}

Promediamos el índice de cada fecha. La línea se movió poco, entre **{v.min}** y **{v.max}**.

{/if}

</Step>

{#if v.flat}

<Step view="line" height={1.4}>

#### ¿Por qué da siempre lo mismo?

1. Cada equipo juega **un solo partido por fecha**: hay {v.teams} camisetas repartidas en {v.perRound} partidos.
2. El índice de un partido es **(a + b) ÷ 2**, con _a_ y _b_ en 1 si ese equipo tiene casa de apuestas y en 0 si no.
3. Al sumar los {v.perRound} partidos, cada equipo entra una sola vez: la suma es {v.betTeams} ÷ 2, y el promedio, {v.betTeams} ÷ 2 ÷ {v.perRound} = **{v.betTeams} ÷ {v.teams} = {v.ratio}**.

<Note>

El promedio de cada fecha es la proporción de equipos con casa de apuestas. El fixture decide quién enfrenta a quién, pero no puede cambiarlo.

</Note>

</Step>

{/if}

<Step view="clubs" height={1.2}>

Detrás de ese número hay **{v.betTeams} clubes de {v.teams}** con una casa de apuestas en la camiseta: {v.betTeamNames}.

</Step>

<Step view="clubs" height={1.2}>

{#if v.allChest}

Las {v.betBrands} marcas están en el **pecho**. En las camisetas que analizamos, ninguna casa de apuestas aparece en el pecho superior, el cuello, la manga ni la parte baja.

{:else}

{v.chestBrands} de las {v.betBrands} marcas están en el **pecho**. Las otras {v.otherBrands} aparecen en otra zona de la camiseta ({v.otherWhere}).

{/if}

</Step>

<Step view="industries" height={1.4}>

Si miramos solo el sponsor principal de cada club, las casas de apuestas son el **{v.rank} rubro**: {v.betClubs} de {v.teams} clubes ({v.betClubsPct}). {v.overtaken}

<Note>

Como ninguna casa de apuestas aparece fuera del pecho, este gráfico no deja ninguna afuera.

</Note>

</Step>

</Impact>

<TextBlock>

### Cómo llegaron a la camiseta

Lo de {v.historyTo} no apareció de un día para otro. Miramos {v.historyKits} camisetas de la Primera División, de {v.historyFrom} a {v.historyTo}.

Antes de las casas online, algunas ya llevaban **apuestas tradicionales**: bingos, casinos y loterías. Aparecen entre {v.traditionalFirst} y {v.traditionalLast}, nunca en más de {v.maxTraditional} camisetas por año, y después no vimos ninguna.

Las **apuestas online** asomaron entre {v.pioneerFirst} y {v.pioneerLast}, con {v.pioneers}. Volvieron en {v.comeback}, en {v.comebackCount} camisetas, y como ya vimos, en {v.historyTo} llegaron a ser **{v.lastCount} de {v.lastTotal}**.

</TextBlock>

<KitEvolution />

<TextBlock>

Cada camiseta de color es publicidad que se ve en la cancha, en la tele y en la calle, también por chicos. Del otro lado está la ludopatía: qué dicen los números sobre adolescentes y qué hizo el Congreso es lo que viene.

</TextBlock>
