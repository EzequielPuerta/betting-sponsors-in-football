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
	/** Una temporada de ejemplo para explicar como se cruzan las camisetas con Transfermarkt */
	seasonCheck: SeasonCheck;
	/** Una camiseta con cada logo que encontro el programa y lo que decidio con cada uno */
	anatomy: KitAnatomy;
};

/**
 * Tamaño (ancho y alto en pixeles de la foto) de cada caja donde la primera pasada encontro un logo, segun lo que se
 * identifico en ella, y de las que sumo la segunda. Listas planas: [ancho, alto, ancho, alto, ...]
 */
export type BoxSizes = Record<'unmatched' | 'club' | 'maker' | 'sponsor' | 'second', number[]>;

export type KitAnatomy = {
	team: string;
	season: string;
	/** Foto de la camiseta (relativa a static/) */
	image: string;
	/** Pagina de la camiseta en Football Kit Archive */
	url: string | null;
	archive: boolean;
	boxes: {
		n: number;
		/** Recorte del logo (relativo a static/) */
		crop: string;
		/** [x0, y0, x1, y1] como fraccion de la foto */
		box: [number, number, number, number];
		/** Lo que leyo el OCR, si leyo algo */
		text: string | null;
		/** auto: se le asigno una marca; ignored: descartada a mano; none: sin identificar */
		status: 'auto' | 'ignored' | 'none';
		match: string | null;
		type: 'sponsor' | 'fabricante' | 'club' | null;
		/** Como se la asigno: por el texto leido o por su posicion en la camiseta */
		how: 'texto' | 'posicion' | null;
		/** Que tanto se parece lo leido a la marca asignada (0 a 1) */
		score: number | null;
		region: string;
		/** Fracciones de la camiseta (0 a 1), sin dato si no aplica */
		area: number | null;
		relevance: number | null;
		ocr: number | null;
		logo: number | null;
	}[];
};

/** Resultado del cruce de una temporada: camisetas descargadas (validadas o de equipos que no jugaron) y las que faltan */
export type SeasonCheck = {
	country: string;
	league: string;
	division: number;
	/** Temporada como figura en las camisetas ("2018-19") */
	season: string;
	/** Camisetas descargadas (validadas o de equipos que no jugaron esa temporada), con el icono recortado (relativo a static/) */
	downloaded: { team: string; image: string; status: 'ok' | 'no_participa' }[];
	/** Equipos que jugaron esa temporada y de los que no hay camiseta */
	missing: { team: string; status: 'sin_camiseta' }[];
};
