import { IMPACT_COLORS, PICK_COLORS } from '$lib/constants/colors';
import { hl } from './rich';

/** Un mensaje es un texto con `{param}` o una funcion (para plurales y frases armadas). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Message = string | ((p: any) => string);

const RANKS = ['primer', 'segundo', 'tercer', 'cuarto', 'quinto'];

/** Textos en español: es el idioma de origen, y `en.ts` tiene que tener las mismas claves. */
export const es = {
	'meta.title': 'La camiseta no se mancha',
	loading: 'Cargando partidos',

	// Selector de idioma
	'lang.label': 'Idioma',
	'lang.choose': 'Idioma / Language',
	'lang.close': 'Cerrar',
	'lang.es': 'Español',
	'lang.en': 'Inglés',

	// Portada
	'hero.kicker': 'El fútbol y apuestas online',
	'hero.title': 'La camiseta no se mancha',
	'hero.deck': 'Casas de apuestas en el fútbol y ludopatía.',
	'hero.byline': 'Football Kit Archive',

	'page.p1':
		'Cuando mirás un partido de la Liga Profesional, ¿cuántas veces ves el logo de una casa de apuestas en las camisetas?',
	'page.p2':
		'Antes de contestar, probemos con partidos de verdad: los {total} que se jugaron en la primera fase del último torneo.',

	// Intro con el video de Maradona
	'intro.aria': 'La publicidad con Maradona',
	'intro.t0.kicker': 'Publicidad de BetWarrior',
	'intro.t0.text':
		'En pleno Mundial 2026, una casa de apuestas lanzó esta publicidad en Argentina...',
	'intro.t1.text': '...en medio del debate por la creciente ludopatía.',
	'intro.t2.text': 'La voz suena como la de Diego Maradona',
	'intro.t3.text': 'quien murió en noviembre de 2020.',
	'intro.s0.kicker': 'Paremos la pelota',
	'intro.s0.text':
		'Su imagen y su voz fueron recreadas con inteligencia artificial con fines publicitarios.',
	'intro.s1.text': 'En medio de fuertes críticas, se reveló que la familia lo había autorizado.',
	'intro.final.kicker': 'Hasta dónde llegan las casas de apuestas',
	'intro.final.text': '¿Qué ocurre en el fútbol de todos los días?',
	'intro.scrollHint': 'Seguí bajando ↓',
	'intro.soundOn': '🔇 Activar sonido',
	'intro.soundOff': '🔊 Silenciar',
	'intro.youtube': 'Ver el video en YouTube',

	// Elegir partidos
	'pick.step1': (p) =>
		`La primera fase del Torneo Clausura de la Liga Profesional dejó <strong>${p.matches} partidos</strong> en ${p.rounds} fechas.`,
	'pick.step2':
		'Cada punto es uno de esos partidos. Lo ubicamos según la <strong>fecha del torneo</strong> y el <strong>horario</strong> en que arrancó.',
	'pick.step3':
		'El tamaño marca los <strong>goles</strong>: los partidos más chicos terminaron con pocos, los más grandes con muchos.',
	'pick.step4': (p) =>
		`Ahora te toca a vos. Elegí <strong>${p.max} partidos al azar</strong>, con un clic sobre ${hl(PICK_COLORS.rest, 'cualquier punto')}.`,
	'pick.feedback.none': 'Todavía no elegiste ninguno. Hacé clic en cualquier punto.',
	'pick.feedback.partial': (p) =>
		`Elegiste ${p.home} ${p.homeGoals}–${p.awayGoals} ${p.away}. ${
			p.missing === 1 ? 'Falta uno.' : `Faltan ${p.missing}.`
		}`,
	'pick.feedback.done': (p) =>
		`Listo: ${p.goals} goles repartidos en ${p.rounds} ${p.rounds === 1 ? 'fecha' : 'fechas'}. Seguí bajando.`,
	'pick.hint.picked': 'Elegido · tocá para sacarlo',
	'pick.hint.max': 'Ya elegiste todos los que podías',
	'pick.hint.pick': 'Tocá para elegirlo',
	'pick.list.remove': 'Sacar este partido',
	'pick.list.empty': (p) => `${p.n} · sin elegir`,
	'pick.list.random': 'Elegir al azar',
	'pick.list.clear': 'Borrar',
	'gate.message': (p) =>
		`${p.missing === 1 ? 'Falta 1 partido' : `Faltan ${p.missing} partidos`} para seguir. Elegilos con un clic, o usá «Elegir al azar».`,

	// Graficos
	'chart.matchday': 'Fecha del torneo',
	'chart.kickoff': 'Horario de inicio',
	'chart.goals': 'Goles',
	'chart.matches': 'Partidos',
	'chart.legend.impact': 'Impacto de sponsors de apuestas',
	'chart.round.short': 'F',
	'chart.round.long': 'Fecha',
	'chart.matchCount': (p) => `${p.n} ${p.n === 1 ? 'partido' : 'partidos'}`,
	'chart.avgIndex': 'Índice promedio',
	'chart.avgIndexRound': 'Índice promedio de la fecha',
	'chart.seasonAverage': (p) => `Promedio de la temporada: ${p.value}`,
	'impactLabel.none': 'Ninguno',
	'impactLabel.one': 'Uno de los dos',
	'impactLabel.both': 'Los dos',
	'pickLabel.rest': 'Resto',
	'pickLabel.picked': 'Elegido',
	'match.tooltipTitle': (p) => `Fecha ${p.round} · ${p.date}, ${p.time}`,

	// Resultado
	'results.method': 'Cómo se calcula el índice de cada partido',
	'results.closing': (p) =>
		`¿Tuviste suerte o mala suerte? Para saberlo hay que mirar los ${p.total} partidos, no solo ${p.max}.`,
	'results.kicker': 'Tu resultado',
	'results.average.kicker': 'Índice promedio de tus partidos',
	'results.incomplete.title': 'Todavía te faltan partidos',
	'results.incomplete.text': (p) =>
		`Elegiste ${p.picked} de ${p.max}. Volvé al gráfico o dejá que el azar complete el resto.`,
	'results.incomplete.button': 'Completar al azar',
	'results.headline': (p) =>
		`En <span class="text-primary">${p.withBet} de tus ${p.max} partidos</span> hubo casas de apuestas en las camisetas`,
	'results.sightings': (p) =>
		`Entre los dos equipos de cada partido se vieron <strong class="font-sans">${p.sightings} ${
			p.sightings === 1 ? 'marca' : 'marcas'
		}</strong> en total, de <strong class="font-sans">${p.brands} ${
			p.brands === 1 ? 'casa distinta' : 'casas distintas'
		}</strong> (${p.names}).`,
	'results.noBet': 'Ninguna camiseta de los equipos de tus partidos llevaba una casa de apuestas.',
	'results.index.col': 'Índice',
	'results.when.col': 'Cuando…',
	'results.index.none': 'Ninguno de los dos equipos tiene una casa de apuestas en la camiseta',
	'results.index.one': 'Solo uno de los dos equipos la tiene',
	'results.index.both': 'Los dos equipos la tienen',
	'results.index.note':
		'En cualquier zona visible de la camiseta de frente: pecho, pecho superior, cuello, manga o parte baja.',
	'match.meta': (p) => `Fecha ${p.round} · ${p.date}`,
	'match.index': (p) => `índice ${p.value}`,
	'kit.alt': (p) => `Camiseta de ${p.name}`,
	'kit.none': 'Sin sponsors detectados',

	// Impacto
	'impact.s1': (p) =>
		`Volvamos al gráfico completo, con los <strong>${p.total} partidos</strong>. Los tuyos están marcados en el color de tu selección.`,
	'impact.s2': (p) =>
		`Ahora pintamos cada partido según el <strong>índice de sponsors de casas de apuestas online</strong>: ${hl(IMPACT_COLORS.none, '0')} si ninguno de los dos equipos tiene una en la camiseta, ${hl(IMPACT_COLORS.one, p.half)} si la tiene uno y ${hl(IMPACT_COLORS.both, '1')} si la tienen los dos.`,
	'impact.s3': (p) =>
		`En ${hl(IMPACT_COLORS.none, `${p.none} partidos (${p.nonePct})`)} ninguno de los dos equipos tenía una casa de apuestas en el pecho, la manga o cualquier otra zona visible de la camiseta. En ${hl(IMPACT_COLORS.one, `${p.one} (${p.onePct})`)} la tenía uno, y en ${hl(IMPACT_COLORS.both, `${p.both} (${p.bothPct})`)}, los dos.`,
	'impact.s4': (p) =>
		`En más de la mitad de los partidos de la primera fase (<strong>${p.pct}</strong>) hubieras visto una casa de apuestas en alguna camiseta.`,
	'impact.stat.total': 'partidos en la primera fase',
	'impact.stat.atLeastOne': 'con al menos un equipo con casa de apuestas',
	'impact.stat.both': 'con los dos equipos con casa de apuestas',
	'impact.stat.average': 'índice promedio de toda la temporada',
	'impact.s5':
		'Si juntamos los partidos de cada fecha, la pregunta es cuánto pesa cada tipo. Cada barra es una fecha y cada color, la cantidad de partidos de ese nivel.',
	'impact.s6.flat': (p) =>
		`Promediamos el índice de cada fecha y la línea quedó <strong>perfectamente plana</strong>: ${p.average} en las ${p.rounds} fechas.`,
	'impact.s6.flatNote': (p) =>
		`No es casualidad: en cada fecha juega cada equipo una vez, y ${p.bet} de ${p.teams} equipos llevan una casa de apuestas en la camiseta.`,
	'impact.s6.varies': (p) =>
		`Promediamos el índice de cada fecha. La línea se movió poco, entre <strong>${p.min}</strong> y <strong>${p.max}</strong>.`,
	'impact.s7.title': '¿Por qué da siempre lo mismo?',
	'impact.s7.a': (p) =>
		`Cada equipo juega <strong>un solo partido por fecha</strong>: hay ${p.teams} camisetas repartidas en ${p.perRound} partidos.`,
	'impact.s7.b':
		'El índice de un partido es <strong>(a + b) ÷ 2</strong>, con <em>a</em> y <em>b</em> en 1 si ese equipo tiene casa de apuestas y en 0 si no.',
	'impact.s7.c': (p) =>
		`Al sumar los ${p.perRound} partidos, cada equipo entra una sola vez: la suma es ${p.bet} ÷ 2, y el promedio, ${p.bet} ÷ 2 ÷ ${p.perRound} = <strong>${p.bet} ÷ ${p.teams} = ${p.ratio}</strong>.`,
	'impact.s7.note':
		'El promedio de cada fecha es la proporción de equipos con casa de apuestas. El fixture decide quién enfrenta a quién, pero no puede cambiarlo.',
	'impact.s8': (p) =>
		`Detrás de ese número hay <strong>${p.bet} clubes de ${p.teams}</strong> con una casa de apuestas en la camiseta: ${p.names}.`,
	'impact.s9.chest': (p) =>
		`Las ${p.brands} marcas están en el <strong>pecho</strong>. En las camisetas que analizamos, ninguna casa de apuestas aparece en el pecho superior, el cuello, la manga ni la parte baja.`,
	'impact.s9.other': (p) =>
		`${p.chest} de las ${p.brands} marcas están en el <strong>pecho</strong>. Las otras ${p.other} aparecen en otra zona de la camiseta (${p.where}).`,
	'impact.s10': (p) =>
		`Si miramos solo el sponsor principal de cada club, las casas de apuestas son el <strong>${
			RANKS[p.rank - 1] ?? `${p.rank}.º`
		} rubro</strong>: ${p.bet} de ${p.teams} clubes (${p.pct}).`,
	'impact.s10.top': (p) => `${p.industry} las supera por poco, con ${p.clubs}.`,
	'impact.s10.note':
		'Como ninguna casa de apuestas aparece fuera del pecho, este gráfico no deja ninguna afuera.',

	// Rueda de industrias
	'wheel.aria': 'Rubro del sponsor principal de cada club',
	'wheel.center': 'Sponsor principal',
	'wheel.clubs': (p) => `${p.n} clubes`,
	'wheel.noSponsor': 'Sin sponsor',
	'wheel.industry': 'Rubro',
	'wheel.bet': 'Casa de apuestas',

	// Pie
	'footer.sources.title': 'Fuentes.',
	'footer.sources.body':
		'Partidos, resultados, horarios y estadios: Liga Profesional de Fútbol de AFA (datos de Opta), primera fase del Torneo Clausura Mercado Libre 2026. Camisetas: Football Kit Archive, temporada 2026 de la Liga Profesional. Los sponsors se detectaron sobre las imágenes de las camisetas locales con OCR y reconocimiento de logos, y se revisaron a mano.',
	'footer.index.title': 'Cómo se calcula el índice.',
	'footer.index.body':
		'Para cada partido: 0 si ninguno de los dos equipos tiene un sponsor de casa de apuestas online en su camiseta (en el pecho, la manga o cualquier otra zona visible de frente), 0,5 si solo uno lo tiene y 1 si los dos lo tienen.',
	'footer.note':
		'Se usó la camiseta local de la temporada 2026 de cada equipo para los dos partidos de cada cruce. Es una aproximación: un equipo puede jugar con otra camiseta.',

	// Rubros de los sponsors (vienen de los datos)
	'industry.Finanzas': 'Finanzas',
	'industry.Apuestas': 'Apuestas',
	'industry.Alimentos y bebidas': 'Alimentos y bebidas',
	'industry.Construcción': 'Construcción',
	'industry.Gubernamental': 'Gubernamental',
	'industry.Organismos y gremios': 'Organismos y gremios',
	'industry.Química y plásticos': 'Química y plásticos',
	'industry.Retail y e-commerce': 'Retail y e-commerce',
	'industry.Salud': 'Salud',
	'industry.Servicios': 'Servicios',
	'industry.Sin sponsor': 'Sin sponsor',
	'industry.Otros': 'Otros',

	// Zonas de la camiseta (vienen de los datos)
	'region.pecho': 'pecho',
	'region.pecho_superior': 'pecho superior',
	'region.cuello': 'cuello',
	'region.manga': 'manga',
	'region.parte_baja': 'parte baja'
} satisfies Record<string, Message>;
