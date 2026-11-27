import { BET_INDUSTRY } from '$lib/constants/industry';
import { MAX_PICKS } from '$lib/constants/picks';
import type { DataKey, DataResult } from '$lib/registry';
import type { fmt } from '$lib/utils/format';
import { averageByRound, countWithImpact, meanImpact } from '$lib/utils/impact';
import { rounds } from '$lib/utils/matches';

type Data = Partial<{ [K in DataKey]: DataResult<K> }>;
type Formatters = Parameters<Parameters<typeof fmt.subscribe>[0]>[0];
type Translate = (path: string, params?: Record<string, unknown>) => string;

/** Numeros que el texto en markdown intercala con `{v.nombre}`, ya formateados en el idioma activo */
export function argentinaValues(
	data: Data,
	format: Formatters,
	t: Translate,
	td: (group: 'industry' | 'region', value: string) => string
) {
	const matches = data.matches ?? [];
	const total = matches.length;
	const none = matches.filter((m) => m.betImpact === 0).length;
	const one = matches.filter((m) => m.betImpact === 0.5).length;
	const both = countWithImpact(matches, 1);

	const teams = data.teams ?? [];
	const betTeams = teams.filter((team) => team.betBrands.length > 0);

	const byRound = averageByRound(matches).map((r) => r.average);
	// la linea es plana si todas las fechas dan el mismo promedio
	const flat = byRound.length > 0 && Math.max(...byRound) - Math.min(...byRound) < 1e-9;

	// zona de la camiseta de las casas de apuestas: ¿alguna aparece fuera del pecho?
	const betRows = (data.sponsors ?? []).filter((s) => s.isBet);
	const outside = betRows.filter((s) => s.region !== 'pecho');

	// industria del sponsor principal de cada club
	const counts = data.industries?.counts ?? [];
	const betClubs = counts.find((c) => c.industry === BET_INDUSTRY)?.clubs ?? 0;
	const rank = counts.findIndex((c) => c.industry === BET_INDUSTRY) + 1;
	const top = counts[0];

	return {
		total,
		rounds: rounds(matches).length,
		maxPicks: MAX_PICKS,
		half: format.number(0.5),
		none,
		one,
		both,
		nonePct: format.percent(none / total),
		onePct: format.percent(one / total),
		bothPct: format.percent(both / total),
		atLeastOnePct: format.percent(countWithImpact(matches, 0.5) / total),
		flat,
		average: format.number(meanImpact(matches)),
		min: format.number(Math.min(...byRound)),
		max: format.number(Math.max(...byRound)),
		teams: teams.length,
		betTeams: betTeams.length,
		perRound: teams.length / 2,
		ratio: format.number(betTeams.length / teams.length),
		betTeamNames: format.list(betTeams.map((team) => team.name)),
		betBrands: betRows.length,
		allChest: outside.length === 0,
		chestBrands: betRows.length - outside.length,
		otherBrands: outside.length,
		otherWhere: format.list([
			...new Set(outside.map((s) => `${s.sponsor} (${td('region', s.region)})`))
		]),
		rank:
			rank >= 1 && rank <= 5 ? t(`impact.ranks.r${rank}`) : t('impact.ranks.other', { n: rank }),
		betClubs,
		betClubsPct: format.percent(betClubs / teams.length),
		/** Frase sobre el rubro que esta primero ('' si es el de apuestas) */
		overtaken:
			rank > 1 && top
				? t('impact.overtaken', { industry: td('industry', top.industry), clubs: top.clubs })
				: ''
	};
}

export type ArgentinaValues = ReturnType<typeof argentinaValues>;
