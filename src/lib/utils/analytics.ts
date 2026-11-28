import { dev } from '$app/environment';
import * as publicEnv from '$env/static/public';

/**
 * Google Analytics. El identificador se define al compilar con PUBLIC_GA_ID (ver .env.example):
 * sin el, o en desarrollo, no se carga nada. Con el, solo si el lector acepta (ver $lib/stores/consent).
 */
export const GA_ID = dev ? '' : ((publicEnv as Record<string, string>).PUBLIC_GA_ID ?? '');

let loaded = false;

/** La marca con la que gtag.js sabe que no tiene que medir */
const disable = (value: boolean) => {
	(window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = value;
};

export function startAnalytics() {
	if (!GA_ID) return;
	disable(false);
	if (loaded) return;
	loaded = true;

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
	document.head.appendChild(script);

	window.dataLayer = window.dataLayer ?? [];
	// gtag.js espera el objeto `arguments`, no un array
	const gtag: (...args: unknown[]) => void = function () {
		// eslint-disable-next-line prefer-rest-params
		window.dataLayer.push(arguments);
	};
	gtag('js', new Date());
	gtag('config', GA_ID);
}

/** El lector no acepta o se arrepiente: se deja de medir y se borran las cookies que hubiera */
export function stopAnalytics() {
	if (!GA_ID) return;
	disable(true);
	// Analytics las guarda en el dominio principal, con un punto adelante
	const domain = location.hostname.split('.').slice(-2).join('.');
	for (const cookie of document.cookie.split(';')) {
		const name = cookie.split('=')[0].trim();
		if (!name.startsWith('_ga')) continue;
		for (const scope of ['', `; domain=.${domain}`]) {
			document.cookie = `${name}=; max-age=0; path=/${scope}`;
		}
	}
}
