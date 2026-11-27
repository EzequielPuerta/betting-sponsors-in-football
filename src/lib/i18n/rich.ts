/**
 * Fragmentos de HTML para los textos traducidos que llevan formato en medio de la frase.
 * Los textos salen de nuestros propios diccionarios y datos, no de entrada del usuario.
 */

/** El `[texto](url)` y la `**negrita**` de un rotulo escrito en markdown, como HTML */
export const inline = (label: string) =>
	label
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => link(url, text))
		.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/** Link a una fuente: se abre en otra pestaña */
export const link = (url: string, text: string) =>
	`<a class="link underline decoration-primary underline-offset-2 hover:text-primary" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
