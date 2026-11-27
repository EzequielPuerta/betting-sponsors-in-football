<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let { href, children, ...rest }: HTMLAnchorAttributes = $props();

	const external = $derived(/^https?:/.test(href ?? ''));
</script>

<!-- Links escritos en markdown: los externos se abren en otra pestaña. Son URLs o anclas, no rutas de la app. -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
<a {href} {...rest} target={external ? '_blank' : undefined} rel="noopener noreferrer"
	>{@render children?.()}</a
>
