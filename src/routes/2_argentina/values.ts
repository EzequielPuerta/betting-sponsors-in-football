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

	// la historia de las camisetas de Primera, año por año
	const history = data.argentinaKits?.kits ?? [];
	const kindsOf = (kit: (typeof history)[number]) => new Set(kit.brands.map((b) => b.bet));
	const years = [...new Set(history.map((k) => k.year))].sort((a, z) => a - z);
	const countOf = (year: number, kind: 'online' | 'traditional') =>
		history.filter((k) => k.year === year && kindsOf(k).has(kind)).length;
	const traditionalYears = years.filter((y) => countOf(y, 'traditional'));
	const onlineYears = years.filter((y) => countOf(y, 'online'));
	// desde cuando las casas online volvieron para quedarse, y quienes las habian llevado antes
	const comeback = onlineYears.find((y, i) => onlineYears.slice(i).every((x, j) => x === y + j));
	const early = onlineYears.filter((y) => y < (comeback ?? 0));
	const pioneers = new Map<string, Set<string>>();
	for (const kit of history.filter((k) => early.includes(k.year))) {
		for (const brand of kit.brands.filter((b) => b.bet === 'online')) {
			pioneers.set(kit.team, (pioneers.get(kit.team) ?? new Set()).add(brand.name));
		}
	}
	const lastYear = years.at(-1) ?? 0;

	return {
		historyFrom: years[0],
		historyTo: lastYear,
		historyKits: history.length,
		maxTraditional: Math.max(0, ...years.map((y) => countOf(y, 'traditional'))),
		traditionalFirst: traditionalYears[0],
		traditionalLast: traditionalYears.at(-1),
		pioneerFirst: early[0],
		pioneerLast: early.at(-1),
		pioneers: format.list(
			[...pioneers].map(([team, brands]) => `${team} (${format.list([...brands])})`)
		),
		comeback,
		comebackCount: countOf(comeback ?? 0, 'online'),
		lastCount: countOf(lastYear, 'online'),
		lastTotal: history.filter((k) => k.year === lastYear).length,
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
