---
# Labels of the charts and cards of this page; the running text goes below.
# Braces hold the numbers each component fills in. Where there is a link or bold, [text](url) and **bold** work.
common:
  count: '{bet} of {kits}'
  team: '{n} team'
  teams: '{n} teams'
regulations:
  spain: 'Spain [banned them from shirts](https://www.lamoncloa.gob.es/consejodeministros/Paginas/enlaces/031120-enlace-juego.aspx)'
  netherlands: 'The Netherlands [banned sports sponsorship](https://igamingbusiness.com/gaming/gaming-regulation/game-over-for-gambling-sponsorship-in-dutch-sport-as-ban-comes-into-effect/)'
  england: 'The Premier League [agreed to drop them from shirt fronts](https://www.premierleague.com/en/news/3147426)'
  shirtsIn: 'shirts in'
  sleeve: 'The {n} left carry them on the sleeve.'
  with: 'shirts with betting'
  brazilShirts: 'shirts with betting in Brazil’s top flight, {season}'
analysis:
  title: 'How a shirt is read'
  text: 'The two Premier League shirts that still carry betting in 2026-27. We detect each brand, locate it on the garment and flag the betting companies.'
  bet: 'betting'
  maker: 'kit maker'
without:
  title: 'The {n} countries where we found none'
  text: 'No online betting company on the shirts we analyzed. That does not rule out sponsors on the back or on other garments, which we did not look at.'
stats:
  kits: 'shirts analyzed'
  teams: 'teams'
  brands: 'different sponsor brands, all industries'
  betBrands: 'online betting brands: {share} of all brands'
  betKits: 'shirts with at least one: {share}'
  betTeams: 'teams that wore them: {share}'
  betCountries: 'of {total} countries with at least one case'
brands:
  title: 'The 10 brands that sponsored the most shirts'
  unit: 'Shirts carrying the brand, among those analyzed'
trend:
  title: 'The 6 most present industries, year by year'
  unit: '% of each season’s shirts with at least one sponsor from the industry'
  change: '{from} in {year} → {to} in {last}'
  note: 'All countries combined. The year is the one in which the season starts (2019-20 counts as 2019). We left out apparel because most of those brands are kit makers, not sponsors.'
scenarios:
  title: 'The 10 most betting-heavy scenarios'
  unit: '% of shirts with at least one online betting company, by country, division and season. Complete competitions only: {total} with {min} shirts or more'
  incomplete: "{n} competitions are left out because our information on them is incomplete: shirts are missing, or they are not on Transfermarkt, so we don't know who played."
  division1: 'top flight'
  division2: 'second tier'
  argentina: "**And Argentina?** The 2026 top flight doesn't make the top 10: it ranks **{rank} out of {total}**, with {bet} of {kits} shirts ({pct}). That year's average across all countries is {average}."
  record: 'It is also the highest the Argentine top flight has ever had.'
# How names coming from the data are shown (the key is the value as it is in the json)
industry:
  'Finanzas': 'Finance'
  'Alimentos y bebidas': 'Food and beverages'
  'Apuestas Online': 'Online betting'
  'Retail y e-commerce': 'Retail and e-commerce'
  'Construcción': 'Construction'
  'Telecomunicaciones': 'Telecommunications'
region:
  'pecho': 'chest'
  'pecho_superior': 'upper chest'
  'cuello': 'collar'
  'manga': 'sleeve'
  'parte_baja': 'lower part'
explorer:
  title: 'Explore the brands'
  unit: 'Every shirt with an online betting company, by country, division and brand.'
  country: 'Country'
  division: 'Division'
  division1: 'Top flight'
  division2: 'Second tier'
  brand: 'Brand'
  all: 'All'
  clear: 'Clear selection'
  empty: 'No results'
  hint: 'Pick a country or a brand'
  kits: 'Shirts'
  teams: 'Teams'
  brands: 'Brands'
  seasons: 'Seasons'
  countries: 'Countries'
  close: 'Close'
  nothing: 'No shirts match that combination.'
country:
  'Alemania': 'Germany'
  'Argentina': 'Argentina'
  'Belgica': 'Belgium'
  'Bolivia': 'Bolivia'
  'Brasil': 'Brazil'
  'Chile': 'Chile'
  'Colombia': 'Colombia'
  'Ecuador': 'Ecuador'
  'España': 'Spain'
  'Estados Unidos': 'United States'
  'Francia': 'France'
  'Holanda': 'Netherlands'
  'Inglaterra': 'England'
  'Italia': 'Italy'
  'Mexico': 'Mexico'
  'Paraguay': 'Paraguay'
  'Peru': 'Peru'
  'Portugal': 'Portugal'
  'Uruguay': 'Uruguay'
  'Venezuela': 'Venezuela'
---

<script>
	import BrandRanking from '../components/BrandRanking.svelte';
	import BrandExplorer from '../components/brands/BrandExplorer.svelte';
	import Card from '$lib/components/Card.svelte';
	import Cards from '$lib/components/Cards.svelte';
	import CountriesWithout from '../components/CountriesWithout.svelte';
	import Figure from '../components/Figure.svelte';
	import IndustryTrend from '../components/IndustryTrend.svelte';
	import KitAnalysis from '../components/KitAnalysis.svelte';
	import BrazilShirts from '../components/regulations/BrazilShirts.svelte';
	import Regulations from '../components/regulations/Regulations.svelte';
	import Scenarios from '../components/Scenarios.svelte';
	import StatTiles from '../components/StatTiles.svelte';

	let { v } = $props();
</script>

On 21 November 2026, Boca and Atlético Mineiro played the Copa Sudamericana final in Barranquilla ([Boca won 2-0][final]). A few weeks earlier the picture would have been different: a betting company across each chest.

<Figure
	src="news/boca-mineiro-sponsors.webp"
	alt="Boca shirt with Betsson and Atlético Mineiro shirt with H2bet"
	caption="Before the ban in Brazil: Betsson at Boca, H2bet at Mineiro."
/>

But in September Brazil's government [banned online betting and its advertising][brasil], through a provisional measure that remains in force while Congress considers it. Mineiro [lost its H2bet deal][h2bet], spent weeks without a main sponsor and [unveiled a new, non-betting one][nuevo] right in the final.

<Figure
	src="news/sudamericana-2026-final.webp"
	alt="2026 Sudamericana final: Mineiro with Torcedor Premiado, Boca with Betsson"
	caption="The final: Mineiro with Torcedor Premiado, Boca with Betsson."
/>

### Not a local phenomenon

Betting companies have spread across almost every league and division we looked at: they have shown up in {v.betCountries} of the {v.countries} countries. In Brazil, before the government [banned betting and its advertising](https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/), {v.brazilBet} of the {v.brazilKits} top-flight clubs carried them in {v.brazilSeason}; the peak we found in our analysis was {v.brazilPeak}, in {v.brazilPeakYear}.

<BrazilShirts />

In other countries, regulation already shows on the shirts.

<Regulations />

<KitAnalysis />

<CountriesWithout />

### What we looked at

We analyzed **{v.kits} shirts** from the top two divisions of **{v.countries} countries**, from {v.from} to {v.to}, looking for betting sponsors. The photos come from Football Kit Archive and almost all ({v.home}) show the home shirt from the front.

That lets us compare thousands of shirts by the same standard, but it has limits: brands on the back, the shorts or other garments don't show up. That is the case, for example, of [Sportsbet on the back][sportsbet] of Gimnasia y Esgrima La Plata's shirt. We'll go into detail later.

<StatTiles />

<BrandRanking />

<BrandExplorer />

### The fastest-growing industry

In {v.from} online betting was on {v.start} of shirts. In {v.to} it is on **{v.end}**, first among all industries. In {v.from} it appeared in {v.leaguesFirst} league; in {v.to}, in {v.leaguesLast}.

<IndustryTrend />

<Scenarios />

### Far more than shirts

The shirt is only one of the ways in.

<Cards>
<Card title="National teams">

Betano [has sponsored Argentina's national team][seleccion] since the run-up to the 2026 World Cup.

</Card>
<Card title="Players">

Emiliano “Dibu” Martínez has [a commercial relationship with Bplay][dibu], which got him investigated in England.

</Card>
<Card title="Leagues">

Colombia's top flight [became Liga BetPlay][colombia] in 2020, and Argentina's [carried Betano in its name][lpf] in 2024 and 2025.

</Card>
<Card title="Cups">

The Brazilian Cup [was sold as Copa Betano][copa] from 2023.

</Card>
<Card title="Stadiums">

Stoke City's ground [became the bet365 Stadium][stoke]. In Bahia, the Fonte Nova [had to suspend its deal][bahia] with Casa de Apostas because of the ban.

</Card>
<Card title="Clubs, without touching the shirt">

In Spain they can't be on the shirt, yet OlyBet still signed as a partner abroad with [Betis][betis] and [Osasuna][osasuna]. That is why it isn't in our database.

</Card>
</Cards>

And perhaps one of the most talked-about cases of recent times wasn't a shirt, but [an ad that recreated Maradona with artificial intelligence][maradona]. That is where the story in Argentina begins.

<!-- Sources. For the hover preview of a link, add its URL to ../previews.ts -->

[final]: https://en.wikipedia.org/wiki/2026_Copa_Sudamericana
[brasil]: https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/
[h2bet]: https://www.otempo.com.br/sports/atletico/2026/10/3/atletico-confirma-fim-de-contrato-com-patrocinador-master-apos-mp-que-proibe-bets
[nuevo]: https://www.otempo.com.br/sports/atletico/2026/11/18/atletico-tera-patrocinador-master-para-final-da-sul-americana-com-direito-a-promocao-para-a-massa
[sportsbet]: https://www.instagram.com/p/DMBVCpvvcTk/
[seleccion]: https://focusgn.com/latinoamerica/la-afa-firma-un-convenio-de-patrocinio-con-betano
[dibu]: https://chequeado.com/el-explicador/por-que-investigan-al-dibu-martinez-por-promocionar-apuestas-y-que-regulaciones-existen-en-el-futbol/
[colombia]: https://igamingbusiness.com/marketing-affiliates/betplay-to-sponsor-colombian-football-league
[lpf]: https://www.ligaprofesional.ar/notas/institucional/2024/05/10/betano-nuevo-naming-sponsor-de-la-lpf/
[copa]: https://insideworldfootball.com/?p=138195
[stoke]: https://www.skysports.com/football/news/11095/10252178
[bahia]: https://atarde.com.br/esportes/fonte-nova-suspende-acordo-com-casa-de-apostas-apos-proibicao-das-bets-1403715
[betis]: https://casinobeats.com/2023/10/25/real-betis-olybet-deal/
[osasuna]: https://casinobeats.com/2023/02/08/olybet-partnership-laliga-osasuna/
[maradona]: https://www.24horas.cl/internacional/noticias/escandalo-en-argentina-por-casa-de-apuestas-que-uso-imagen-de-maradona
