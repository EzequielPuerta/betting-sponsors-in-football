<script lang="ts">
	import { t } from '$lib/i18n';

	let { id, n, title, deck }: { id: string; n: number; title: string; deck: string } = $props();
</script>

<!-- Portadilla de seccion: como el hero, pero sobre un color plano -->
<header {id} class="flex min-h-dvh items-center bg-base-300 text-base-content">
	<div class="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-16">
		<span class="font-sans text-8xl leading-none font-extrabold text-primary md:text-9xl">
			<span class="sr-only">{$t('section.label', { n })}</span>
			<span aria-hidden="true">{String(n).padStart(2, '0')}</span>
		</span>
		<h2 class="text-4xl leading-[1.05] md:text-6xl">{title}</h2>
		<p class="prose-story max-w-2xl text-base-content/80 md:text-2xl">{deck}</p>
	</div>
</header>
