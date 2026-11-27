import type { Match } from '$lib/types/match';

export const meanImpact = (matches: Match[]) =>
	matches.length === 0 ? 0 : matches.reduce((sum, m) => sum + m.betImpact, 0) / matches.length;

export const countWithImpact = (matches: Match[], atLeast: number) =>
	matches.filter((m) => m.betImpact >= atLeast).length;
