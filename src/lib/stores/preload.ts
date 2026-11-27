import { writable } from 'svelte/store';
import { base } from '$app/paths';

/*
 * Precarga. Lo que se ve al entrar (el video del hero) se baja antes de mostrar la pagina; el resto, en segundo
 * plano y en el orden en que se lee. Lo muy pesado y de a muchos (recortes del buscador, camisetas del historico)
 * no se adelanta: se pide cuando se usa.
 */

export const HERO_VIDEO = 'video/hero-collage.mp4';
export const HERO_POSTER = 'video/hero-poster.webp';
export const MARADONA_VIDEO = 'video/maradona-ad.mp4';

/** Cuanto se espera el video del hero: con una conexion lenta la pagina se muestra igual, con la imagen fija */
const HERO_WAIT_MS = 10_000;
const PARALLEL = 3;

/** Videos ya bajados enteros: {ruta: URL local}. Los que no estan se piden por su ruta de siempre */
const _videos = writable<Record<string, string>>({});
export const videos = { subscribe: _videos.subscribe };

const ready = new Map<string, string>();
/** Videos que ya esta pidiendo el reproductor: no se bajan otra vez */
const claimed = new Set<string>();

export function claim(path: string) {
	claimed.add(path);
}

/** Con ahorro de datos o 2G no se adelanta nada */
function saving() {
	const { connection } = navigator as Navigator & {
		connection?: { saveData?: boolean; effectiveType?: string };
	};
	return Boolean(connection?.saveData || connection?.effectiveType?.includes('2g'));
}

/** Baja un video entero, avisando que fraccion lleva */
async function download(path: string, init: RequestInit, onProgress?: (fraction: number) => void) {
	if (ready.has(path) || claimed.has(path)) return;
	const response = await fetch(`${base}/${path}`, init);
	if (!response.ok || !response.body) throw new Error(`${response.status} ${path}`);
	const total = Number(response.headers.get('content-length')) || 0;
	const chunks: BlobPart[] = [];
	let loaded = 0;
	const reader = response.body.getReader();
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		chunks.push(value);
		loaded += value.length;
		if (total) onProgress?.(Math.min(1, loaded / total));
	}
	const url = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
	ready.set(path, url);
	_videos.update((all) => ({ ...all, [path]: url }));
}

/** El video del hero, antes de mostrar la pagina. Nunca falla: si no llega, el hero lo pide por su cuenta */
export async function preloadHero(onProgress: (fraction: number) => void) {
	if (saving()) return;
	try {
		await download(HERO_VIDEO, { signal: AbortSignal.timeout(HERO_WAIT_MS) }, onProgress);
	} catch (error) {
		console.warn('El hero se muestra sin esperar el video:', error);
	}
}

function image(path: string) {
	return new Promise<void>((resolve) => {
		const img = new Image();
		img.fetchPriority = 'low';
		img.onload = img.onerror = () => resolve();
		img.src = `${base}/${path}`;
	});
}

const fetchers: Record<string, (path: string) => Promise<unknown>> = {
	mp4: (path) => download(path, { priority: 'low' }),
	// se lee entero para que quede en la cache del navegador
	json: (path) => fetch(`${base}/${path}`, { priority: 'low' }).then((r) => r.arrayBuffer())
};

let started = false;

/** Baja `paths` de a pocos y en orden. Un fallo no corta la cola: se reintentara cuando se use */
export async function prefetch(paths: string[]) {
	if (started || saving()) return;
	started = true;
	const queue = [...new Set(paths)];
	const next = async () => {
		for (let path = queue.shift(); path; path = queue.shift()) {
			const get = fetchers[path.split('.').pop()!] ?? image;
			await get(path).catch(() => {});
		}
	};
	await Promise.all(Array.from({ length: PARALLEL }, next));
}
