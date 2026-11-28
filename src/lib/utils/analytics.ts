import { dev } from '$app/environment';
import * as publicEnv from '$env/static/public';

/**
 * Google Analytics. El identificador se define al compilar con PUBLIC_GA_ID (ver .env.example):
 * sin el, o en desarrollo, no se carga nada.
 */
export const GA_ID = dev ? '' : ((publicEnv as Record<string, string>).PUBLIC_GA_ID ?? '');

export function startAnalytics() {
	if (!GA_ID) return;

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
