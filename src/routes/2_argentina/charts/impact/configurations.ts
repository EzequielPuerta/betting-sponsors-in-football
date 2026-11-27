import type { ImpactView } from './ImpactViews.svelte';

export type ImpactState = 'all' | 'impact' | 'clubs' | 'industries';

export type ImpactConfig = {
	view: ImpactView;
};

export const configurations: Record<ImpactState, ImpactConfig> = {
	all: { view: 'scatter-plain' },
	impact: { view: 'scatter-impact' },
	clubs: { view: 'clubs' },
	industries: { view: 'industries' }
};
