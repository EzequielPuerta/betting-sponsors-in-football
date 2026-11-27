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
