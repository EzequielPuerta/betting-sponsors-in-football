import type { Message } from '$lib/i18n/types';
import type { es } from './es';

export const en = {
	'section.intro.title': 'A global phenomenon',
	'section.intro.deck': 'From a continental final to 26 years of shirts in 20 countries.',
	'section.argentina.title': 'And how are things at home?',
	'section.argentina.deck': 'Argentina and the Liga Profesional.',
	'section.law.title': 'The law against gambling addiction',
	'section.law.deck': 'Two years of waiting and a vote at the wire.',
	'section.bans.title': 'What other countries did',
	'section.bans.deck': 'What happened to shirts where betting was banned.',
	'section.label': (p) => `Section ${p.n}`,
	'progress.label': 'Reading progress',
	'meta.title': '"La camiseta no se mancha"',
	loading: 'Checking VAR',
	'error.notFound.title': 'Out of play',
	'error.notFound.body': 'The page you are looking for does not exist or has moved.',
	'error.generic.title': 'Match abandoned',
	'error.generic.body': 'Something went wrong on our side.',
	'error.data.title': 'We could not load the data',
	'error.data.body': 'Check your connection and try again.',
	'error.retry': 'Try again',
	'error.home': 'Back to the story',
	'lang.label': 'Language',
	'lang.choose': 'Language / Idioma',
	'lang.close': 'Close',
	'lang.es': 'Spanish',
	'lang.en': 'English',
	'hero.kicker': 'Football and online betting',
	'hero.title': '"La camiseta no se mancha"',
	'hero.deck':
		'While a third of Argentina’s top-flight clubs carry a betting company as a shirt sponsor, one in four teenagers has already placed a bet on such platforms. When those companies got onto the shirts, the harm they are doing, and the path of the law that will try to fix it.',
	'hero.byline': (p) => {
		const thousands = Math.round(p.kits / 1000);
		const about = p.kits < thousands * 1000 ? 'almost' : 'more than';
		return `An analysis of ${about} ${thousands},000 shirts from ${p.countries} countries, from ${p.from} to ${p.to}. Images from Football Kit Archive.`;
	},
	'kit.link': 'View on Football Kit Archive',
	'kit.plainLink': 'View source',
	'kit.alt': (p) => `${p.name} shirt`,
	'footer.intro':
		'International overview: Football Kit Archive shirts from the top two divisions of 20 countries, 2000-2026; sponsors detected with OCR and logo recognition.',
	'footer.sources.title': 'Sources.',
	'footer.sources.body':
		'Matches, results, schedules and stadiums: AFA Liga Profesional de Fútbol (Opta data), first stage of the 2026 Torneo Clausura Mercado Libre. Shirts: Football Kit Archive, 2026 Liga Profesional season. Sponsors were detected on images of the home shirts using OCR and logo recognition, and were checked by hand.',
	'footer.index.title': 'How the index is calculated.',
	'footer.index.body':
		'For each match: 0 if neither team has an online betting sponsor on its shirt (on the chest, the sleeve or any other area visible from the front), 0.5 if only one does and 1 if both do.',
	'footer.note':
		"Each team's 2026 home shirt was used for both matches of each pairing. This is an approximation: a team may play in a different shirt."
} satisfies Record<keyof typeof es, Message>;
