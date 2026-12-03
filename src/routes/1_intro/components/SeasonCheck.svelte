<script lang="ts">
	import { base } from '$app/paths';
	import { dataStore } from '$lib/stores/dataStore';
	import { PICK_COLORS } from '$lib/constants/colors';
	import { useData, useText } from '../text';
	import Shirt from './regulations/Shirt.svelte';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const check = $derived($dataStore.global!.seasonCheck);

	const valid = $derived(check.downloaded.filter((k) => k.status === 'ok').length);
	const discarded = $derived(check.downloaded.filter((k) => k.status === 'no_participa').length);

	type Kind = 'ok' | 'no' | 'missing';
	const GRAY = PICK_COLORS.rest;
	// tilde verde, cruz roja y signo de exclamacion amarillo anaranjado
	const BADGE = {
		ok: 'var(--color-success)',
		no: 'var(--color-error)',
		missing: 'var(--color-warning)'
	} as const;
	const MARK = { ok: '✓', no: '✕', missing: '!' } as const;
</script>

<!--
	El cuadrito de cada resultado: naranja con tilde, grisado y con borde cortado con cruz, o de puntos con signo de
	pregunta. Con foto es la camiseta de ese equipo; sin foto (los que faltan y las referencias) es el icono de camiseta.
-->
{#snippet tile(kind: Kind, label: string, image?: string, small = false)}
	<span
		class="relative flex shrink-0 items-center justify-center rounded-sm p-1 {small
			? 'size-10'
			: 'size-14'} {kind === 'ok'
			? 'border-2 border-success bg-success/25'
			: kind === 'no'
				? 'border-2 border-dashed bg-white/15'
				: 'border-2 border-dotted bg-base-100/40'}"
		style:border-color={kind === 'ok' ? undefined : kind === 'no' ? BADGE.no : BADGE.missing}
		title={label}
	>
		{#if image}
			<img
				src="{base}/{image}"
				alt={label}
				loading="lazy"
				class="max-h-full max-w-full object-contain {kind === 'no' ? 'opacity-70 grayscale' : ''}"
			/>
		{:else}
			<span class="w-3/4" class:opacity-60={kind === 'missing'}>
				<Shirt body={true} sleeve={true} color={kind === 'ok' ? 'white' : GRAY} />
			</span>
		{/if}
		<span
			class="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full text-xs leading-none font-bold text-white"
			style:background-color={BADGE[kind]}
			aria-hidden="true"
		>
			{MARK[kind]}
		</span>
	</span>
{/snippet}

{#snippet arrow()}
	<svg
		viewBox="0 0 24 24"
		class="size-8 shrink-0 rotate-90 text-base-content/50 md:rotate-0"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		aria-hidden="true"
	>
		<path d="M4 12h15m-5-6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
{/snippet}

<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">
			{text('check.title', {
				division: text(`check.division${check.division}`),
				country: dataName('country', check.country),
				season: check.season
			})}
		</h4>
		<p class="text-sm text-base-content/60">{text('check.unit')}</p>
	</figcaption>

	<div class="flex flex-col items-center gap-3 md:flex-row md:items-stretch">
		<div class="flex w-full flex-1 flex-col gap-3 border-t-4 border-primary bg-base-200 p-4">
			<p class="font-semibold">{text('check.source')}</p>
			<p class="text-sm text-base-content/70">
				{text('check.downloaded', { n: check.downloaded.length })}
			</p>
			<div class="flex flex-wrap justify-center gap-3 pt-1">
				{#each check.downloaded as kit (kit.image)}
					<span class="flex size-14 items-center justify-center p-1" title={kit.team}>
						<img
							src="{base}/{kit.image}"
							alt={kit.team}
							loading="lazy"
							class="max-h-full max-w-full object-contain"
						/>
					</span>
				{/each}
			</div>
		</div>

		<div class="flex items-center">{@render arrow()}</div>

		<div class="flex w-full flex-1 flex-col gap-3 border-t-4 border-primary bg-base-200 p-4">
			<p class="font-semibold">{text('check.compared')}</p>
			<p class="text-sm text-base-content/70">{text('check.comparedText')}</p>
			<div class="flex flex-wrap justify-center gap-3 pt-1">
				{#each check.downloaded as kit (kit.image)}
					{@render tile(kit.status === 'ok' ? 'ok' : 'no', kit.team, kit.image)}
				{/each}
				{#each check.missing as team (team.team)}
					{@render tile('missing', team.team)}
				{/each}
			</div>
		</div>
	</div>

	<ul class="mt-4 grid gap-2 text-sm">
		<li class="flex items-center gap-3">
			{@render tile('ok', '', undefined, true)}
			<span>{text('check.ok', { n: valid })}</span>
		</li>
		<li class="flex items-center gap-3">
			{@render tile('no', '', undefined, true)}
			<span>{text('check.no', { n: discarded })}</span>
		</li>
		<li class="flex items-center gap-3">
			{@render tile('missing', '', undefined, true)}
			<span>{text('check.missing', { n: check.missing.length })}</span>
		</li>
	</ul>
</figure>
