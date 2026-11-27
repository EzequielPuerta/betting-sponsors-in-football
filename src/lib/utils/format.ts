import { derived } from 'svelte/store';
import { FORMAT_TAGS, locale } from '$lib/i18n';
import type { Match } from '$lib/types/match';

/** Formateadores segun el idioma activo: `$fmt.number(0.5)` da "0,5" en español y "0.5" en ingles. */
export const fmt = derived(locale, ($locale) => {
	const tag = FORMAT_TAGS[$locale];
	const number = new Intl.NumberFormat(tag, { maximumFractionDigits: 2 });
	const list = new Intl.ListFormat(tag, { style: 'long', type: 'conjunction' });
	return {
		number: (value: number) => number.format(value),
		percent: (ratio: number, decimals = 0) => {
			const value = new Intl.NumberFormat(tag, { maximumFractionDigits: decimals });
			// en español la norma deja un espacio antes del %
			return `${value.format(ratio * 100)}${$locale === 'es' ? '\u00a0%' : '%'}`;
		},
		/** "jueves 23 de julio" / "Thursday 23 July" */
		matchDate: (match: Pick<Match, 'date'>) => {
			const [year, month, day] = match.date.split('-').map(Number);
			return new Date(year, month - 1, day).toLocaleDateString(tag, {
				weekday: 'long',
				day: 'numeric',
				month: 'long'
			});
		},
		/** "A, B y C" / "A, B and C" */
		list: (items: string[]) => list.format(items)
	};
});

export const formatHour = (hour: number) => `${hour}:00`;
