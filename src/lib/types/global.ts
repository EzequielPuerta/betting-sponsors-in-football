/** static/data/global.json (lo genera notebooks/outputs.ipynb del proyecto football-kits) */

export type ScenarioCount = {
	country: string;
	division: number;
	/** Etiqueta original: "2024" o "2026-27" */
	season: string;
	/** Camisetas con al menos una casa de apuestas online */
	bet: number;
	kits: number;
};

export type TopBrand = {
	name: string;
	kits: number;
	teams: number;
	countries: string[];
};

export type KitExample = {
	team: string;
	season: string;
	/** Ruta relativa a la carpeta estatica */
	image: string;
	url: string | null;
	archive: boolean;
	brands: {
		name: string;
		type: 'sponsor' | 'fabricante';
		region: string;
		isBet: boolean;
		/** [x0, y0, x1, y1] como fraccion de la imagen */
		box: [number, number, number, number];
	}[];
};

export type BanYear = {
	year: number;
	kits: number;
	/** Camisetas con una casa de apuestas online en el cuerpo (cualquier zona que no sea la manga) */
	front: number;
	/** Las que la llevan solo en la manga */
	sleeve: number;
};

export type Bans = {
	/** Casas de apuestas en las camisetas del ultimo año */
	survivors: {
		country: string;
		division: number;
		team: string;
		brand: string;
		/** Va solo en la manga */
		sleeve: boolean;
	}[];
	series: { country: string; division: number; years: BanYear[] }[];
	/** Logos recortados de las camisetas donde la casa de apuestas sigue */
	crops: {
		country: string;
		team: string;
		season: string;
		brand: string;
		/** Ruta relativa a la carpeta estatica */
		image: string;
		url: string | null;
		archive: boolean;
	}[];
};

export type GlobalStats = {
	bans: Bans;
	totals: {
		kits: number;
		teams: number;
		/** Marcas sponsor distintas, de cualquier rubro (sin fabricantes) */
		brands: number;
		countries: number;
		leagues: number;
		from: string;
		to: string;
		homeShare: number;
	};
	betting: {
		brands: number;
		kits: number;
		teams: number;
		countries: number;
		/** Ligas con al menos una camiseta con apuestas en el primer y el ultimo año */
		leaguesFirst: number;
		leaguesLast: number;
	};
	topBrands: TopBrand[];
	industries: {
		years: string[];
		/** Proporcion (0 a 1) de camisetas de cada año con al menos un sponsor del rubro */
		series: { name: string; values: number[] }[];
	};
	/** El ranking usa solo torneos con todas sus camisetas: `total` de `allTotal` con `minKits` o mas */
	scenarios: { total: number; allTotal: number; minKits: number; top: ScenarioCount[] };
	argentina: ScenarioCount & {
		/** Puesto entre los torneos completos; null si le faltan camisetas */
		rank: number | null;
		/** Es el mayor porcentaje de su historia */
		isRecord: boolean;
	};
	regulations: {
		id: 'brazil' | 'spain' | 'netherlands' | 'england';
		country: string;
		before: ScenarioCount;
		/** null si todavia no hay camisetas posteriores a la medida */
		after: (ScenarioCount & { sleeveOnly: number }) | null;
	}[];
	/** Paises donde no se detecto ninguna casa de apuestas online */
	countriesWithout: { country: string; kits: number; teams: number; from: string; to: string }[];
	/** Camisetas de muestra de la Premier que todavia llevan apuestas */
	examples: KitExample[];
};
