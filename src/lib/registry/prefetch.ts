import { MARADONA_VIDEO } from '$lib/stores/preload';
import type { DataKey, DataResult } from '$lib/registry';

type Data = Partial<{ [K in DataKey]: DataResult<K> }>;

/** Lo que se baja en segundo plano, en el orden en que aparece al leer */
export function prefetchList({ teams = [], argentinaKits, global }: Data): string[] {
	return [
		// seccion 1
		'news/boca-mineiro-sponsors.webp',
		'news/sudamericana-2026-final.webp',
		'data/world.json',
		'data/bet_logos.json',
		// seccion 2
		...teams.map((team) => team.crest),
		MARADONA_VIDEO,
		...teams.map((team) => team.kit),
		argentinaKits?.sheet,
		// secciones 3 y 4
		'news/la-serna-mensajes.png',
		'news/flamengo-prohibir-no-es-proteger.png',
		...(global?.bans.crops.map((crop) => crop.image) ?? []),
		// la modal de idioma
		'lang/argentina.webp',
		'lang/england.webp'
	].filter((path): path is string => Boolean(path));
}
