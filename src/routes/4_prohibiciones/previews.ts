import type { LinkPreviewData } from '$lib/components/LinkPreview.svelte';
import { PREVIEWS as LAW } from '../3_ley/previews';

const LAW_URL =
	'https://www.parlamentario.com/2026/11/26/el-senado-convirtio-en-ley-el-proyecto-de-prevencion-de-la-ludopatia-y-regulacion-de-las-apuestas-online/';

/**
 * Vista previa de las fuentes que citan content/*.md: titulo que declara cada pagina (noviembre de 2026).
 * La clave es la URL tal como figura en el markdown.
 */
export const PREVIEWS: Record<string, LinkPreviewData> = {
	'https://www.metropoles.com/esportes/brasileirao-retorna-com-clubes-sem-patrocinio-de-bets-nos-uniformes':
		{
			site: 'Metrópoles',
			title: 'Brasileirão retorna com clubes sem patrocínio de bets nos uniformes'
		},
	'https://www.lance.com.br/futebol-nacional/por-que-sao-paulo-corinthians-e-atletico-mg-jogaram-com-bets-na-camisa.html':
		{
			site: 'Lance!',
			title: 'Por que São Paulo, Corinthians e Atlético-MG jogaram com bets na camisa?'
		},
	'https://www.cnnbrasil.com.br/esportes/futebol/flamengo/flamengo-protesta-em-camisa-contra-a-mp-das-bets-proibir-nao-e-proteger/':
		{
			site: 'CNN Brasil',
			title: 'Flamengo protesta em camisa contra a MP das bets: “Proibir não é proteger”'
		},
	'https://www.government.nl/latest/news/2025/06/30/new-justice-and-security-laws-as-of-1-july-2025':
		{ site: 'Government.nl', title: 'New Justice and Security laws as of 1 July 2025' },
	'https://www.boe.es/buscar/doc.php?id=BOE-A-2020-13495': {
		site: 'BOE',
		title:
			'Real Decreto 958/2020, de 3 de noviembre, de comunicaciones comerciales de las actividades de juego'
	},
	'https://www.nss-sports.com/en/long-form/47031/how-italian-football-circumvents-the-betting-advertising-ban':
		{ site: 'nss sports', title: 'How Italian football circumvents the betting advertising ban' },
	'https://gamingcommission.be/en/rd-advertising': {
		site: 'Gaming Commission (Bélgica)',
		title: 'RD advertising'
	},
	'https://powerplay.be/belgian-ban-on-gambling-advertising-in-the-sports-sector/': {
		site: 'PowerPlay Sports Law',
		title: 'Belgian ban on gambling advertising in the sports sector'
	},
	'https://bettorsinsider.com/soccer/2026/08/18/premier-league-shirt-sponsorships-transform-this-season-as-20-year-gambling-sponsor-era-ends-under-new-uk-ban/':
		{
			site: 'BettorsInsider',
			title:
				'Premier League Shirt Sponsorships Transform This Season as 20-Year Gambling Sponsor Era Ends'
		},
	[LAW_URL]: LAW[LAW_URL]
};
