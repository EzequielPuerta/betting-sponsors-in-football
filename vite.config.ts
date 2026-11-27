import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// va antes que sveltekit: convierte los .md en componentes
		mdsvex({
			extensions: ['.md'],
			// el texto sale tal cual se escribe (sin cambiar comillas ni guiones)
			smart_punctuation: false,
			components: new URL('./src/lib/markdown/components.ts', import.meta.url)
		}),
		tailwindcss(),
		sveltekit()
	],
	ssr: {
		noExternal: ['@fundar/data-chart-telling']
	}
});
