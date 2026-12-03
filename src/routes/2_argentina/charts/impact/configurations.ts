import type { ImpactView } from './ImpactViews.svelte';

export type ImpactState =
	| 'all'
	| 'impact'
	| 'bars'
	| 'clubs'
	| 'clubsOther'
	| 'industries'
	| 'heatmap'
	| 'heatmapBet'
	| 'heatmapFinance';

export type ImpactConfig = {
	view: ImpactView;
	/** Rubro del heatmap que se resalta solo, como si el mouse estuviera sobre su fila */
	highlight?: string | null;
	/** El heatmap responde al mouse; en los pasos con resaltado propio no, para que lo maneje solo la nota */
	interactive?: boolean;
};

export const configurations: Record<ImpactState, ImpactConfig> = {
	all: { view: 'scatter-plain' },
	impact: { view: 'scatter-impact' },
	bars: { view: 'bars' },
	clubs: { view: 'clubs' },
	clubsOther: { view: 'clubs-other' },
	industries: { view: 'industries' },
	heatmap: { view: 'heatmap', highlight: null, interactive: true },
	heatmapBet: { view: 'heatmap', highlight: 'Apuestas', interactive: false },
	heatmapFinance: { view: 'heatmap', highlight: 'Finanzas', interactive: false }
};
