/** static/data/{bet_logos,world}.json (los genera outputs/brand_explorer.py del proyecto football-kits) */

export type BetLogos = {
	columns: string[];
	/** Una fila por camiseta y marca; el recorte del logo de la fila i es logos/i.webp */
	rows: [
		country: string,
		division: number,
		year: number,
		season: string,
		team: string,
		brand: string,
		region: string
	][];
	/** [longitud, latitud] a donde mirar cada pais */
	centers: Record<string, [number, number]>;
};

/** Mapa muy simplificado (GeoJSON): los continentes ("land") y los paises del analisis */
export type World = {
	type: 'FeatureCollection';
	features: {
		type: 'Feature';
		properties: { name: string };
		geometry: { type: 'MultiPolygon'; coordinates: number[][][][] };
	}[];
};
