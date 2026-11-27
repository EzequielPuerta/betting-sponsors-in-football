/** Archivos de texto en markdown (mdsvex), usados como componentes */
declare module '*.md' {
	import type { Component } from 'svelte';
	/** El frontmatter del archivo */
	export const metadata: import('$lib/i18n/types').Labels;
	// cada seccion pasa sus propios numeros en `v`
	const component: Component<{ v: object }>;
	export default component;
}
