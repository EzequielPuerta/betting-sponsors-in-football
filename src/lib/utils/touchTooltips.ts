/**
 * En una pantalla tactil el navegador manda `pointerleave` apenas se levanta el dedo, y la libreria de graficos
 * lo toma como "el mouse salio del grafico": el tooltip aparece y desaparece al instante. Aca se corta ese
 * aviso para los toques, asi el tooltip queda a la vista hasta que se toca otro punto o cualquier lugar fuera
 * del grafico, o hasta que el navegador toma el gesto para desplazar la pagina.
 */
const PLOT = '.dct-plot';

export function keepTouchTooltips() {
	let scrolling = false;

	/** Cierra los tooltips abiertos: un `pointerleave` "de mouse" sigue su camino normal hasta la libreria */
	const dismiss = (except?: Element | null) => {
		for (const plot of document.querySelectorAll(PLOT)) {
			if (plot === except) continue;
			plot.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
		}
	};

	const onLeave = (e: PointerEvent) => {
		if (e.pointerType === 'mouse' || scrolling) return;
		e.stopPropagation();
	};
	const onDown = (e: PointerEvent) => {
		if (e.pointerType === 'mouse') return;
		scrolling = false;
		dismiss((e.target as Element | null)?.closest(PLOT));
	};
	// el navegador se hizo cargo del gesto (un desplazamiento): el tooltip no tiene por que quedarse
	const onCancel = (e: PointerEvent) => {
		if (e.pointerType === 'mouse') return;
		scrolling = true;
		dismiss();
	};

	document.addEventListener('pointerleave', onLeave, true);
	document.addEventListener('pointerdown', onDown, true);
	document.addEventListener('pointercancel', onCancel, true);
	return () => {
		document.removeEventListener('pointerleave', onLeave, true);
		document.removeEventListener('pointerdown', onDown, true);
		document.removeEventListener('pointercancel', onCancel, true);
	};
}
