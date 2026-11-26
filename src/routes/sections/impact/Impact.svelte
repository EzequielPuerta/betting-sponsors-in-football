<script lang="ts">
	import Rich from '$lib/components/Rich.svelte';
	import { onMount } from 'svelte';
	import { t, td } from '$lib/i18n';
	import ScrollyStep from '$lib/components/scrolly/ScrollyStep.svelte';
	import AdaptiveScrolly from '$lib/components/scrolly/AdaptiveScrolly.svelte';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import { IMPACT_COLORS } from '$lib/constants/colors';
	import { BET_INDUSTRY } from '$lib/constants/industry';
	import { averageByRound, countWithImpact, meanImpact } from '$lib/utils/impact';
	import { configurations, type ImpactState } from './chartConfigurations';
	import Main from './components/Main.svelte';

	let chartState = $state<ImpactState>('all');
	const sectionProps = $derived(configurations[chartState]);

	const show = (state: ImpactState) => () => {
		chartState = state;
	};

	const matches = $derived($dataStore.matches ?? []);
	const total = $derived(matches.length);
	const none = $derived(matches.filter((m) => m.betImpact === 0).length);
	const one = $derived(matches.filter((m) => m.betImpact === 0.5).length);
	const both = $derived(countWithImpact(matches, 1));
	const atLeastOne = $derived(countWithImpact(matches, 0.5));
	const seasonAverage = $derived(meanImpact(matches));

	const teams = $derived($dataStore.teams ?? []);
	const sponsors = $derived($dataStore.sponsors ?? []);
	const teamCount = $derived(teams.length);
	const betTeams = $derived(teams.filter((t) => t.betBrands.length > 0));
	const matchesPerRound = $derived(teamCount / 2);

	const byRound = $derived(averageByRound(matches));
	const flat = $derived(
		byRound.length > 0 &&
			Math.max(...byRound.map((r) => r.average)) - Math.min(...byRound.map((r) => r.average)) < 1e-9
	);

	// Zona de la camiseta de las casas de apuestas: ¿alguna aparece fuera del pecho?
	const betRows = $derived(sponsors.filter((s) => s.isBet));
	const betOutsideChest = $derived(betRows.filter((s) => s.region !== 'pecho'));

	// Industria del sponsor principal de cada club
	const counts = $derived($dataStore.industries?.counts ?? []);
	const betCount = $derived(counts.find((c) => c.industry === BET_INDUSTRY)?.clubs ?? 0);
	const betRank = $derived(counts.findIndex((c) => c.industry === BET_INDUSTRY) + 1);
	const topIndustry = $derived(counts[0] ?? { industry: '', clubs: 0 });

	// El gráfico "engancha" al llegar: al pasar cerca del comienzo de esta sección, la pantalla se acomoda sola.
	onMount(() => {
		document.documentElement.classList.add('snap-proximity');
		return () => document.documentElement.classList.remove('snap-proximity');
	});
</script>

<div id="impacto" class="snap-start">
	{#snippet telling()}
		<ScrollyStep showData="force-refresh" symmetric="onEnter" onEnter={show('all')}>
			<p><Rich html={$t('impact.s1', { total })} /></p>
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('impact')}>
			<p><Rich html={$t('impact.s2', { half: $fmt.number(0.5) })} /></p>
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('impact')}>
			<p>
				<Rich
					html={$t('impact.s3', {
						none,
						nonePct: $fmt.percent(none / total),
						one,
						onePct: $fmt.percent(one / total),
						both,
						bothPct: $fmt.percent(both / total)
					})}
				/>
			</p>
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('impact')} dvhHeightFactor={1.5}>
			<p class="mb-4"><Rich html={$t('impact.s4', { pct: $fmt.percent(atLeastOne / total) })} /></p>
			<ul class="flex flex-col gap-3 font-sans">
				<li class="border-t border-base-300 pt-2">
					<span class="block text-4xl font-extrabold tabular-nums">{total}</span>
					<span class="text-base">{$t('impact.stat.total')}</span>
				</li>
				<li class="border-t border-base-300 pt-2">
					<span class="block text-4xl font-extrabold tabular-nums" style:color={IMPACT_COLORS.one}
						>{atLeastOne}</span
					>
					<span class="text-base">{$t('impact.stat.atLeastOne')}</span>
				</li>
				<li class="border-t border-base-300 pt-2">
					<span class="block text-4xl font-extrabold tabular-nums" style:color={IMPACT_COLORS.both}
						>{both}</span
					>
					<span class="text-base">{$t('impact.stat.both')}</span>
				</li>
				<li class="border-t border-base-300 pt-2">
					<span class="block text-4xl font-extrabold tabular-nums"
						>{$fmt.number(seasonAverage)}</span
					>
					<span class="text-base">{$t('impact.stat.average')}</span>
				</li>
			</ul>
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('bars')}>
			<p>{$t('impact.s5')}</p>
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('line')}>
			{#if flat}
				<p>
					<Rich
						html={$t('impact.s6.flat', {
							average: $fmt.number(seasonAverage),
							rounds: byRound.length
						})}
					/>
				</p>
				<p class="mt-3 font-sans text-base text-base-content/70">
					{$t('impact.s6.flatNote', { bet: betTeams.length, teams: teamCount })}
				</p>
			{:else}
				<p>
					<Rich
						html={$t('impact.s6.varies', {
							min: $fmt.number(Math.min(...byRound.map((r) => r.average))),
							max: $fmt.number(Math.max(...byRound.map((r) => r.average)))
						})}
					/>
				</p>
			{/if}
		</ScrollyStep>

		{#if flat}
			<ScrollyStep showData symmetric="onEnter" onEnter={show('line')} dvhHeightFactor={1.4}>
				<p class="font-sans text-xl font-bold">{$t('impact.s7.title')}</p>
				<ol class="mt-2 flex list-decimal flex-col gap-2 pl-5 font-sans text-base">
					<li>
						<Rich html={$t('impact.s7.a', { teams: teamCount, perRound: matchesPerRound })} />
					</li>
					<li><Rich html={$t('impact.s7.b')} /></li>
					<li>
						<Rich
							html={$t('impact.s7.c', {
								perRound: matchesPerRound,
								bet: betTeams.length,
								teams: teamCount,
								ratio: $fmt.number(betTeams.length / teamCount)
							})}
						/>
					</li>
				</ol>
				<p class="mt-2 font-sans text-sm text-base-content/70">{$t('impact.s7.note')}</p>
			</ScrollyStep>
		{/if}

		<ScrollyStep showData symmetric="onEnter" onEnter={show('clubs')} dvhHeightFactor={1.2}>
			<p>
				<Rich
					html={$t('impact.s8', {
						bet: betTeams.length,
						teams: teamCount,
						names: $fmt.list(betTeams.map((team) => team.name))
					})}
				/>
			</p>
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('clubs')} dvhHeightFactor={1.2}>
			{#if betOutsideChest.length === 0}
				<p><Rich html={$t('impact.s9.chest', { brands: betRows.length })} /></p>
			{:else}
				<p>
					<Rich
						html={$t('impact.s9.other', {
							chest: betRows.length - betOutsideChest.length,
							brands: betRows.length,
							other: betOutsideChest.length,
							where: $fmt.list([
								...new Set(betOutsideChest.map((s) => `${s.sponsor} (${$td('region', s.region)})`))
							])
						})}
					/>
				</p>
			{/if}
		</ScrollyStep>

		<ScrollyStep showData symmetric="onEnter" onEnter={show('industries')} dvhHeightFactor={1.4}>
			<p>
				<Rich
					html={$t('impact.s10', {
						rank: betRank,
						bet: betCount,
						teams: teamCount,
						pct: $fmt.percent(betCount / teamCount)
					})}
				/>
				{#if betRank > 1}
					{$t('impact.s10.top', {
						industry: $td('industry', topIndustry.industry),
						clubs: topIndustry.clubs
					})}
				{/if}
			</p>
			<p class="mt-3 font-sans text-sm text-base-content/70">{$t('impact.s10.note')}</p>
		</ScrollyStep>
	{/snippet}

	<AdaptiveScrolly {telling} content={Main} props={sectionProps} />
</div>
