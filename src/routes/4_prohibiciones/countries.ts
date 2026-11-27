/**
 * Los paises que se comparan, de la regla mas amplia a la mas flexible. `at`: donde se marca la medida en el eje
 * de años (entre dos temporadas: la primera alcanzada es la siguiente). Argentina va al final: recien empieza.
 */
export const COUNTRIES = [
	{ id: 'Brasil', rule: 'ban', at: 2026.5 },
	{ id: 'Holanda', rule: 'ban', at: 2024.5 },
	{ id: 'España', rule: 'ban', at: 2020.5 },
	{ id: 'Italia', rule: 'ban', at: 2018.5 },
	{ id: 'Belgica', rule: 'limit', at: 2024.5 },
	{ id: 'Inglaterra', rule: 'deal', at: 2025.5 },
	{ id: 'Argentina', rule: 'law', at: 2026.5 }
] as const;

export type CountryId = (typeof COUNTRIES)[number]['id'];

/** Que muestra el grafico en cada paso del relato */
export type BanView = {
	country: CountryId;
	/** Reemplaza el grafico por la foto de Flamengo */
	photo?: boolean;
};

export const VIEWS: Record<string, BanView> = {
	brasil: { country: 'Brasil' },
	flamengo: { country: 'Brasil', photo: true },
	holanda: { country: 'Holanda' },
	espana: { country: 'España' },
	italia: { country: 'Italia' },
	belgica: { country: 'Belgica' },
	inglaterra: { country: 'Inglaterra' },
	argentina: { country: 'Argentina' }
};
