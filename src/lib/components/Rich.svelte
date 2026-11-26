<script lang="ts">
	let { html }: { html: string } = $props();
</script>

<!-- Los textos con formato salen de nuestros diccionarios (src/lib/i18n), no de entrada del lector. -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
{@html html}
