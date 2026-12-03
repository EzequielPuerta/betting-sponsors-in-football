import type { ImpactId, PickId } from '$lib/types/match';

export const IMPACT_COLORS: Record<ImpactId, string> = {
	none: 'var(--impact-0)',
	one: 'var(--impact-05)',
	both: 'var(--impact-1)'
};

export const PICK_COLORS: Record<PickId, string> = {
	rest: 'var(--match-plain)',
	picked: 'var(--match-picked)'
};

/** Rubros de la comparacion internacional: apuestas en el color de acento, el resto en tonos frios */
export const INDUSTRY_COLORS: Record<string, string> = {
	'Apuestas Online': 'var(--color-primary)',
	Finanzas: '#5aa0d8',
	'Alimentos y bebidas': '#3fb27f',
	'Retail y e-commerce': '#b58ad6',
	Construcción: '#9aa8b6',
	Telecomunicaciones: '#d9c25a'
};

export const ACCENT_COLOR = 'var(--color-primary)';
export const INK_COLOR = 'var(--color-base-content)';

/** Aclara un color mezclandolo con blanco (el brillo de la barra sobre la que esta el mouse). */
export const brighten = (color: string, amount = 0.1) =>
	`color-mix(in srgb, ${color} ${Math.round((1 - amount) * 100)}%, white)`;

/** Celdas del heatmap de rubros (y sus referencias en el texto) */
export const HEATMAP_COLORS = {
	bet: 'var(--color-primary)',
	finance: INDUSTRY_COLORS.Finanzas,
	other: 'color-mix(in srgb, var(--color-base-content) 35%, transparent)',
	empty: 'var(--color-base-200)'
} as const;
