import { derived, writable } from 'svelte/store';
import { en } from './en';
import { es } from './es';
import type { Message } from './types';

/*
 * Idioma activo y textos compartidos (marco de la pagina y valores que vienen de los datos). El texto de cada
 * bloque de la nota esta en los .md de su carpeta `content/`.
 */

export type Locale = 'es' | 'en';
export const LOCALES: Locale[] = ['es', 'en'];

/** Etiqueta BCP 47 que se usa para formatear numeros y fechas en cada idioma */
export const FORMAT_TAGS: Record<Locale, string> = { es: 'es-AR', en: 'en-GB' };

type Params = Record<string, unknown>;

const common = { es, en };
const STORAGE_KEY = 'locale';

const _locale = writable<Locale>('es');
export const locale = { subscribe: _locale.subscribe };

const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

/** Lo que eligio el lector la ultima vez; si no hay, el primer idioma del navegador que tengamos (y si no, ingles). */
export function detectLocale(): Locale {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (isLocale(stored)) return stored;
	} catch {
		// sin acceso al almacenamiento: se sigue con el idioma del navegador
	}
	const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
	for (const tag of preferred) {
		const code = tag?.toLowerCase().split('-')[0];
		if (isLocale(code)) return code;
	}
	return 'en';
}

/** Se llama una vez en el navegador, ya hidratada la pagina (en el servidor siempre se arma en español). */
export function initLocale() {
	_locale.set(detectLocale());
}

export function setLocale(next: Locale) {
	_locale.set(next);
	try {
		localStorage.setItem(STORAGE_KEY, next);
	} catch {
		// no pasa nada: queda para esta visita
	}
}

function translate(dictionary: Record<string, Message>, key: string, params: Params = {}): string {
	const message = dictionary[key];
	if (message === undefined) return key;
	if (typeof message === 'function') return message(params);
	return message.replace(/\{(\w+)\}/g, (whole, name) =>
		name in params ? String(params[name]) : whole
	);
}

/** `$t('clave', { param })`: un texto compartido en el idioma activo */
export const t = derived(
	locale,
	($locale) => (key: keyof typeof es, params?: Params) => translate(common[$locale], key, params)
);

/** Traduce valores que vienen de los datos (rubros, zonas de la camiseta); si no hay traduccion, devuelve el valor. */
export const td = derived(
	locale,
	($locale) => (group: 'industry' | 'region' | 'country', value: string) => {
		const message = (common[$locale] as Record<string, Message>)[`${group}.${value}`];
		return typeof message === 'string' ? message : value.replaceAll('_', ' ');
	}
);
