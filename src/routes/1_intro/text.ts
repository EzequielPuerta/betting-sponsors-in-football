import { getContext, setContext } from 'svelte';
import type { Labels } from '$lib/i18n/types';

/**
 * Los rotulos de los componentes de la introduccion salen del encabezado (frontmatter) de content/*.md,
 * asi cada idioma se edita en un solo archivo.
 */
export type { Labels };
type Params = Record<string, unknown>;

const KEY = Symbol('intro-text');

/** `read` devuelve los rotulos del idioma activo */
export function provideText(read: () => Labels) {
	setContext(KEY, read);
}

/** `text('seccion.clave', { n })`: el rotulo con sus `{param}` reemplazados */
export function useText() {
	const read = getContext<() => Labels>(KEY);
	return (path: string, params: Params = {}) => {
		const [group, key] = path.split('.');
		const label = (read()[group] as Labels | undefined)?.[key] as string | undefined;
		if (label === undefined) return path;
		return label.replace(/\{(\w+)\}/g, (whole, name) =>
			name in params ? String(params[name]) : whole
		);
	};
}

/** `data('country', nombre)`: como se muestra un valor que viene de los datos; sin traduccion, el valor mismo */
export function useData() {
	const read = getContext<() => Labels>(KEY);
	return (group: 'industry' | 'region' | 'country', value: string) => {
		const label = (read()[group] as Labels | undefined)?.[value];
		return typeof label === 'string' ? label : value.replaceAll('_', ' ');
	};
}
