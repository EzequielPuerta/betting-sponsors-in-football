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
	'meta.description':
		'Un tercio de los clubes de Primera lleva una casa de apuestas en la camiseta y uno de cada cuatro adolescentes ya apostó.',
	'meta.imageAlt': 'Camisetas de clubes argentinos con casas de apuestas',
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
	'footer.shirts': 'Camisetas:',
	'footer.participants': 'Equipos participantes de cada temporada:',
	'cookies.label': 'Cookies',
	'cookies.text':
		'Si aceptás, usamos cookies de Google Analytics para contar las visitas. La nota se lee igual si no.',
	'cookies.reject': 'Rechazar',
	'cookies.accept': 'Aceptar',
	'footer.analytics':
		'Este sitio usa Google Analytics para contar las visitas, solo si lo aceptás.',
	'footer.cookies': 'Cambiar mi elección',
	'footer.license': 'Copyleft: textos y gráficos propios bajo licencia',
	'footer.licenseUrl': 'https://creativecommons.org/licenses/by-sa/4.0/deed.es',
	'footer.thirdParty': 'Las fotos, videos y marcas de terceros pertenecen a sus titulares.',
	'footer.matches':
		'Datos de los partidos: Liga Profesional de Fútbol de AFA (Opta). En cada partido, los equipos se muestran con su camiseta local.'
} satisfies Record<string, Message>;
