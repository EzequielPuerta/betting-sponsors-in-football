import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// los .md son componentes: el texto largo se escribe en markdown (los compila mdsvex, ver vite.config.ts)
	extensions: ['.svelte', '.md'],
	compilerOptions: {
		// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
		runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
	},
	kit: {
		// sitio estatico: `fallback` es la pagina que se sirve cuando algo no existe
		adapter: adapter({ fallback: '404.html' })
	}
};

export default config;
