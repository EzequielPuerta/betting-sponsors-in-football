import { getContext, setContext } from 'svelte';

/** Un scrolly (Pick, Impact) le dice a sus pasos como cambiar el estado del grafico */
const KEY = Symbol('story-show');

export const provideShow = (show: (view: string) => void) => setContext(KEY, show);

export const useShow = () => getContext<(view: string) => void>(KEY);
