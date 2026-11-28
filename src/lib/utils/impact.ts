import { IMPACT_IDS, IMPACT_ORDER } from '$lib/constants/impact';
import { rounds } from '$lib/utils/matches';
import type { Match, RoundImpactRow } from '$lib/types/match';

export const countWithImpact = (matches: Match[], atLeast: number) =>
	matches.filter((m) => m.betImpact >= atLeast).length;

/** Cantidad de partidos con ninguno, uno o los dos equipos con apuestas en cada fecha (las barras apiladas). */
export function impactByRound(matches: Match[]): RoundImpactRow[] {
	return rounds(matches).flatMap((round) =>
		IMPACT_ORDER.map((impact) => ({
			round,
			impact,
			matches: matches.filter((m) => m.round === round && IMPACT_IDS[m.betImpact] === impact).length
		}))
	);
}
