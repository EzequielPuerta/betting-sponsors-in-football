/** static/data/argentina_kits.json (lo genera notebooks/outputs.ipynb del proyecto football-kits) */

export type BetKind = 'online' | 'traditional';

export type SeasonKit = {
	/** Año de inicio de la temporada */
	year: number;
	season: string;
	team: string;
	/** Foto, relativa a la carpeta estatica */
	image: string;
	/** Pagina de donde sale (null si no hay) */
	url: string | null;
	/** La foto salio de Football Kit Archive */
	archive: boolean;
	brands: {
		name: string;
		type: 'sponsor' | 'fabricante';
		region: string;
		/** Rubro (null si la marca no tiene uno asignado) */
		category: string | null;
		/** null si no es una casa de apuestas */
		bet: BetKind | null;
		box: [number, number, number, number];
	}[];
};

export type KitHistory = {
	/** Una sola imagen con todas las miniaturas, en el orden de `kits` */
	sheet: string;
	columns: number;
	rows: number;
	/** Tamaño de cada miniatura en la hoja */
	tile: [number, number];
	kits: SeasonKit[];
};
