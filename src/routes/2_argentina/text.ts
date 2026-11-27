import { derived, writable } from 'svelte/store';
import { t as shared } from '$lib/i18n';
import type { Labels } from '$lib/i18n/types';

/**
 * Los rotulos de los componentes de esta seccion salen del encabezado (frontmatter) de content/*.md.
 * Se guardan en un store, y no en el contexto, porque los tooltips de los graficos se montan aparte.
 */
const _labels = writable<Labels>({});

export const setLabels = (labels: Labels) => _labels.set(labels);

/** `$t('a.b', { n })`: el rotulo con sus `{param}` reemplazados; si no es de esta seccion, el compartido */
export const t = derived(
	[_labels, shared],
	([$labels, $shared]) =>
		(path: string, params: Record<string, unknown> = {}): string => {
			let node: Labels | string | undefined = $labels;
			for (const part of path.split('.')) node = typeof node === 'object' ? node[part] : undefined;
			if (typeof node !== 'string') return $shared(path as Parameters<typeof $shared>[0], params);
			return node.replace(/\{(\w+)\}/g, (whole, name) =>
				name in params ? String(params[name]) : whole
			);
		}
);

/** `$td('region', valor)`: como se muestra un valor que viene de los datos; sin traduccion, el valor mismo */
export const td = derived(_labels, ($labels) => (group: 'industry' | 'region', value: string) => {
	const label = ($labels[group] as Labels | undefined)?.[value];
	return typeof label === 'string' ? label : value.replaceAll('_', ' ');
});
