import { MIN_KITS_PER_YEAR } from '$lib/constants/kits';
import type { Bans } from '$lib/types/global';

/** Los numeros que citan los textos: `bet` es el total con apuestas (cuerpo o manga) */
export function banValues(bans: Bans) {
	const at = (country: string, year: number, division = 1) => {
		const found = bans.series
			.find((s) => s.country === country && s.division === division)
			?.years.find((d) => d.year === year);
		const { kits = 0, front = 0, sleeve = 0 } = found ?? {};
		return { year, kits, front, sleeve, bet: front + sleeve };
	};
	return {
		minKits: MIN_KITS_PER_YEAR,
		brazil: at('Brasil', 2026),
		brazil2: at('Brasil', 2026, 2),
		netherlandsBefore: at('Holanda', 2023),
		netherlands: at('Holanda', 2026),
		spainBefore: at('España', 2019),
		spain: at('España', 2026),
		italy: at('Italia', 2026),
		belgium: at('Belgica', 2026),
		belgium2: at('Belgica', 2026, 2),
		englandBefore: at('Inglaterra', 2025),
		england: at('Inglaterra', 2026),
		england2: at('Inglaterra', 2026, 2),
		argentina: at('Argentina', 2026)
	};
}
