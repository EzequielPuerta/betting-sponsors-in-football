<script lang="ts">
	import LinkPreview from '$lib/components/LinkPreview.svelte';
	import { locale } from '$lib/i18n';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import En, { metadata as en } from './content/en.md';
	import Es, { metadata as es } from './content/es.md';
	import type { IntroValues } from './content/values';
	import { PREVIEWS } from './previews';
	import { provideText, type Labels } from './text';

	// Todo el texto de esta seccion se escribe en content/es.md y content/en.md
	const Content = $derived($locale === 'en' ? En : Es);
	provideText(() => ($locale === 'en' ? en : es));

	// los rotulos del markdown no tienen tipos: en desarrollo se avisa si un idioma quedo incompleto
	if (import.meta.env.DEV) {
		const keys = (labels: Labels) =>
			Object.entries(labels).flatMap(([group, items]) =>
				Object.keys(items as Labels).map((key) => `${group}.${key}`)
			);
		const [inEs, inEn] = [keys(es), keys(en)];
		const missing = [
			...inEs.filter((k) => !inEn.includes(k)).map((k) => `en.md: ${k}`),
			...inEn.filter((k) => !inEs.includes(k)).map((k) => `es.md: ${k}`)
		];
		if (missing.length) console.warn('Faltan rotulos en la introduccion:', missing);
	}

	const stats = $derived($dataStore.global);
	const brazil = $derived(stats?.regulations.find((r) => r.id === 'brazil')?.before);
	/** El año de Brasil con mas camisetas con apuestas en una division */
	const peakIn = (division: number) =>
		stats?.bans.series
			.find((s) => s.country === 'Brasil' && s.division === division)
			?.years.map(({ year, front, sleeve }) => ({ year, bet: front + sleeve }))
			.reduce((top, item) => (item.bet >= top.bet ? item : top));
	const brazilPeak = $derived(peakIn(1));
	const brazilSecondPeak = $derived(peakIn(2));
	const betSeries = $derived(stats?.industries.series.find((s) => s.name === 'Apuestas Online'));

	const values = $derived<IntroValues | undefined>(
		stats && betSeries && brazil && brazilPeak && brazilSecondPeak
			? {
					kits: $fmt.number(stats.totals.kits),
					countries: stats.totals.countries,
					betCountries: stats.betting.countries,
					from: stats.totals.from,
					to: stats.totals.to,
					home: $fmt.percent(stats.totals.homeShare),
					// con un decimal: redondeado a entero el primer año daria 0 %
					start: $fmt.percent(betSeries.values[0], 1),
					end: $fmt.percent(betSeries.values.at(-1)!),
					leaguesFirst: stats.betting.leaguesFirst,
					leaguesLast: stats.betting.leaguesLast,
					brazilBet: brazil.bet,
					brazilKits: brazil.kits,
					brazilSeason: brazil.season,
					brazilPeak: brazilPeak.bet,
					brazilPeakYear: brazilPeak.year,
					brazilSecondPeak: brazilSecondPeak.bet,
					brazilSecondPeakYear: brazilSecondPeak.year
				}
			: undefined
	);
</script>

<LinkPreview previews={PREVIEWS} />

{#if values}
	<div class="story column flex flex-col gap-5 py-20">
		<Content v={values} />
	</div>
{/if}
