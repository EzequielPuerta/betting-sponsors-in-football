<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { t } from '$lib/i18n';
	import { askingConsent, chooseConsent, consent, initConsent } from '$lib/stores/consent';
	import { GA_ID, startAnalytics, stopAnalytics } from '$lib/utils/analytics';

	/** Pide permiso antes de medir las visitas. Sin analitica configurada no aparece */
	onMount(() => {
		if (GA_ID) initConsent();
	});

	$effect(() => {
		if ($consent === 'granted') startAnalytics();
		else if ($consent === 'denied') stopAnalytics();
	});
</script>

{#if GA_ID && $askingConsent}
	<!-- no bloquea la lectura: queda abajo, por encima de la barra de avance -->
	<aside
		class="fixed inset-x-3 bottom-8 z-[65] mx-auto flex max-w-2xl flex-col gap-3 border border-primary bg-base-100 p-4 font-sans shadow-2xl sm:flex-row sm:items-center"
		aria-label={$t('cookies.label')}
		transition:fly={{ y: 24, duration: 200 }}
	>
		<p class="flex-1 text-sm">{$t('cookies.text')}</p>
		<!-- rechazar cuesta lo mismo que aceptar: dos botones iguales -->
		<div class="grid shrink-0 grid-cols-2 gap-2">
			<button type="button" class="btn btn-outline btn-sm" onclick={() => chooseConsent('denied')}>
				{$t('cookies.reject')}
			</button>
			<button type="button" class="btn btn-outline btn-sm" onclick={() => chooseConsent('granted')}>
				{$t('cookies.accept')}
			</button>
		</div>
	</aside>
{/if}
