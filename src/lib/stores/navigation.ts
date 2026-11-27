import { writable } from 'svelte/store';

/** true mientras la barra de avance lleva al lector a una seccion: las escenas que frenan el scroll no actuan */
export const navigating = writable(false);
