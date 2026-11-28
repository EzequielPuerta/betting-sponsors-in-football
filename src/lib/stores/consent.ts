import { writable } from 'svelte/store';

/** Lo que eligio el lector sobre las cookies de analitica. `null`: todavia no eligio */
export type Consent = 'granted' | 'denied' | null;

const STORAGE_KEY = 'analytics-consent';

export const consent = writable<Consent>(null);
/** Hay que mostrar el cartel: nunca eligio, o pidio cambiar su eleccion */
export const askingConsent = writable(false);

/** Ya en el navegador: recupera la eleccion guardada o pregunta */
export function initConsent() {
	let stored: string | null = null;
	try {
		stored = localStorage.getItem(STORAGE_KEY);
	} catch {
		// sin almacenamiento se pregunta en cada visita
	}
	if (stored === 'granted' || stored === 'denied') consent.set(stored);
	else askingConsent.set(true);
}

export function chooseConsent(value: 'granted' | 'denied') {
	consent.set(value);
	askingConsent.set(false);
	try {
		localStorage.setItem(STORAGE_KEY, value);
	} catch {
		// la eleccion vale igual para esta visita
	}
}
