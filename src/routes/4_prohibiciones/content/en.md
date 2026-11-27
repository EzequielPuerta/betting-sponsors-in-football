---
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
chart:
  noData: 'not enough data'
  division1: 'Top flight'
  division2: 'Second tier'
  unit: '% of each season’s shirts carrying an online betting company'
  front: 'On the body'
  sleeve: 'Sleeve only'
  frontCount: '{n} of {total} on the body'
  sleeveCount: '{n} sleeve only'
  photo: 'Flamengo against Santos, 8 October 2026, with the slogan in the main sponsor’s spot.'
  photoAlt: 'Flamengo shirt reading “Proibir não é proteger”'
rule:
  ban: 'Ban'
  limit: 'Restriction'
  deal: 'Club agreement'
  law: 'Law'
survivors:
  title: 'Still there in 2026'
  none: 'none'
  sleeve: 'sleeve'
explorer:
  country: 'Country'
  search: 'Pick a country'
  clear: 'Clear selection'
  empty: 'No results'
  note: 'Years with fewer than 10 shirts are not drawn.'
---

<script>
	import Step from '$lib/components/scrolly/Step.svelte';
	import TextBlock from '$lib/components/TextBlock.svelte';
	import BanExplorer from '../components/BanExplorer.svelte';
	import BanStory from '../components/BanStory.svelte';
	import LogoCrops from '../components/LogoCrops.svelte';
	import Survivors from '../components/Survivors.svelte';

	let { v } = $props();
</script>

<TextBlock>

### What happened elsewhere

Argentina has just banned betting advertising. Other countries have already tried, with very different rules. We go through them **from the broadest to the most flexible**, to see what happened on shirts and whether the brands found a way to stay.

We count shirts carrying an online betting company, telling apart those with it on the body from those that keep it only on the sleeve. Since the photos show the front, **sleeves are undercounted**.

</TextBlock>

<BanStory>

<Step view="brasil" refresh>

#### Brazil: banning betting itself

The broadest rule: since September 2026 a [provisional measure bans both running and advertising bets][mp]. Congress still has to approve it, and [several clubs have asked the Supreme Court to stop it][justicia].

Our photos predate it: **{v.brazil.bet} of {v.brazil.kits}** in the top flight and **{v.brazil2.bet} of {v.brazil2.kits}** in the second tier.

<Survivors country="Brasil" />

</Step>

<Step view="flamengo">

#### “Banning is not protecting”

The effect was immediate, and so was the response. Some clubs played without a main sponsor, and Flamengo used that spot, which belonged to Betano, [to protest against the Lula government’s measure][flamengo].

</Step>

<Step view="holanda">

#### Netherlands: out of sport

Since July 2025, online operators [cannot sponsor clubs or competitions][holanda].

From a peak of {v.netherlandsBefore.bet} of {v.netherlandsBefore.kits} top-flight shirts to **{v.netherlands.bet} of {v.netherlands.kits}**.

<Survivors country="Holanda" />

</Step>

<Step view="espana">

#### Spain: off the shirt

A 2020 decree says [sponsorship on shirts and sports kit is not allowed][boe]; existing contracts lasted until mid-2021.

In the top flight, from {v.spainBefore.bet} of {v.spainBefore.kits} to **{v.spain.bet} of {v.spain.kits}**, and it has stayed there.

<Survivors country="España" />

</Step>

<Step view="italia">

#### Italy: in disguise

On paper [all advertising is banned, including indirect][italia], and sponsorship since 2019. But the brands came back with a new surname: _.sport_, _.live_, news or results sites.

In 2026 there are **{v.italy.bet} of {v.italy.kits}** in the top flight.

<LogoCrops country="Italia" />

<Survivors country="Italia" />

</Step>

<Step view="belgica">

#### Belgium: news and dailies

Since 2025 [the betting firm cannot go on the front][belgica]. On the back or sleeves [only a small logo without slogan is allowed][belgica2], and in 2028 it leaves professional shirts.

But while the courts have not ruled, the regulator [does not sanction sub-brands that make no reference to gambling][belgica]. On the chest you find _News_, _Daily_ or _Score_.

That is **{v.belgium.bet} of {v.belgium.kits}** top-flight shirts.

<LogoCrops country="Belgica" />

<div class="font-sans text-sm leading-snug text-base-content/60">We have few second-tier shirts ({v.belgium2.kits} in {v.belgium2.year}) and skip years with fewer than 10: read that jump with care.</div>

<Survivors country="Belgica" />

</Step>

<Step view="inglaterra">

#### England: from the front to the sleeve

It is not a law. Premier League clubs [agreed in 2023 to remove them from the front only][premier] from 2026-27: sleeves and training wear are still allowed.

In the top flight it went from {v.englandBefore.bet} of {v.englandBefore.kits} to {v.england.front} on the body and **{v.england.sleeve} on the sleeve**. In the second tier, {v.england2.front} still carry them on the body.

<LogoCrops country="Inglaterra" />

<Survivors country="Inglaterra" />

</Step>

<Step view="argentina">

#### Argentina: what comes next

The law [bans sponsorship, sportswear included][ley]. The starting point is **{v.argentina.bet} of {v.argentina.kits}** top-flight shirts.

<Survivors country="Argentina" />

</Step>

</BanStory>

<TextBlock>

### Does banning work?

On shirts, it depends on how the rule is written and how it is enforced. Where the ban reached sponsorship with no shortcuts, as in Spain and the Netherlands, betting vanished from the photos. Where a door was left open, brands used it: a new surname in Italy and Belgium, the sleeve in England.

That does not tell us whether people bet less: only what shows on the shirt. In Argentina there will be three things to watch: whether the front empties, whether sleeves fill up, and whether the firms come back dressed as media or apps.

### Compare for yourself

All 20 countries we looked at, in their top two divisions.

</TextBlock>

<div class="column -mt-8 pb-10">

<BanExplorer />

</div>

<!-- Fuentes. Para la vista previa de cada link, sumar su URL en ../previews.ts -->

[mp]: https://www.metropoles.com/esportes/brasileirao-retorna-com-clubes-sem-patrocinio-de-bets-nos-uniformes
[justicia]: https://www.lance.com.br/futebol-nacional/por-que-sao-paulo-corinthians-e-atletico-mg-jogaram-com-bets-na-camisa.html
[flamengo]: https://www.cnnbrasil.com.br/esportes/futebol/flamengo/flamengo-protesta-em-camisa-contra-a-mp-das-bets-proibir-nao-e-proteger/
[holanda]: https://www.government.nl/latest/news/2025/06/30/new-justice-and-security-laws-as-of-1-july-2025
[boe]: https://www.boe.es/buscar/doc.php?id=BOE-A-2020-13495
[italia]: https://www.nss-sports.com/en/long-form/47031/how-italian-football-circumvents-the-betting-advertising-ban
[belgica]: https://gamingcommission.be/en/rd-advertising
[belgica2]: https://powerplay.be/belgian-ban-on-gambling-advertising-in-the-sports-sector/
[premier]: https://bettorsinsider.com/soccer/2026/08/18/premier-league-shirt-sponsorships-transform-this-season-as-20-year-gambling-sponsor-era-ends-under-new-uk-ban/
[ley]: https://www.parlamentario.com/2026/11/26/el-senado-convirtio-en-ley-el-proyecto-de-prevencion-de-la-ludopatia-y-regulacion-de-las-apuestas-online/
