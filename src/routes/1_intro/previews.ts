import type { LinkPreviewData } from '$lib/components/LinkPreview.svelte';

/**
 * Vista previa de las fuentes que citan content/*.md: titulo y bajada que declara cada pagina (noviembre de 2026).
 * Se guarda aca porque el navegador no puede leer paginas de otros sitios. La clave es la URL tal como figura
 * en el markdown.
 */
export const PREVIEWS: Record<string, LinkPreviewData> = {
	'https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/':
		{
			site: 'La Nación',
			title:
				'Lula prohibió las apuestas online a días de las elecciones y generó el rechazo de los clubes brasileños',
			description:
				'Las principales instituciones deportivas consideran que la medida amenaza a su financiamiento; la debe ratificar el Congreso'
		},
	'https://www.otempo.com.br/sports/atletico/2026/10/3/atletico-confirma-fim-de-contrato-com-patrocinador-master-apos-mp-que-proibe-bets':
		{
			site: 'O Tempo',
			title: 'Atlético confirma fim de contrato com patrocinador master após MP que proíbe bets',
			description: 'Contrato do Galo com a H2bet ia até dezembro de 2027'
		},
	'https://www.otempo.com.br/sports/atletico/2026/11/18/atletico-tera-patrocinador-master-para-final-da-sul-americana-com-direito-a-promocao-para-a-massa':
		{
			site: 'O Tempo',
			title:
				'Atlético terá patrocinador máster para final da Sul-Americana, com direito a promoção para a Massa',
			description:
				'Atlético estreia o Torcedor Premiado na camisa na final da Sul-Americana; parceria pode render R$ 75 milhões e prevê benefícios para a torcida. Saiba mais'
		},
	'https://www.tycsports.com/copa-sudamericana/conmebol-copa-sudamericana-2026-atletico-mineiro-vs-boca-juniors-final-id772262.html':
		{
			site: 'TyC Sports',
			title: 'Atlético Mineiro vs. Boca Juniors, final de la Copa Sudamericana 2026'
		},
	// estas dos paginas rechazan las consultas automaticas: el titulo y la bajada son nuestros
	'https://www.footballkitarchive.com': {
		site: 'Football Kit Archive',
		title: 'Football Kit Archive',
		description: 'A collaborative database of football shirts, season by season.'
	},
	'https://www.transfermarkt.com': {
		site: 'Transfermarkt',
		title: 'Transfermarkt',
		description: 'Football database: clubs, players, competitions and transfers.'
	},
	'https://www.lamoncloa.gob.es/consejodeministros/Paginas/enlaces/031120-enlace-juego.aspx': {
		site: 'La Moncloa',
		title: 'Real Decreto de comunicaciones comerciales de las actividades del juego'
	},
	'https://igamingbusiness.com/gaming/gaming-regulation/game-over-for-gambling-sponsorship-in-dutch-sport-as-ban-comes-into-effect/':
		{
			site: 'iGB',
			title: 'Game over for gambling sponsorship in Dutch sport as ban comes into effect',
			description:
				"The Netherlands' ban on gambling sponsorship and promotions for sports clubs and competitions went live on 1 July."
		},
	'https://www.premierleague.com/en/news/3147426': {
		site: 'Premier League',
		title: 'Premier League statement on gambling sponsorship',
		description:
			'Clubs agree to withdraw gambling sponsorship from the front of their matchday shirts, the first UK sports league to do so'
	},
	'https://www.instagram.com/p/DMBVCpvvcTk/': {
		site: 'Instagram',
		title: 'Club de Gimnasia y Esgrima La Plata en Instagram',
		description: '¡Bienvenido @sportsbet.ar como sponsor oficial del Lobo!'
	},
	'https://focusgn.com/latinoamerica/la-afa-firma-un-convenio-de-patrocinio-con-betano': {
		site: 'Focus Gaming News',
		title: 'La AFA firma un convenio de patrocinio con Betano',
		description:
			'La Asociación Argentina de Fútbol cerró el acuerdo a pocas semanas del comienzo del Mundial de Fútbol 2026.'
	},
	'https://chequeado.com/el-explicador/por-que-investigan-al-dibu-martinez-por-promocionar-apuestas-y-que-regulaciones-existen-en-el-futbol/':
		{
			site: 'Chequeado',
			title:
				'El caso “Dibu” Martínez y las apuestas deportivas: qué regulaciones existen en el fútbol',
			description:
				'La Asociación de Fútbol de Inglaterra (FA) está investigando al arquero de la Selección argentina y jugador del equipo inglés Aston Villa, Emiliano “Dibu” Martínez, por una…'
		},
	'https://igamingbusiness.com/marketing-affiliates/betplay-to-sponsor-colombian-football-league': {
		site: 'iGB',
		title: 'BetPlay to sponsor Colombian football league',
		description:
			'Colombian betting operator BetPlay will sponsor Colombia’s top tier of men’s football as well as other competitions organised by the División Mayor del Fútbol Profesional…'
	},
	'https://www.ligaprofesional.ar/notas/institucional/2024/05/10/betano-nuevo-naming-sponsor-de-la-lpf/':
		{
			site: 'Liga Profesional',
			title: 'Betano, nuevo naming sponsor de la LPF'
		},
	'https://insideworldfootball.com/?p=138195': {
		site: 'Inside World Football',
		title: 'Betano secures naming rights to Copa do Brasil in 3-year deal',
		description:
			'December 7 – FIFA’s first betting sponsor Betano has added the naming rights for the Copa do Brasil to its sponsorship portfolio. The Copa do Brasil is the Brazilian domestic cup…'
	},
	'https://www.skysports.com/football/news/11095/10252178': {
		site: 'Sky Sports',
		title: 'Stoke City announce expansion plans for newly-named bet365 Stadium',
		description:
			'Stoke City have announced expansion plans after agreeing a deal to rename their home ground the bet365 Stadium.'
	},
	'https://atarde.com.br/esportes/fonte-nova-suspende-acordo-com-casa-de-apostas-apos-proibicao-das-bets-1403715':
		{
			site: 'A Tarde',
			title: 'Fonte Nova suspende acordo com Casa de Apostas após proibição das bets',
			description:
				'A Arena Fonte Nova vai suspender contrato com a Casa de Apostas após a nova medida que proíbe publicidade de bets no Brasil.'
		},
	'https://casinobeats.com/2023/10/25/real-betis-olybet-deal/': {
		site: 'CasinoBeats',
		title: 'Real Betis and Olybet extend sponsorship deal to 2026',
		description:
			'Olybet has extended its sponsorship deal with La Liga side Real Betis to continue being the club’s regional betting partner until June 30, 2026.'
	},
	'https://casinobeats.com/2023/02/08/olybet-partnership-laliga-osasuna/': {
		site: 'CasinoBeats',
		title: 'OlyBet secures partnership with LaLiga side Osasuna',
		description:
			'OlyBet has agreed its latest sponsorship deal, forming an alliance with Spanish football side Osasuna to become its official European partner.'
	},
	'https://www.24horas.cl/internacional/noticias/escandalo-en-argentina-por-casa-de-apuestas-que-uso-imagen-de-maradona':
		{
			site: '24 Horas',
			title:
				'Indignación en Argentina por video de casa de apuestas que usó versión IA de Maradona',
			description:
				'El Mundial de la FIFA 2026 ha aumentado la competencia entre las casas de apuestas a nivel mundial. Incluso una de ellas llegó a utilizar la imagen de Maradona'
		},
	'https://www.infocielo.com/tendencias/tyc-sports-emitio-por-error-un-spot-con-la-voz-de-maradona-lamentando-la-eliminacion-de-argentina':
		{
			site: 'Infocielo',
			title:
				'TyC Sports emitió por error un spot con la voz de Maradona lamentando la eliminación de Argentina'
		}
};
