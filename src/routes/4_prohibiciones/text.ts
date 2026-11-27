import { derived, writable } from 'svelte/store';
import type { Labels } from '$lib/i18n/types';

/** Rotulos de los componentes de la seccion: salen del encabezado (frontmatter) de content/*.md */
const labels = writable<Labels>({});

export const setLabels = (value: Labels) => labels.set(value);

/** `$t('grupo.clave', { n })`: el rotulo con sus `{param}` reemplazados */
export const t = derived(labels, (all) => (path: string, params: Record<string, unknown> = {}) => {
	const found = path
		.split('.')
		.reduce<unknown>((at, key) => (at as Labels | undefined)?.[key], all);
	if (typeof found !== 'string') return path;
	return found.replace(/\{(\w+)\}/g, (whole, name) =>
		name in params ? String(params[name]) : whole
	);
});
