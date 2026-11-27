<script lang="ts">
	import { base } from '$app/paths';
	import { t } from '$lib/i18n';

	let { id, n, title, deck }: { id: string; n: number; title: string; deck: string } = $props();
</script>

<!-- Portadilla de seccion: como el hero, pero con una foto tenue que se funde con el color del fondo -->
<header {id} class="relative isolate flex min-h-dvh items-center bg-base-100 text-base-content">
	<!-- Foto: Pexels (pexels.com/photo/47354) -->
	<img
		src="{base}/divider-pitch.webp"
		alt=""
		loading="lazy"
		class="absolute inset-0 -z-10 size-full object-cover opacity-10"
	/>
	<div class="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-16">
		<span class="font-sans text-8xl leading-none font-extrabold text-primary md:text-9xl">
			<span class="sr-only">{$t('section.label', { n })}</span>
			<span aria-hidden="true">{String(n).padStart(2, '0')}</span>
		</span>
		<h2 class="text-4xl leading-[1.05] md:text-6xl">{title}</h2>
		<p class="prose-story max-w-2xl text-base-content/80 md:text-2xl">{deck}</p>
	</div>
</header>
