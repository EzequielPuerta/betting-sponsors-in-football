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
	'meta.description':
		'A third of Argentina’s top-flight clubs wear a betting company on their shirt, and one in four teenagers has already placed a bet.',
	'meta.imageAlt': 'Shirts of Argentine clubs sponsored by betting companies',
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
	'footer.shirts': 'Shirts:',
	'footer.participants': 'Participating teams in each season:',
	'cookies.label': 'Cookies',
	'cookies.text':
		'If you accept, we use Google Analytics cookies to count visits. The story reads the same if you don’t.',
	'cookies.reject': 'Reject',
	'cookies.accept': 'Accept',
	'footer.analytics': 'This site uses Google Analytics to count visits, only if you accept.',
	'footer.cookies': 'Change my choice',
	'footer.license': 'Copyleft: original texts and charts licensed under',
	'footer.licenseUrl': 'https://creativecommons.org/licenses/by-sa/4.0/deed.en',
	'footer.thirdParty': 'Third-party photos, videos and trademarks belong to their owners.',
	'footer.matches':
		'Match data: AFA’s Liga Profesional de Fútbol (Opta). In every match, teams are shown with their home shirt.'
} satisfies Record<keyof typeof es, Message>;
