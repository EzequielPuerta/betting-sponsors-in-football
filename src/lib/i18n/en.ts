import { IMPACT_COLORS, PICK_COLORS } from '$lib/constants/colors';
import type { es, Message } from './es';
import { hl } from './rich';

const RANKS = ['largest', 'second-largest', 'third-largest', 'fourth-largest', 'fifth-largest'];

export const en = {
	'meta.title': '"La camiseta no se mancha"',
	loading: 'Loading matches',

	'lang.label': 'Language',
	'lang.choose': 'Language / Idioma',
	'lang.close': 'Close',
	'lang.es': 'Spanish',
	'lang.en': 'English',

	'hero.kicker': 'Soccer and online betting',
	'hero.title': '"La camiseta no se mancha"',
	'hero.deck': 'Betting companies in football, and gambling addiction.',
	'hero.byline': 'Football Kit Archive',

	'page.p1':
		"When you watch a Liga Profesional match, how many times do you see a betting company's logo on the shirts?",
	'page.p2':
		"Before you answer, let's try it with real matches: the {total} played in the first stage of the latest tournament.",

	'intro.aria': 'The Maradona ad',
	'intro.t0.kicker': 'BetWarrior ad',
	'intro.t0.text':
		'In the middle of the 2026 World Cup, a betting company launched this ad in Argentina...',
	'intro.t1.text': '...amid the debate over growing gambling addiction.',
	'intro.t2.text': "The voice sounds like Diego Maradona's,",
	'intro.t3.text': 'who died in November 2020.',
	'intro.s0.kicker': 'Hold on a second',
	'intro.s0.text':
		'His image and voice were recreated with artificial intelligence for advertising purposes.',
	'intro.s1.text': 'Amid strong criticism, it emerged that his family had authorized it.',
	'intro.final.kicker': 'How far betting companies reach',
	'intro.final.text': 'What happens in everyday football?',
	'intro.scrollHint': 'Keep scrolling ↓',
	'intro.soundOn': '🔇 Turn sound on',
	'intro.soundOff': '🔊 Mute',
	'intro.youtube': 'Watch the video on YouTube',

	'pick.step1': (p) =>
		`The first stage of the Liga Profesional's Clausura tournament produced <strong>${p.matches} matches</strong> over ${p.rounds} matchdays.`,
	'pick.step2':
		'Each dot is one of those matches. We place it by the <strong>matchday</strong> and the <strong>kickoff time</strong>.',
	'pick.step3':
		'Size shows <strong>goals</strong>: the smaller dots are low-scoring matches, the bigger ones high-scoring.',
	'pick.step4': (p) =>
		`Now it's your turn. Pick <strong>${p.max} matches at random</strong> by clicking on ${hl(PICK_COLORS.rest, 'any dot')}.`,
	'pick.feedback.none': "You haven't picked any yet. Click on any dot.",
	'pick.feedback.partial': (p) =>
		`You picked ${p.home} ${p.homeGoals}–${p.awayGoals} ${p.away}. ${
			p.missing === 1 ? '1 to go.' : `${p.missing} to go.`
		}`,
	'pick.feedback.done': (p) =>
		`Done: ${p.goals} goals across ${p.rounds} ${p.rounds === 1 ? 'matchday' : 'matchdays'}. Keep scrolling.`,
	'pick.hint.picked': 'Picked · tap to remove',
	'pick.hint.max': "You've already picked all you can",
	'pick.hint.pick': 'Tap to pick it',
	'pick.list.remove': 'Remove this match',
	'pick.list.empty': (p) => `${p.n} · not picked`,
	'pick.list.random': 'Pick at random',
	'pick.list.clear': 'Clear',
	'gate.message': (p) =>
		`${p.missing === 1 ? '1 match left' : `${p.missing} matches left`} to continue. Pick them with a click, or use “Pick at random”.`,

	'chart.matchday': 'Matchday',
	'chart.kickoff': 'Kickoff time',
	'chart.goals': 'Goals',
	'chart.matches': 'Matches',
	'chart.legend.impact': 'Betting sponsor impact',
	'chart.round.short': 'MD',
	'chart.round.long': 'Matchday',
	'chart.matchCount': (p) => `${p.n} ${p.n === 1 ? 'match' : 'matches'}`,
	'chart.avgIndex': 'Average index',
	'chart.avgIndexRound': 'Average index of the matchday',
	'chart.seasonAverage': (p) => `Season average: ${p.value}`,
	'impactLabel.none': 'None',
	'impactLabel.one': 'One of the two',
	'impactLabel.both': 'Both',
	'pickLabel.rest': 'Rest',
	'pickLabel.picked': 'Picked',
	'match.tooltipTitle': (p) => `Matchday ${p.round} · ${p.date}, ${p.time}`,

	'results.method': "How each match's index is calculated",
	'results.closing': (p) =>
		`Were you lucky or unlucky? To find out, we have to look at all ${p.total} matches, not just ${p.max}.`,
	'results.kicker': 'Your result',
	'results.average.kicker': 'Average index of your matches',
	'results.incomplete.title': 'You still have matches to pick',
	'results.incomplete.text': (p) =>
		`You picked ${p.picked} of ${p.max}. Go back to the chart or let chance fill in the rest.`,
	'results.incomplete.button': 'Complete at random',
	'results.headline': (p) =>
		`Betting companies appeared on the shirts in <span class="text-primary">${p.withBet} of your ${p.max} matches</span>`,
	'results.sightings': (p) =>
		`Across the two teams in each match, <strong class="font-sans">${p.sightings} ${
			p.sightings === 1 ? 'brand' : 'brands'
		}</strong> appeared in total, from <strong class="font-sans">${p.brands} ${
			p.brands === 1 ? 'distinct company' : 'distinct companies'
		}</strong> (${p.names}).`,
	'results.noBet':
		'None of the shirts worn by the teams in your matches carried a betting company.',
	'results.index.col': 'Index',
	'results.when.col': 'When…',
	'results.index.none': 'Neither team has a betting company on its shirt',
	'results.index.one': 'Only one of the two teams has one',
	'results.index.both': 'Both teams have one',
	'results.index.note':
		'In any area visible on the front of the shirt: chest, upper chest, collar, sleeve or lower part.',
	'match.meta': (p) => `Matchday ${p.round} · ${p.date}`,
	'match.index': (p) => `index ${p.value}`,
	'kit.alt': (p) => `${p.name} shirt`,
	'kit.none': 'No sponsors detected',

	'impact.s1': (p) =>
		`Back to the full chart, with all <strong>${p.total} matches</strong>. Yours are marked in the color of your selection.`,
	'impact.s2': (p) =>
		`Now we color each match by its <strong>online betting sponsor index</strong>: ${hl(IMPACT_COLORS.none, '0')} if neither team has one on its shirt, ${hl(IMPACT_COLORS.one, p.half)} if one does and ${hl(IMPACT_COLORS.both, '1')} if both do.`,
	'impact.s3': (p) =>
		`In ${hl(IMPACT_COLORS.none, `${p.none} matches (${p.nonePct})`)} neither team had a betting company on the chest, the sleeve or any other visible area of the shirt. In ${hl(IMPACT_COLORS.one, `${p.one} (${p.onePct})`)} one team did, and in ${hl(IMPACT_COLORS.both, `${p.both} (${p.bothPct})`)}, both did.`,
	'impact.s4': (p) =>
		`In more than half of the first-stage matches (<strong>${p.pct}</strong>) you would have seen a betting company on at least one shirt.`,
	'impact.stat.total': 'matches in the first stage',
	'impact.stat.atLeastOne': 'with at least one team sponsored by a betting company',
	'impact.stat.both': 'with both teams sponsored by a betting company',
	'impact.stat.average': 'average index over the whole season',
	'impact.s5':
		'If we group the matches of each matchday, the question is how much each type weighs. Each bar is a matchday and each color is the number of matches at that level.',
	'impact.s6.flat': (p) =>
		`We averaged the index of each matchday and the line came out <strong>perfectly flat</strong>: ${p.average} across all ${p.rounds} matchdays.`,
	'impact.s6.flatNote': (p) =>
		`It's no coincidence: every team plays once per matchday, and ${p.bet} of ${p.teams} teams wear a betting company on their shirt.`,
	'impact.s6.varies': (p) =>
		`We averaged the index of each matchday. The line barely moved, between <strong>${p.min}</strong> and <strong>${p.max}</strong>.`,
	'impact.s7.title': 'Why is it always the same?',
	'impact.s7.a': (p) =>
		`Each team plays <strong>just one match per matchday</strong>: ${p.teams} shirts spread across ${p.perRound} matches.`,
	'impact.s7.b':
		"A match's index is <strong>(a + b) ÷ 2</strong>, where <em>a</em> and <em>b</em> are 1 if that team has a betting company and 0 if not.",
	'impact.s7.c': (p) =>
		`Adding up the ${p.perRound} matches, each team counts exactly once: the sum is ${p.bet} ÷ 2, and the average is ${p.bet} ÷ 2 ÷ ${p.perRound} = <strong>${p.bet} ÷ ${p.teams} = ${p.ratio}</strong>.`,
	'impact.s7.note':
		"Each matchday's average is the share of teams with a betting company. The fixture decides who plays whom, but it can't change that.",
	'impact.s8': (p) =>
		`Behind that number are <strong>${p.bet} of ${p.teams} clubs</strong> with a betting company on their shirt: ${p.names}.`,
	'impact.s9.chest': (p) =>
		`All ${p.brands} brands are on the <strong>chest</strong>. In the shirts we analyzed, no betting company appears on the upper chest, the collar, the sleeve or the lower part.`,
	'impact.s9.other': (p) =>
		`${p.chest} of the ${p.brands} brands are on the <strong>chest</strong>. The other ${p.other} appear in another area of the shirt (${p.where}).`,
	'impact.s10': (p) =>
		`If we look only at each club's main sponsor, betting companies are the <strong>${
			RANKS[p.rank - 1] ?? `${p.rank}th-largest`
		} industry</strong>: ${p.bet} of ${p.teams} clubs (${p.pct}).`,
	'impact.s10.top': (p) => `${p.industry} edges them out, with ${p.clubs}.`,
	'impact.s10.note':
		'Since no betting company appears outside the chest, this chart leaves none out.',

	'wheel.aria': "Industry of each club's main sponsor",
	'wheel.center': 'Main sponsor',
	'wheel.clubs': (p) => `${p.n} clubs`,
	'wheel.noSponsor': 'No sponsor',
	'wheel.industry': 'Industry',
	'wheel.bet': 'Betting company',

	'footer.sources.title': 'Sources.',
	'footer.sources.body':
		'Matches, results, schedules and stadiums: AFA Liga Profesional de Fútbol (Opta data), first stage of the 2026 Torneo Clausura Mercado Libre. Shirts: Football Kit Archive, 2026 Liga Profesional season. Sponsors were detected on images of the home shirts using OCR and logo recognition, and were checked by hand.',
	'footer.index.title': 'How the index is calculated.',
	'footer.index.body':
		'For each match: 0 if neither team has an online betting sponsor on its shirt (on the chest, the sleeve or any other area visible from the front), 0.5 if only one does and 1 if both do.',
	'footer.note':
		"Each team's 2026 home shirt was used for both matches of each pairing. This is an approximation: a team may play in a different shirt.",

	'industry.Finanzas': 'Finance',
	'industry.Apuestas': 'Betting',
	'industry.Alimentos y bebidas': 'Food and beverages',
	'industry.Construcción': 'Construction',
	'industry.Gubernamental': 'Government',
	'industry.Organismos y gremios': 'Agencies and unions',
	'industry.Química y plásticos': 'Chemicals and plastics',
	'industry.Retail y e-commerce': 'Retail and e-commerce',
	'industry.Salud': 'Health',
	'industry.Servicios': 'Services',
	'industry.Sin sponsor': 'No sponsor',
	'industry.Otros': 'Others',

	'region.pecho': 'chest',
	'region.pecho_superior': 'upper chest',
	'region.cuello': 'collar',
	'region.manga': 'sleeve',
	'region.parte_baja': 'lower part'
} satisfies Record<keyof typeof es, Message>;
