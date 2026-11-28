import type { Message } from '$lib/i18n/types';

/** Textos compartidos (marco de la pagina, componentes de $lib y valores que vienen de los datos). Es el idioma de origen: `en.ts` tiene que tener las mismas claves. */
export const es = {
	'section.intro.title': 'Un fenómeno global',
	'section.intro.deck': 'De una final continental a 26 años de camisetas en 20 países.',
	'section.argentina.title': '¿Y por casa cómo andamos?',
	'section.argentina.deck': 'Argentina y la Liga Profesional.',
	'section.law.title': 'La ley contra la ludopatía',
	'section.law.deck': 'Dos años de espera y una sanción sobre el límite.',
	'section.bans.title': 'La experiencia de otros países',
	'section.bans.deck': 'Qué pasó con las camisetas donde se prohibió.',
	'section.label': (p) => `Sección ${p.n}`,
	'progress.label': 'Avance de la lectura',
	'meta.title': 'La camiseta no se mancha',
	loading: 'Revisando el VAR',
	'error.notFound.title': 'Pelota afuera',
	'error.notFound.body': 'La página que buscás no existe o cambió de dirección.',
	'error.generic.title': 'Partido suspendido',
	'error.generic.body': 'Algo salió mal de nuestro lado.',
	'error.data.title': 'No pudimos cargar los datos',
	'error.data.body': 'Revisá tu conexión y volvé a intentar.',
	'error.retry': 'Reintentar',
	'error.home': 'Volver a la nota',
	'lang.label': 'Idioma',
	'lang.choose': 'Idioma / Language',
	'lang.close': 'Cerrar',
	'lang.es': 'Español',
	'lang.en': 'Inglés',
	'hero.kicker': 'El fútbol y las apuestas online',
	'hero.title': 'La camiseta no se mancha',
	'hero.deck':
		'Mientras un tercio de los clubes de Primera lleva alguna casa de apuestas como sponsor en sus camisetas, uno de cada cuatro adolescentes ya apostó en dichas plataformas. Cuándo llegaron a las camisetas, qué daño están haciendo y cuál fue el recorrido de la ley que intentará solucionarlo.',
	'hero.byline': (p) => {
		const thousands = Math.round(p.kits / 1000);
		const about = p.kits < thousands * 1000 ? 'casi' : 'más de';
		return `Un análisis de ${about} ${thousands} mil camisetas de ${p.countries} países, desde ${p.from} hasta ${p.to}. Imágenes de Football Kit Archive.`;
	},
	'kit.link': 'Ver en Football Kit Archive',
	'kit.plainLink': 'Ver en origen',
	'kit.alt': (p) => `Camiseta de ${p.name}`,
	'footer.intro':
		'Panorama internacional: camisetas de Football Kit Archive de las dos primeras divisiones de 20 países, 2000-2026; sponsors detectados con OCR y reconocimiento de logos.',
	'footer.sources.title': 'Fuentes.',
	'footer.sources.body':
		'Partidos, resultados, horarios y estadios: Liga Profesional de Fútbol de AFA (datos de Opta), primera fase del Torneo Clausura Mercado Libre 2026. Camisetas: Football Kit Archive, temporada 2026 de la Liga Profesional. Los sponsors se detectaron sobre las imágenes de las camisetas locales con OCR y reconocimiento de logos, y se revisaron a mano.',
	'footer.index.title': 'Cómo se calcula el índice.',
	'footer.index.body':
		'Para cada partido: 0 si ninguno de los dos equipos tiene un sponsor de casa de apuestas online en su camiseta (en el pecho, la manga o cualquier otra zona visible de frente), 0,5 si solo uno lo tiene y 1 si los dos lo tienen.',
	'footer.note':
		'Se usó la camiseta local de la temporada 2026 de cada equipo para los dos partidos de cada cruce. Es una aproximación: un equipo puede jugar con otra camiseta.'
} satisfies Record<string, Message>;
