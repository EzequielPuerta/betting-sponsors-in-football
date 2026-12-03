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
  text: 'The two Premier League shirts that still carry references to betting companies during 2026. We detect each brand, locate it on the garment and flag the ones that belong to that industry.'
  bet: 'betting'
  maker: 'kit maker'
without:
  title: 'The {n} countries where I found none'
  text: 'No online betting company appeared as a sponsor on the shirts I analyzed. This does not rule out that I missed one, or that they carry them on the back or on other garments.'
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
  note: 'All countries combined. The year is the one in which the season starts (2019-20 counts as 2019). I left out the apparel industry because the vast majority of those brands appear on the garment as kit makers, not as sponsors.'
scenarios:
  title: 'The dominance of betting companies: the top 10'
  unit: '% of shirts with at least one online betting company, by country, division and season. Complete competitions only: {total} with {min} shirts or more'
  incomplete: "{n} competitions are left out because my information on them is incomplete: shirts are missing, or they are not on Transfermarkt, so I don't know who played."
  division1: 'top flight'
  division2: 'second tier'
  argentina: 'The highest figure for the industry in Argentina’s top flight was {pct}, with {bet} of {kits} shirts, reached in {season}. It ranks **{rank} out of {total}**, quite far from the top 10, and yet it is the industry present on the most shirts in the competition. That year’s average across all countries is {average}.'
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
check:
  title: 'Example: the {division} division of {country} during the {season} season'
  division1: 'first'
  division2: 'second'
  unit: 'Each downloaded shirt is compared with the teams that played that season, according to Transfermarkt.'
  source: 'Football Kit Archive'
  downloaded: '{n} shirts downloaded'
  compared: 'Cross-check with Transfermarkt'
  comparedText: 'Who played that season and whose shirt is on file.'
  ok: '{n} validated: according to Transfermarkt, the team played that season.'
  no: '{n} discarded: according to Transfermarkt, the team did not play that season.'
  missing: '{n} missing: the team played according to Transfermarkt, but there is no shirt available in Football Kit Archive.'
boxes:
  title: 'The aspect ratio of the identified logos'
  unit: 'Each dot is a rectangle that contains a logo, by its width and height in the photo (in pixels). Both axes are on a logarithmic scale. On the diagonal, the box is square.'
  x: 'width (px)'
  y: 'height (px)'
  none: '{n} not identified'
  all: '{n} identified (sponsor, maker or crest)'
  sponsors: '{n} identified as sponsor'
  buttonFirst: 'Any brand'
  buttonLater: 'Sponsors only'
  aria: 'Scatter plot of the width and height of every detected box. Almost all identified sponsors sit below the diagonal: they are boxes wider than tall.'
boxesSecond:
  title: 'Sponsors identified after rotating the shirts'
  unit: 'Each dot is a box, by its width and height in the original photo (in pixels). Both axes are on a logarithmic scale. On the diagonal, the box is square.'
  x: 'width (px)'
  y: 'height (px)'
  none: '{n} not identified'
  sponsors: '{n} identified as sponsor in the first pass'
  added: '{n} added by the second pass'
  buttonFirst: 'First pass'
  buttonLater: 'With the second'
  firstGroup: 'First pass: {n} sponsors identified'
  secondGroup: 'The {n} added by the second pass'
  below: 'Below the diagonal (wider than tall)'
  above: 'Above the diagonal (taller than wide)'
  aria: 'Scatter plot of the width and height of every detected box. The ones added by the second pass, in blue, fall on both sides of the diagonal, many of them taller than wide.'
anatomy:
  title: 'How logos look on a shirt'
  unit: 'Each rectangle is a box where it found a logo. Beside it, the crop, what the OCR read and what it decided about each one.'
  noText: 'logo without text'
  auto: 'automatic'
  ignored: 'ignored'
  none: 'not identified'
  sponsor: 'sponsor'
  fabricante: 'maker'
  club: 'crest'
  texto: 'by text'
  posicion: 'by position'
  hint: 'Hover over a box or a row (or tap it) to see how it was decided.'
  why1: 'The OCR was very sure ({ocr}) it had read “{text}”. That is compared, letter by letter, with the names Football Kit Archive lists for the shirt (sponsor, maker and club): 5 of 6 letters match {match} ({score}) and, since that clears the 60% minimum, it is assigned automatically.'
  why2: "With no text to read, the program uses the shirt convention: on the upper chest, the crest goes on the wearer's left. And the club is already known from the shirt's record: River Plate."
  why3: "It has no text either: by convention, the maker goes on the wearer's right and is small (under 2% of the shirt), so it gets the one listed for the shirt, adidas."
  why4: 'The OCR read “{text}” inside the crest. Since the whole crest had already been captured, this box repeats it and was ignored: the crest mattered, not the logo inside it.'
  why5: 'A tiny logo on the lower part of the shirt: with no text and no known position, it could not be tied to any brand.'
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
	import BoxSizes from '../components/BoxSizes.svelte';
	import CountriesWithout from '../components/CountriesWithout.svelte';
	import Figure from '../components/Figure.svelte';
	import IndustryTrend from '../components/IndustryTrend.svelte';
	import FigurePair from '../components/FigurePair.svelte';
	import KitAnatomy from '../components/KitAnatomy.svelte';
	import KitAnalysis from '../components/KitAnalysis.svelte';
	import BrazilShirts from '../components/regulations/BrazilShirts.svelte';
	import Regulations from '../components/regulations/Regulations.svelte';
	import Scenarios from '../components/Scenarios.svelte';
	import SeasonCheck from '../components/SeasonCheck.svelte';
	import StatTiles from '../components/StatTiles.svelte';

	let { v } = $props();
</script>

Yeah, I’m Argentine, but I was never much of a football person. I’ve tried, but I think it’s something you pick up at a certain stage of life, one that in my case has already passed. Maybe that’s why, reading the press in the days before the [Copa Sudamericana final][final] between Boca and Atlético Mineiro, what caught my eye was not how the squads were arriving at the big day, but the “coincidence” of seeing betting companies on both shirts.

<Figure
	src="news/boca-mineiro-sponsors.webp"
	alt="Boca shirt with Betsson and Atlético Mineiro shirt with H2bet"
	caption="Before the ban in Brazil: Betsson at Boca, H2bet at Mineiro."
/>

The story is well known by now: Boca won 2-0. Perhaps as well known as the fact that in September Brazil’s government [banned online betting and its advertising][brasil], with a provisional measure that remains in force while Congress considers it. As a result, Mineiro [lost H2bet’s sponsorship][h2bet] and, after weeks without a main sponsor, [debuted a new one][nuevo], unrelated to betting, in the final itself.

<Figure
	src="news/sudamericana-2026-final.webp"
	alt="2026 Sudamericana final: Mineiro with Torcedor Premiado, Boca with Betsson"
	caption="The final: Mineiro with Torcedor Premiado, Boca with Betsson."
/>

Betting sponsorship in sport, especially in football, is at the center of public debate in Argentina. That left me with some questions. How many clubs are sponsored by betting companies, here and abroad? How did it evolve at home, in the region and in Europe’s main leagues? In Argentina we see several brands in the business: are they the same ones all over the world, or have many others sprung up? I didn’t find much information about it, but I did come across [Football Kit Archive](https://www.footballkitarchive.com), a website that works as a collaborative database of football shirts. It isn’t infallible, but it is quite complete.

I’ve already said I’m not much of a football person. Something else I’m not is a journalist. But I am a programmer, so I started downloading from that site the shirts of the top two divisions in {v.countries} countries (those of South America, Europe’s main leagues, Mexico and the United States), from {v.from} to {v.to}.

I downloaded thousands of shirts, one for each combination of club, league and season, favoring the home kit. As I said, the source isn’t infallible: many shirts belonged to clubs that had not played in the competition they were listed under. For those cases I used another site, [Transfermarkt](https://www.transfermarkt.com), where I got the participating teams for each league and season. Crossing both sources, I dropped the shirts of clubs that, according to Transfermarkt, had not played that season. In the end I was left with almost 16,000.

<SeasonCheck />

The result isn’t perfect. I got the shirt for 9 out of 10 teams listed as participants, and three out of four competitions are complete. Also, for some seasons, mostly the early years in South America, Transfermarkt has no list, so there, for lack of an alternative, I kept what Football Kit Archive had.

With the images collected, a program located the logos with OWLv2 (a vision model that detects objects from a text description) and read their text using OCR to identify the sponsors. I then reviewed and corrected a number of them by hand, and many others with the help of generative AI.

<KitAnatomy />

<BoxSizes />

As the chart above shows, the vast majority of the logos identified as sponsors (that is, not makers' brands or club crests) are much wider than they are tall: they are horizontal logos. Sponsors placed diagonally or vertically are underrepresented.

To improve that, I decided to rotate the images of all the shirts by 90º and 270º and process them again, to better identify the brands laid out vertically.

<BoxSizes variant="second" />

The change is plain to see. Of the sponsors the first pass identified, 19 out of 20 were horizontal logos. For their part, of the new ones identified in the second run, almost half (49%) are vertical. They were brands the program had right in front of it and originally “couldn't read”. While 186 boxes is not a huge number, it is a considerable advantage: that is almost 200 more logos, and 17 of the 45 brands that showed up in this pass are completely new.

Finally, working side by side with Claude Code, we classified close to 4,000 brands into almost 30 industries. Some mistakes have surely slipped into that classification, but with this much data it seems a reasonable margin to accept.

Almost all the downloaded photos ({v.home}) show the home shirt from the front, so brands on the back, the shorts or other garments do not appear in the analysis. That is the case, for example, of [Sportsbet on the back][sportsbet] of Gimnasia y Esgrima La Plata’s 2025 shirt.

<FigurePair
items={[
{
src: 'news/gimnasia-frente.webp',
href: 'https://www.footballkitarchive.com/gimnasia-y-esgrima-la-plata-2025-home-kit-344163/',
alt: 'Front of the 2025 Gimnasia y Esgrima La Plata shirt, with RapiCuotas on the chest',
caption: 'The front of the 2025 Gimnasia y Esgrima La Plata shirt, obtained from Football Kit Archive: Sportsbet does not appear.'
},
{
src: 'news/gimnasia-sportsbet.webp',
href: 'https://www.instagram.com/p/DMBVCpvvcTk/',
alt: 'Back of the Gimnasia y Esgrima La Plata shirt with Sportsbet below the number',
caption: 'Sportsbet shows up on the back of that same shirt. Taken from the official Instagram account of Gimnasia y Esgrima La Plata.'
}
]}
/>

With those caveats in place, here are some of the first things I found when analyzing the data.

### Not a local phenomenon

Betting companies spread across almost every league and division analyzed: they appeared at least once in {v.betCountries} of the {v.countries} countries. In Brazil, during {v.brazilSeason} and before the government [banned betting and its advertising](https://www.lanacion.com.ar/el-mundo/lula-prohibio-las-apuestas-online-a-dias-de-las-elecciones-y-genero-el-rechazo-de-los-clubes-nid26092026/), {v.brazilBet} of the {v.brazilKits} top-flight clubs wore them. The peak we found in our analysis was {v.brazilPeak} shirts in {v.brazilPeakYear} in the top flight, and {v.brazilSecondPeak} in the second tier during {v.brazilSecondPeakYear}.

<BrazilShirts />

In other countries, regulation is already reflected on the shirts.

<Regulations />

<KitAnalysis />

<CountriesWithout />

### The numbers that hit hard

<StatTiles />

<BrandRanking />

<BrandExplorer />

### The fastest-growing industry

In {v.from} online betting was on {v.start} of shirts. In {v.to} it is on **{v.end}**, first among all industries. In {v.from} it appeared in {v.leaguesFirst} league; in {v.to}, in {v.leaguesLast}.

<IndustryTrend />

<Scenarios />

### Far more than shirts

This is just one of many ways in.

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
<Card title="Clubs">

In Spain they cannot appear on the shirt, but even so the betting company OlyBet signed as a partner outside the country with [Betis][betis] and [Osasuna][osasuna]. That is why it does not appear in the database of analyzed shirts.

</Card>
</Cards>

And there is no doubt that one of the most talked-about recent cases was not a shirt, but [an ad that recreated Maradona with artificial intelligence in the middle of the 2026 World Cup][maradona]. Setting aside the [blunder by TyC Sports, which mistakenly aired another spot from the same campaign][blooper], prepared in case Argentina’s national team was knocked out of the World Cup, the criticism was aimed at using the image of a popular sporting figure, who is no longer with us, to promote a platform that in a way works against the sport itself.

<!-- Sources. For the hover preview of a link, add its URL to ../previews.ts -->

[final]: https://www.tycsports.com/copa-sudamericana/conmebol-copa-sudamericana-2026-atletico-mineiro-vs-boca-juniors-final-id772262.html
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
[blooper]: https://www.infocielo.com/tendencias/tyc-sports-emitio-por-error-un-spot-con-la-voz-de-maradona-lamentando-la-eliminacion-de-argentina
