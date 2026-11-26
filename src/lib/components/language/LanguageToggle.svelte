<script lang="ts">
	import { locale, t } from '$lib/i18n';
	import LanguageModal from './LanguageModal.svelte';

	const english = $derived($locale === 'en');
	let open = $state(false);
</script>

<!-- Siempre visible, arriba a la derecha. Banderas dibujadas en SVG porque en Windows los emojis de banderas se ven como letras. -->
<div
	class="fixed top-4 right-4 z-[60] flex items-center gap-2 text-white drop-shadow-[0_1px_3px_rgb(0_0_0/0.8)]"
>
	<svg
		viewBox="0 0 24 16"
		class="h-4 w-6 shrink-0 transition-opacity {english ? 'opacity-40' : ''}"
		role="img"
		aria-label={$t('lang.es')}
	>
		<rect width="24" height="16" fill="#74acdf" />
		<rect y="5.33" width="24" height="5.34" fill="#fff" />
		<circle cx="12" cy="8" r="1.7" fill="#f6b40e" />
	</svg>

	<input
		type="checkbox"
		class="toggle border-white/60 text-white [--radius-selector:9999px] toggle-sm"
		checked={english}
		aria-label={$t('lang.label')}
		onclick={(event) => {
			// no cambia solo: el idioma se elige en la modal (preventDefault deja el toggle como estaba)
			event.preventDefault();
			open = true;
		}}
	/>

	<svg
		viewBox="0 0 60 30"
		class="h-4 w-8 shrink-0 transition-opacity {english ? '' : 'opacity-40'}"
		role="img"
		aria-label={$t('lang.en')}
	>
		<clipPath id="uk-flag"><path d="M0 0v30h60V0z" /></clipPath>
		<clipPath id="uk-flag-cross"><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
		<g clip-path="url(#uk-flag)">
			<path d="M0 0v30h60V0z" fill="#012169" />
			<path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6" />
			<path
				d="M0 0l60 30m0-30L0 30"
				clip-path="url(#uk-flag-cross)"
				stroke="#C8102E"
				stroke-width="4"
			/>
			<path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10" />
			<path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6" />
		</g>
	</svg>
</div>

<LanguageModal bind:open />
