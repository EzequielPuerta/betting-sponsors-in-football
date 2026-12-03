---
# Labels of the components (buttons, charts, cards, video). The running text goes below.
# Braces hold what each component fills in. Where there is formatting, **bold** works.
maradona:
  aria: 'The Maradona ad'
  # captions over the video, in order: t* while it plays by itself, s* driven by scroll
  t0:
    kicker: 'BetWarrior ad'
    text: 'In the middle of the 2026 World Cup, a betting company launched this ad in Argentina...'
  t1:
    text: '...amid the debate over growing gambling addiction.'
  t2:
    text: "The voice sounds like Diego Maradona's,"
  t3:
    text: 'who died in November 2020.'
  s0:
    kicker: 'Hold on a second'
    text: 'His image and voice were recreated with artificial intelligence.'
  s1:
    text: 'Amid the public criticism, it emerged that his family had authorized it.'
  final:
    kicker: 'How far betting companies reach'
    text: 'What happens in Argentine football?'
  scrollHint: 'Keep scrolling ↓'
  soundOn: 'Turn sound on'
  soundOff: 'Mute'
  youtube: 'Watch the video on YouTube'
  skip: 'Skip video'
pick:
  feedback:
    none: "You haven't picked any yet. Click on any dot."
    partialOne: 'You picked {home} {homeGoals}–{awayGoals} {away}. 1 to go.'
    partialMany: 'You picked {home} {homeGoals}–{awayGoals} {away}. {missing} to go.'
    doneOne: 'Done: {goals} goals across {rounds} matchday. Keep scrolling.'
    doneMany: 'Done: {goals} goals across {rounds} matchdays. Keep scrolling.'
  hint:
    picked: 'Picked · tap to remove'
    max: "You've already picked all you can"
    pick: 'Tap to pick it'
  list:
    remove: 'Remove this match'
    empty: '{n} · not picked'
    random: 'Pick at random'
    clear: 'Clear'
gate:
  one: '1 match left to continue. Pick them with a click, or use “Pick at random”.'
  many: '{missing} matches left to continue. Pick them with a click, or use “Pick at random”.'
chart:
  matchday: 'Matchday'
  kickoff: 'Kickoff time'
  goals: 'Goals'
  matches: 'Matches'
  legend:
    impact: 'Betting sponsor presence'
  round:
    short: 'MD'
    long: 'Matchday'
  matchCount:
    one: '{n} match'
    many: '{n} matches'
impactLabel:
  none: 'None'
  one: 'One of the two'
  both: 'Both'
# short legend labels for phones
impactLabelShort:
  none: 'None'
  one: 'One'
  both: 'Two'
pickLabel:
  rest: 'Rest'
  picked: 'Picked'
match:
  tooltipTitle: 'Matchday {round} · {date}, {time}'
  meta: 'Matchday {round} · {date}'
  presence:
    none: 'no betting'
    one: 'one of the two'
    both: 'both'
results:
  kicker: 'Your result'
  headline: 'Betting companies appeared on the shirts in **{withBet} of your {max} matches**'
  sightings: 'Across the two teams in each match, **{sightings} {brandWord}** appeared in total, from **{brands} {companyWord}** ({names}).'
  brandOne: 'brand'
  brandMany: 'brands'
  companyOne: 'distinct company'
  companyMany: 'distinct companies'
  noBet: 'None of the shirts worn by the teams in your matches carried a betting company.'
  closing: 'These are just {max} matches. Is it the same in the rest? To find out, we need to look at all {total}.'
  incomplete:
    title: 'You still have matches to pick'
    text: 'You picked {picked} of {max}. Go back to the chart or let chance fill in the rest.'
    button: 'Complete at random'
kit:
  none: 'No sponsors detected'
impact:
  stat:
    total: 'matches in the first stage'
    atLeastOne: 'with at least one team sponsored by a betting company'
    both: 'with both teams sponsored by a betting company'
    probability: 'chance of seeing a betting company when watching a match'
  # note shown next to PokerStars in the paragraph about the pioneers
  pokerstars: 'which started with poker, added casino games and finally online betting'
  # how the position of the betting industry is named: "the second-largest industry"
  ranks:
    r1: 'largest'
    r2: 'second-largest'
    r3: 'third-largest'
    r4: 'fourth-largest'
    r5: 'fifth-largest'
    other: '{n}th-largest'
  overtaken: '{industry} edges them out, with {clubs}.'
wheel:
  aria: "Industry of each club's main sponsor"
  center: 'Main sponsor'
  clubs: '{n} clubs'
  noSponsor: 'No sponsor'
  industry: 'Industry'
  bet: 'Betting company'
heatmap:
  aria: "Industries of each club's sponsors, with betting companies highlighted"
  industry: 'Industry'
  sponsor: 'Brand'
  bet: 'Betting company'
  kind:
    bet: 'Betting company'
    other: 'Another industry'
    empty: 'No brand'
# How names coming from the data are shown (the key is the value as it is in the json)
industry:
  'Consumo masivo': 'Consumer goods'
  'Finanzas': 'Finance'
  'Apuestas': 'Betting'
  'Alimentos y bebidas': 'Food and beverages'
  'Construcción': 'Construction'
  'Gubernamental': 'Government'
  'Organismos y gremios': 'Agencies and unions'
  'Química y plásticos': 'Chemicals and plastics'
  'Retail y e-commerce': 'Retail and e-commerce'
  'Salud': 'Health'
  'Servicios': 'Services'
  'Sin sponsor': 'No sponsor'
  'Otros': 'Others'
  'Apuestas Online': 'Online betting'
  'Aseguradoras': 'Insurance'
  'Automotriz': 'Automotive'
  'Educación': 'Education'
  'Electrodomésticos': 'Home appliances'
  'Energía': 'Energy'
  'Indumentaria y textil': 'Apparel and textiles'
  'Maquinaria y equipos': 'Machinery and equipment'
  'Minería y metales': 'Mining and metals'
  'Prensa': 'Media'
  'Tecnología': 'Technology'
  'Telecomunicaciones': 'Telecommunications'
  'Transporte y logística': 'Transport and logistics'
  'Turismo': 'Tourism'
region:
  'pecho': 'chest'
  'pecho_superior': 'upper chest'
  'cuello': 'collar'
  'manga': 'sleeve'
  'parte_baja': 'lower part'
evolution:
  unitFiltered: 'Each thumbnail is a shirt. Above each year, how many carry what you picked out of the total. Tap one to see it.'
  stats:
    ofAll: 'of all shirts'
    ofTeam: 'of {team} shirts'
    ofCategory: 'of those carrying something from {category}'
    count: '{n} of {total}'
  search:
    clear: 'Clear selection'
    empty: 'No results'
  team:
    label: 'Team'
    all: 'All'
    unit: '{team} shirts, year by year, with the brands detected. Tap one to see it.'
    noBrands: 'no brands'
    noKit: 'no shirt'
  filter:
    label: 'Industry or brand'
    all: 'Betting companies (original view)'
    categories: 'Industries'
    brands: 'Brands'
    rest: 'Everything else'
  title: 'Top-flight shirts, year by year'
  unit: 'Each thumbnail is a shirt. Above each year, how many carry a betting company out of the total. Tap one to see it.'
  legend:
    online: 'Online betting'
    traditional: 'Traditional gambling (bingo halls, casinos, lotteries)'
    none: 'No betting company'
  badge:
    online: 'online'
    traditional: 'traditional'
  open: '{team}, {year}: see the shirt'
  prev: 'Previous shirt'
  next: 'Next shirt'
  close: 'Close'
  position: '{n} of {total}'
  noBrands: 'No brands were detected on this shirt.'
  maker: 'kit maker'
---

<script>
	import KitEvolution from '../charts/evolution/KitEvolution.svelte';
	import Impact from '../components/impact/Impact.svelte';
	import Maradona from '../components/maradona/Maradona.svelte';
	import HeatmapMark from '../components/story/HeatmapMark.svelte';
	import Mark from '../components/story/Mark.svelte';
	import Pick from '../components/pick/Pick.svelte';
	import PickFeedback from '../components/pick/PickFeedback.svelte';
	import PickList from '../components/pick/PickList.svelte';
	import Results from '../components/result/Results.svelte';
	import SeasonStats from '../components/impact/SeasonStats.svelte';
	import Step from '$lib/components/scrolly/Step.svelte';
	import TextBlock from '$lib/components/TextBlock.svelte';

	let { v } = $props();
</script>

<Maradona />

<TextBlock roomy>

When you watch a Liga Profesional match, how many times do you see a betting company's logo on the shirts?

Before you answer, let's try it with real matches: the {v.total} played in the first stage of the latest tournament.

</TextBlock>

<!-- first scrolly: the reader picks matches. Each <Step> is one step; `view` is the state of the chart -->
<Pick>

<Step view="overview" refresh>

The first stage of the Liga Profesional's Clausura tournament produced **{v.total} matches** over {v.rounds} matchdays.

</Step>

<Step view="overview">

Each dot is one of those matches. We place it by the **matchday** and the **kickoff time**.

</Step>

<Step view="overview">

Size shows **goals**: the smaller dots are low-scoring matches, the bigger ones high-scoring.

</Step>

<Step view="pick" height={1.2}>

Now it's your turn. Pick **{v.maxPicks} matches at random** by clicking on <Mark color="rest">any dot</Mark>.

<PickFeedback />

<PickList />

</Step>

</Pick>

<Results />

<!-- second scrolly: the whole season -->
<Impact>

<Step view="all" refresh>

Back to the full chart, with all **{v.total} matches**. Yours are marked in the color of your selection.

</Step>

<Step view="impact">

Now we color each match by the presence of any online betting sponsor: <Mark color="none" label="grayish-blue dot" /> if neither team has one on the shirt, <Mark color="one" label="orange dot" /> if one of them has it and <Mark color="both" label="red dot" /> if both do.

</Step>

<Step view="impact">

In <Mark color="none">{v.none} matches ({v.nonePct})</Mark> neither team had a betting company on the chest, the sleeve or any other visible area of the shirt. In <Mark color="one">{v.one} ({v.onePct})</Mark> one team did, and in <Mark color="both">{v.both} ({v.bothPct})</Mark>, both did.

</Step>

<Step view="bars" height={1.5}>

In more than half of the first-stage matches you would have seen a betting company on at least one shirt.

<SeasonStats />

</Step>

<Step view="clubs" height={1.2}>

**{v.chestTeams} of {v.teams} clubs** ({v.chestTeamsPct}) wear a betting company on the **chest**, the most expensive and most exposed part of the kit: {v.chestTeamNames}.

</Step>

<Step view="industries" height={1.4}>

If we look only at each club's main sponsor, betting companies are the **{v.rank} industry**: {v.betClubs} of {v.teams} clubs ({v.betClubsPct}). {v.overtaken}

</Step>

<Step view="clubsOther" height={1.2}>

But betting companies are not only on the chest. Another {v.otherTeams} clubs place their smaller logos elsewhere: {v.otherWhere}.

</Step>

<Step view="heatmap" height={1.4}>

In this grid, every brand on the front of each club's shirt is grouped by industry. In <HeatmapMark kind="bet">orange</HeatmapMark>, betting companies; in <HeatmapMark kind="finance">blue</HeatmapMark>, finance; in <HeatmapMark kind="other">gray</HeatmapMark>, the rest.

</Step>

<Step view="heatmapBet" height={1.2}>

With the upper-chest brands of {v.otherNames}, betting companies rise to **{v.betTeams} clubs ({v.betTeamsPct})**.

</Step>

<Step view="heatmapFinance" height={1.2}>

Finance, which used to beat them by a small margin, falls to **second place**, with {v.financeClubs} clubs ({v.financePct}). With every brand on the front, betting becomes the **{v.allRank} industry**.

</Step>

</Impact>

<TextBlock>

### How they got onto the shirt

What we see in {v.historyTo} did not happen overnight. Let’s look at the {v.historyKits} top-flight shirts, from {v.historyFrom} to {v.historyTo}.

Before online betting companies, some shirts already carried **traditional betting**: bingo halls, casinos and lotteries. They appeared between {v.traditionalFirst} and {v.traditionalLast}, never on more than {v.maxTraditional} shirts a year, and were not seen again after that.

**Online betting** first peeked out between {v.pioneerFirst} and {v.pioneerLast}, with {v.pioneers}. It came back in {v.comeback}, on {v.comebackCount} shirts, and as we already saw, by {v.historyTo} it had reached **{v.lastCount} of {v.lastTotal}**.

</TextBlock>

<KitEvolution />

<TextBlock>

Every shirt is advertising that is seen at the stadium, on TV and on the street. On the other side are the people who receive waves of messages tied to the industry, especially teenagers.

</TextBlock>
