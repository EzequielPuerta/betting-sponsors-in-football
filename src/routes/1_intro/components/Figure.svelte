<script lang="ts">
	import { base } from '$app/paths';

	let { src, alt, caption }: { src: string; alt: string; caption: string } = $props();
</script>

<figure>
	<img src="{base}/{src}" {alt} class="w-full" loading="lazy" />
	<figcaption class="mt-2 font-sans text-sm text-base-content/60">{caption}</figcaption>
</figure>
