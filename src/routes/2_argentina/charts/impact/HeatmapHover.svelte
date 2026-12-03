<script lang="ts" module>
	/** Donde queda el area de las celdas dentro del grafico, ya descontados los ejes */
	export type PlotArea = { left: number; top: number; width: number; height: number };
</script>

<script lang="ts">
	import { usePlot } from '@fundar/data-chart-telling';

	let {
		onindustry,
		ongeometry
	}: {
		onindustry: (industry: string | null) => void;
		ongeometry: (area: PlotArea) => void;
	} = $props();

	// marcador sin dibujo: le cuenta a quien lo monto que rubro tiene debajo el mouse y donde queda el area de las celdas
	// dentro del grafico, para dibujar el resaltado aparte (cambiar los marcadores del grafico en cada movimiento lo
	// vuelve a dibujar entero y se traba). No hay vuelta de la señal al grafico.
	const plot = usePlot();
	const industry = $derived(
		(plot.hover.activePoint?.row as { industry?: string } | undefined)?.industry ?? null
	);
	$effect(() => {
		onindustry(industry);
	});
	$effect(() => {
		const { options, plotWidth, plotHeight } = plot.svelteplot;
		ongeometry({
			left: Number(options.marginLeft ?? 0),
			top: Number(options.marginTop ?? 0),
			width: plotWidth,
			height: plotHeight
		});
	});
</script>
