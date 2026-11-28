import type { LinkPreviewData } from '$lib/components/LinkPreview.svelte';

/**
 * Vista previa de las fuentes que citan content/*.md: titulo y bajada que declara cada pagina (noviembre de 2026).
 * La clave es la URL tal como figura en el markdown.
 */
export const PREVIEWS: Record<string, LinkPreviewData> = {
	'https://www.cadena3.com/noticia/politica-y-economia/ludopatia-las-senales-que-pueden-revelar-que-un-adolescente-es-adicto-a-las-apuestas_616866':
		{
			site: 'Cadena 3',
			title:
				'Ludopatía: las señales que pueden revelar que un adolescente es adicto a las apuestas',
			description:
				'La psicóloga Débora Blanca detalló los cambios económicos, emocionales y de comportamiento que pueden advertir a los padres…'
		},
	'https://www.infobae.com/politica/2026/11/03/uno-de-cada-ocho-adolescentes-que-aposto-tiene-deudas-la-preocupacion-por-el-avance-del-juego-online/':
		{
			site: 'Infobae',
			title:
				'Uno de cada ocho adolescentes que apostó tiene deudas: la preocupación por el avance del juego online'
		},
	'https://www.bcra.gob.ar/archivos/Pdfs/publicacionesestadisticas/informes/informe-inclusion-financiera-2026-04.pdf':
		{
			site: 'Banco Central (PDF)',
			title: 'Informe de Inclusión Financiera, abril de 2026'
		},
	'https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/informe-proveedores-no-financieros-credito-junio-2026.pdf':
		{
			site: 'Banco Central (PDF)',
			title: 'Informe de Proveedores No Financieros de Crédito, junio de 2026'
		},
	'https://www.infobae.com/salud/2025/12/02/apuestas-online-en-el-pais-el-60-de-los-adolescentes-esta-expuesto-segun-una-encuesta-de-cruz-roja-argentina/':
		{
			site: 'Infobae',
			title:
				'Apuestas online en el país: el 60% de los adolescentes está expuesto, según una encuesta de Cruz Roja Argentina'
		},
	'https://www.infobae.com/salud/2024/07/05/apuestas-online-9-signos-de-ludopatia-en-los-jovenes-y-como-deben-actuar-los-padres/':
		{
			site: 'Infobae',
			title: 'Apuestas online: 9 signos de ludopatía en los jóvenes y cómo deben actuar los padres',
			description:
				'Acceden a las plataformas a través de dispositivos móviles y hasta juegan en la escuela. Los expertos indican cómo detectar esta práctica y proteger a tiempo la salud mental de los chicos'
		},
	'https://chequeado.com/el-explicador/el-suicidio-ya-es-la-principal-causa-de-muerte-entre-adolescentes-y-jovenes-adultos-en-argentina/':
		{
			site: 'Chequeado',
			title:
				'El suicidio ya es la principal causa de muerte entre adolescentes y jóvenes adultos en Argentina',
			description:
				'Desde 2022 lidera las causas de muerte en personas de 15 a 24 años y, en 2024, volvió a ocupar el primer lugar entre quienes tienen entre 25 y 34 años…'
		},
	'https://www.who.int/news-room/fact-sheets/detail/gambling': {
		site: 'Organización Mundial de la Salud',
		title: 'Gambling',
		description:
			'Gambling can threaten health, leading to increased incidence of mental illness and suicide.'
	},
	'https://www.lanacion.com.ar/politica/por-que-presiona-la-iglesia-los-suicidios-y-el-fuerte-endeudamiento-explican-la-campana-de-los-nid26112026/':
		{
			site: 'La Nación',
			title:
				'¿Por qué presiona la Iglesia? Los suicidios y el fuerte endeudamiento explican la campaña de los obispos contra la ludopatía',
			description:
				'El Episcopado intensificó la presión en el Congreso para evitar que la ley del juego pierda estado parlamentario…'
		},
	'https://www.tiempoar.com.ar/informacion-general/secretario-ninez-apuestas-online/': {
		site: 'Tiempo Argentino',
		title:
			'El nuevo secretario de Niñez es un ex director de la Barrick Gold y de una empresa de apuestas online',
		description:
			'Juan Bautista Ordoñez viene de ser vicepresidente de Aerolíneas Argentinas. Antes, tuvo antecedentes en el sector privado, alejados de cualquier trabajo con niñeces y adolescencias…'
	},
	'https://www.laizquierdadiario.com/Juan-Ordonez-de-ex-ejecutivo-de-una-empresa-de-juegos-online-a-la-Secretaria-de-Ninez':
		{
			site: 'La Izquierda Diario',
			title:
				'El lobo en el gallinero. Juan Ordoñez: de ex ejecutivo de una empresa de juegos online a la Secretaría de Niñez',
			description:
				'Sin ninguna experiencia en infancias y adolescencias, Juan Bautista Ordoñez, ex ejecutivo de Codere Casino Online, acusada por fomentar el juego entre los más jóvenes…'
		},
	'https://www.lanacion.com.ar/politica/la-trastienda-del-desembarco-del-nuevo-secretario-de-ninez-y-adolescencia-con-pasado-en-las-nid18112024/':
		{
			site: 'La Nación',
			title:
				'La trastienda del desembarco del nuevo secretario de Niñez y Adolescencia: exgerente de una multinacional del juego online, sin experiencia en lo social',
			description:
				'Tras el episodio de la cafetera, la ministra Pettovello apuesta por Juan Bautista Ordoñez; talló su biografía profesional en el sector privado…'
		},
	'https://www.canal26.com/general/2026/06/08/el-mosaico-roto-regular-el-juego-online-provincia-a-provincia-es-una-solucion-que-ya-nacio-vieja/':
		{
			site: 'Canal 26',
			title:
				'El mosaico roto: regular el juego online provincia a provincia es una solución que ya nació vieja',
			description:
				'El avance regulatorio del juego online en Argentina es real en 2026, pero sigue edificado sobre una arquitectura que ya nació con grietas estructurales…'
		},
	'https://www.lanacion.com.ar/deportes/tenis/un-tenista-argentino-compartio-las-amenazas-de-muerte-que-recibio-por-parte-de-apostadores-vas-a-nid25112026/':
		{
			site: 'La Nación',
			title:
				'Un tenista argentino compartió las amenazas de muerte que recibió por parte de apostadores: “Vas a pagar con sangre”',
			description:
				'Juan Manuel La Serna recibió mensajes de un usuario que su rival llegara al tie break para no perder su dinero durante el Challenger de Florianópolis, en Brasil'
		},
	'https://www.elancasti.com.ar/politica-y-economia/la-serna-los-tenistas-convivimos-amenazas-apostadores-n626850':
		{
			site: 'El Ancasti',
			title: 'La Serna: “Los tenistas convivimos con amenazas de apostadores”',
			description:
				'El tenista catamarqueño Juan Manuel La Serna contó a El Ancasti cómo recibió amenazas de apostadores y cuestionó la falta de protección en el circuito.'
		},
	'https://www.c5n.com/deportes/escandalo-el-futbol-argentino-equipo-echo-8-jugadores-apuestas-ilegales-n11785':
		{
			site: 'C5N',
			title: 'Escándalo en el fútbol argentino: equipo echó a 8 jugadores por apuestas ilegales',
			description:
				'Los futbolistas decidieron “ir para atrás” para recibir una importante suma de dinero. El arquero involucrado se quebró, confesó y desató una polémica que incluyó piñas en el…'
		},
	'https://www.infobae.com/deportes/2025/05/29/un-arbitro-penales-insolitos-y-goles-en-contra-los-supuestos-arreglos-de-partidos-vinculados-a-las-apuestas-que-investiga-la-justicia/':
		{
			site: 'Infobae',
			title:
				'Un árbitro, penales insólitos y goles en contra: los supuestos arreglos de partidos vinculados a las apuestas que investiga la Justicia',
			description:
				'Un repaso por las causas judiciales en curso relacionados con posibles amaños en el fútbol argentino'
		},
	'https://el-periodico.com.ar/deportes/jugadores-de-godoy-cruz-involucrados-en-acusaciones-por-apuestas-deportivas_a6744f985775d679e17be9844':
		{
			site: 'El Periódico',
			title: 'Jugadores de Godoy Cruz involucrados en acusaciones por apuestas deportivas',
			description:
				'Las sospechas se dieron luego de la denuncia de la Lotería de la Ciudad de Buenos Aires contra el Tomba por presuntos arreglos de partidos.'
		},
	'https://www.todojujuy.com/deportes/futbolistas-godoy-cruz-se-expresaron-denuncias-su-contra-apuestas-deportivas-n261314':
		{
			site: 'Todo Jujuy',
			title:
				'Futbolistas de Godoy Cruz se expresaron tras denuncias en su contra por apuestas deportivas',
			description:
				'Federico Rasmussen fue uno de los futbolistas que se expresó y rechazó las imputaciones. El entrenador Ernesto Pedernera también apoyó a los jugadores.'
		},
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
