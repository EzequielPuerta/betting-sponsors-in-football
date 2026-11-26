import type { BetImpact, ImpactId } from '$lib/types/match';

export const IMPACT_LEVELS: BetImpact[] = [0, 0.5, 1];

export const IMPACT_IDS: Record<BetImpact, ImpactId> = {
	0: 'none',
	0.5: 'one',
	1: 'both'
};

/** Orden en que se apilan las barras y se listan las leyendas */
export const IMPACT_ORDER: ImpactId[] = ['none', 'one', 'both'];

export const IMPACT_VALUES: Record<ImpactId, BetImpact> = {
	none: 0,
	one: 0.5,
	both: 1
};
