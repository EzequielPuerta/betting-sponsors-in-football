/**
 * Fragmentos de HTML para los textos traducidos que llevan formato en medio de la frase.
 * Los textos salen de nuestros propios diccionarios y datos, no de entrada del usuario.
 */

/** Igual que Highlight.svelte: un punto de color y el texto en negrita */
export const hl = (color: string, text: string) =>
	`<strong class="font-sans font-bold"><span class="mr-1 inline-block size-3 translate-y-px rounded-full align-baseline" style="background-color:${color}"></span>${text}</strong>`;
