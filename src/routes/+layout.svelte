<script lang="ts">
	import '../app.css';
	import { onMount, untrack } from 'svelte';
	import { page } from '$app/state';
	import { setConfiguration } from '@fundar/data-chart-telling';
	import { isMobile } from '$lib/stores/device';
	import { chartConfiguration } from '$lib/utils/chartTheme';
	import { keepTouchTooltips } from '$lib/utils/touchTooltips';
	import favicon from '$lib/assets/favicon.svg';
	import CookieBanner from '$lib/components/CookieBanner.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { OG_IMAGE, SITE_URL, X_HANDLE } from '$lib/constants/site';
	import LanguageToggle from '$lib/components/language/LanguageToggle.svelte';
	import { initLocale, locale, t } from '$lib/i18n';

	// Una sola configuracion para todos los graficos. Depende del viewport, asi que se aplica
	// reactivamente; `$effect.pre` la fija antes de que se dibuje el primero.
	$effect.pre(() => {
		const mobile = $isMobile;
		untrack(() => setConfiguration(chartConfiguration(mobile)));
	});

	// El idioma se decide ya hidratada la pagina (en el servidor no hay navegador del que leerlo)
	onMount(initLocale);

	// en el celular los tooltips de los graficos no se cierran al levantar el dedo
	onMount(keepTouchTooltips);

	$effect(() => {
		document.documentElement.lang = $locale;
	});

	let { children } = $props();
</script>

<svelte:head>
	<title>{$t('meta.title')}</title>
	<link rel="icon" href={favicon} />
	<!-- la tarjeta que se ve al compartir el link: quedan escritas en el HTML al compilar, en castellano -->
	{#if !page.error}
		<meta name="description" content={$t('meta.description')} />
		<link rel="canonical" href="{SITE_URL}/" />
		<meta property="og:type" content="article" />
		<meta property="og:site_name" content={$t('meta.title')} />
		<meta property="og:title" content={$t('meta.title')} />
		<meta property="og:description" content={$t('meta.description')} />
		<meta property="og:url" content="{SITE_URL}/" />
		<meta property="og:locale" content="es_AR" />
		<meta property="og:image" content="{SITE_URL}/{OG_IMAGE.path}" />
		<meta property="og:image:width" content={String(OG_IMAGE.width)} />
		<meta property="og:image:height" content={String(OG_IMAGE.height)} />
		<meta property="og:image:alt" content={$t('meta.imageAlt')} />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:creator" content={X_HANDLE} />
	{/if}
</svelte:head>

<LanguageToggle />
<CookieBanner />

<div class="bg-base-100">
	{@render children()}
	<!-- las fuentes no van en las paginas de error -->
	{#if !page.error}
		<Footer />
	{/if}
</div>
