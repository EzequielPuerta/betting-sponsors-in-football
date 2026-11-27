import type { BetKind, SeasonKit } from '$lib/types/kits';

export const KIND_COLORS: Record<BetKind, string> = {
	online: 'var(--color-primary)',
	traditional: 'var(--match-plain)'
};

/** De que tipo es la camiseta: si tiene de las dos, manda la online */
export function kitKind(kit: SeasonKit): BetKind | null {
	if (kit.brands.some((b) => b.bet === 'online')) return 'online';
	return kit.brands.some((b) => b.bet === 'traditional') ? 'traditional' : null;
}

/** Color de lo que se elige en el desplegable (las casas de apuestas conservan el suyo) */
const SELECTED_COLOR = '#d9c25a';

/** Marcas de la camiseta que coinciden con el filtro ("r:<rubro>" o "b:<marca>") */
export function matching(kit: SeasonKit, filter: string) {
	const value = filter.slice(2);
	return kit.brands.filter((b) => (filter.startsWith('r:') ? b.category : b.name) === value);
}

/** Color con que se destaca lo elegido */
export function filterColor(kits: SeasonKit[], filter: string): string {
	const found = kits.flatMap((kit) => matching(kit, filter));
	const kind = found[0]?.bet;
	return kind && found.every((b) => b.bet === kind) ? KIND_COLORS[kind] : SELECTED_COLOR;
}
