/** Numeros que el texto en markdown puede intercalar con `{v.nombre}`, ya formateados en el idioma activo */
export type IntroValues = {
	/** Camisetas analizadas */
	kits: string;
	/** Paises analizados */
	countries: number;
	/** Paises con al menos una casa de apuestas */
	betCountries: number;
	/** Primer y ultimo año */
	from: string;
	to: string;
	/** Porcentaje de camisetas locales */
	home: string;
	/** Porcentaje de camisetas con apuestas el primer y el ultimo año */
	start: string;
	end: string;
	/** Ligas con apuestas el primer y el ultimo año */
	leaguesFirst: number;
	leaguesLast: number;
	/** Brasil antes de su prohibicion: clubes de Primera con apuestas, total y temporada */
	brazilBet: number;
	brazilKits: number;
	brazilSeason: string;
	/** El año de Primera con mas camisetas con apuestas */
	brazilPeak: number;
	brazilPeakYear: number;
	/** Lo mismo en la segunda division */
	brazilSecondPeak: number;
	brazilSecondPeakYear: number;
};
