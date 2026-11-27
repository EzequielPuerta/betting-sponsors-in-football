import type { LinkPreviewData } from '$lib/components/LinkPreview.svelte';

/**
 * Vista previa de las fuentes que citan content/*.md: titulo y bajada que declara cada pagina (noviembre de 2026).
 * La clave es la URL tal como figura en el markdown.
 */
export const PREVIEWS: Record<string, LinkPreviewData> = {
	'https://www.infobae.com/politica/2024/11/27/camara-de-diputados-en-vivo-comenzo-la-sesion-por-las-modificaciones-a-la-ley-de-ludopatia-y-juego-online/':
		{
			site: 'Infobae',
			title:
				'En una extensa sesión, la Cámara de Diputados le dio media sanción a la Ley de Prevención de Ludopatía y Regulación de Apuestas en Línea',
			description:
				'La norma fue impulsada por la oposición y se aprobó en general tras más de cinco horas de debate. Hubo fuertes cruces y exposiciones en contra del oficialismo, el PRO y parte del…'
		},
	'https://chequeado.com/el-explicador/ludopatia-el-gobierno-presento-un-proyecto-propio-y-reavivo-el-debate-por-las-apuestas-online-en-menores/':
		{
			site: 'Chequeado',
			title:
				'Ludopatía: el Gobierno presentó un proyecto propio y reavivó el debate por las apuestas online en menores',
			description:
				'El Gobierno nacional presentó en el Senado un proyecto de ley que busca combatir el juego online ilegal y prevenir la ludopatía. Sin embargo, ya existía un proyecto de esas…'
		},
	'https://chequeado.com/el-explicador/apuestas-online-que-dice-el-proyecto-de-ley-de-ludopatia-y-por-que-la-iglesia-pidio-al-congreso-no-dejarlo-caer/':
		{
			site: 'Chequeado',
			title:
				'Apuestas online: qué dice el proyecto de ley de ludopatía que podría sancionar hoy el Senado',
			description:
				'La Conferencia Episcopal Argentina (CEA) envió una carta abierta a los senadores para reclamar que traten el proyecto de ley de Prevención de la Ludopatía y Regulación de los…'
		},
	'https://www.diariojornada.com.ar/427131/politica/la_ley_de_ludopatia_sigue_cajoneada_y_al_borde_de_caducar':
		{
			site: 'Diario Jornada',
			title: 'La ley de ludopatía sigue cajoneada y al borde de caducar',
			description:
				'El proyecto CD-26/24, con media sanción de Diputados desde noviembre de 2024, vence el 30 de noviembre y, si la Cámara alta no lo trata antes de esa fecha, perderá estado…'
		},
	'https://www.vaticannews.va/es/papa/news/2026-11/leon-xiv-ya-esta-en-argentina-segunda-etapa-viaje-apostolico.html':
		{
			site: 'Vatican News',
			title: 'El Papa ya está en Argentina, segunda etapa de su viaje a América Latina',
			description:
				'León XIV llegó al aeropuerto Jorge Newbery de la capital bonarense a las 16:33 minutos de este domingo, tras su intensa gira en Uruguay. Fue recibido ...'
		},
	'https://www.infobae.com/politica/2026/11/23/con-una-frase-del-papa-leon-xiv-la-iglesia-reclamo-al-senado-que-apruebe-la-ley-contra-la-ludopatia-no-dejen-morir-este-proyecto/':
		{
			site: 'Infobae',
			title:
				'Con una frase del papa León XIV, la Iglesia reclamó al Senado que apruebe la ley contra la ludopatía: “No dejen morir este proyecto”',
			description:
				'La Conferencia Episcopal Argentina difundió una carta abierta dirigida a los legisladores para exigir que se avance con la regulación de las apuestas online. Los obispos…'
		},
	'https://www.perfil.com/politica/ley-contra-la-ludopatia-el-senado-define-el-dictamen-con-cambios-y-el-gobierno-sostiene-su-estrategia-pese-al-reclamo-de-la-iglesia-aa8gC7u1TdVP':
		{
			site: 'Perfil',
			title:
				'Ley contra la ludopatía: la Iglesia se reunió con tres senadores clave mientras se negocia a contrarreloj el dictamen',
			description:
				'Bullrich, Wado de Pedro y la radical Losada estuvieron con la Pastoral Social. En el Gobierno aseguran que el reclamo del Episcopado no alterará los tiempos legislativos. El…'
		},
	'https://www.parlamentario.com/2026/11/25/ludopatia-el-senado-avanzara-con-el-proyecto-aprobado-en-diputados-y-se-sumara-otro-proyecto-del-oficialismo/':
		{
			site: 'Parlamentario',
			title: 'Ludopatía y juego online: el Senado definirá en el recinto el futuro del proyecto',
			description:
				'El Senado debatió la regulación de la ludopatía y el juego online, pero no alcanzó un acuerdo en comisión. La definición sobre el proyecto aprobado por Diputados se trasladará al…'
		},
	'https://www.lanacion.com.ar/politica/tras-la-presion-de-la-iglesia-oficialismo-y-oposicion-acordaron-avanzar-con-la-ley-contra-la-nid25112026/':
		{
			site: 'La Nación',
			title:
				'Tras la presión de la Iglesia, oficialismo y oposición acordaron avanzar con la ley contra la ludopatía',
			description:
				'Bullrich y Mayans pactaron sancionar este jueves el proyecto aprobado por Diputados y, en paralelo, impulsar una iniciativa complementaria con los ajustes que reclama la Casa…'
		},
	'https://www.lanacion.com.ar/politica/el-senado-se-apresta-a-aprobar-la-ley-de-ludopatia-tras-un-fuerte-reclamo-de-la-iglesia-nid26112026/':
		{
			site: 'La Nación',
			title: 'El Senado aprobó la ley de Ludopatía, tras un fuerte reclamo de la Iglesia',
			description:
				'Los libertarios y el peronismo votaron el proyecto aprobado por Diputados; el oficialismo tratará luego una iniciativa complementaria con cambios que pretende la Casa Rosada;…'
		},
	'https://www.parlamentario.com/2026/11/26/el-senado-convirtio-en-ley-el-proyecto-de-prevencion-de-la-ludopatia-y-regulacion-de-las-apuestas-online/':
		{
			site: 'Parlamentario',
			title:
				'El Senado convirtió en ley por unanimidad el proyecto de Prevención de la Ludopatía y Regulación de las Apuestas Online',
			description:
				'Finalmente se aprobó el texto sancionado en Diputados, que prohíbe la publicidad de las plataformas de juego, endurece las sanciones contra los operadores ilegales, refuerza los…'
		},
	'https://pastoralsocial.org.ar/2025/10/07/los-gobiernos-no-pueden-ser-complices-de-la-ludopatia-carta-del-episcopado-al-senado/':
		{
			site: 'Pastoral Social',
			title: 'Los gobiernos no pueden ser cómplices de la Ludopatía: Carta del Episcopado al Senado'
		},
	'https://pastoralsocial.org.ar/2026/11/05/monsenor-colombo-dejar-morir-la-ley-de-ludopatia-es-ser-parte-de-la-muerte-silenciosa-de-tantos-jovenes/':
		{
			site: 'Pastoral Social',
			title:
				'Monseñor Colombo: Dejar morir la Ley de Ludopatía es ser parte de la muerte silenciosa de tantos jóvenes'
		},
	'https://www.iprofesional.com/actualidad/470070-contundentes-datos-que-muestran-por-que-ludopatia-ya-es-un-flagelo-en-argentina':
		{
			site: 'iProfesional',
			title:
				'Los contundentes datos que muestran por qué la ludopatía ya es un flagelo en Argentina',
			description:
				'Aunque la preocupación se concentra más en adolescentes, el fenómeno también alcanza a la población adulta. Qué dicen los relevamientos disponibles'
		},
	'https://www.unicef.org/argentina/apuestas-online-salud-mental': {
		site: 'UNICEF Argentina',
		title: 'Las apuestas online afectan la salud mental de las y los adolescentes',
		description: '1 de cada 4 dijo haber apostado'
	},
	'https://www.portalgarrahan.org.ar/material/ludopatia-infanto-juvenil-una-adiccion-compleja/': {
		site: 'Portal Garrahan',
		title: 'Ludopatía infanto-juvenil: una adicción compleja – Portal Garrahan'
	}
};
