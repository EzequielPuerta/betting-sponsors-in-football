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
    text: 'His image and voice were recreated with artificial intelligence for advertising purposes.'
  s1:
    text: 'Amid strong criticism, it emerged that his family had authorized it.'
  final:
    kicker: 'How far betting companies reach'
    text: 'What happens in everyday football?'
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
    impact: 'Betting sponsor impact'
  round:
    short: 'MD'
    long: 'Matchday'
  matchCount:
    one: '{n} match'
    many: '{n} matches'
  avgIndex: 'Average index'
  avgIndexRound: 'Average index of the matchday'
  seasonAverage: 'Season average: {value}'
impactLabel:
  none: 'None'
  one: 'One of the two'
  both: 'Both'
pickLabel:
  rest: 'Rest'
  picked: 'Picked'
match:
  tooltipTitle: 'Matchday {round} · {date}, {time}'
  meta: 'Matchday {round} · {date}'
  index: 'index {value}'
results:
  method: "How each match's index is calculated"
  kicker: 'Your result'
  headline: 'Betting companies appeared on the shirts in **{withBet} of your {max} matches**'
  sightings: 'Across the two teams in each match, **{sightings} {brandWord}** appeared in total, from **{brands} {companyWord}** ({names}).'
  brandOne: 'brand'
  brandMany: 'brands'
  companyOne: 'distinct company'
  companyMany: 'distinct companies'
  noBet: 'None of the shirts worn by the teams in your matches carried a betting company.'
  closing: 'Were you lucky or unlucky? To find out, we have to look at all {total} matches, not just {max}.'
  average:
    kicker: 'Average index of your matches'
  incomplete:
    title: 'You still have matches to pick'
    text: 'You picked {picked} of {max}. Go back to the chart or let chance fill in the rest.'
    button: 'Complete at random'
  index:
    col: 'Index'
    none: 'Neither team has a betting company on its shirt'
    one: 'Only one of the two teams has one'
    both: 'Both teams have one'
    note: 'In any area visible on the front of the shirt: chest, upper chest, collar, sleeve or lower part.'
  when:
    col: 'When…'
kit:
  none: 'No sponsors detected'
impact:
  stat:
    total: 'matches in the first stage'
    atLeastOne: 'with at least one team sponsored by a betting company'
    both: 'with both teams sponsored by a betting company'
    average: 'average index over the whole season'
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
# How names coming from the data are shown (the key is the value as it is in the json)
industry:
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
region:
  'pecho': 'chest'
  'pecho_superior': 'upper chest'
  'cuello': 'collar'
  'manga': 'sleeve'
  'parte_baja': 'lower part'
---

<script>
	import Impact from '../components/impact/Impact.svelte';
	import Maradona from '../components/maradona/Maradona.svelte';
	import Mark from '../components/story/Mark.svelte';
	import Note from '../components/story/Note.svelte';
	import Pick from '../components/pick/Pick.svelte';
	import PickFeedback from '../components/pick/PickFeedback.svelte';
	import PickList from '../components/pick/PickList.svelte';
	import Results from '../components/result/Results.svelte';
	import SeasonStats from '../components/impact/SeasonStats.svelte';
	import Step from '../components/story/Step.svelte';
	import TextBlock from '$lib/components/TextBlock.svelte';

	let { v } = $props();
</script>

<Maradona />

<TextBlock>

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

<Step view="pick" height={3}>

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

Now we color each match by its **online betting sponsor index**: <Mark color="none">0</Mark> if neither team has one on its shirt, <Mark color="one">{v.half}</Mark> if one does and <Mark color="both">1</Mark> if both do.

</Step>

<Step view="impact">

In <Mark color="none">{v.none} matches ({v.nonePct})</Mark> neither team had a betting company on the chest, the sleeve or any other visible area of the shirt. In <Mark color="one">{v.one} ({v.onePct})</Mark> one team did, and in <Mark color="both">{v.both} ({v.bothPct})</Mark>, both did.

</Step>

<Step view="impact" height={1.5}>

In more than half of the first-stage matches (**{v.atLeastOnePct}**) you would have seen a betting company on at least one shirt.

<SeasonStats />

</Step>

<Step view="bars">

If we group the matches of each matchday, the question is how much each type weighs. Each bar is a matchday and each color is the number of matches at that level.

</Step>

<Step view="line">

{#if v.flat}

We averaged the index of each matchday and the line came out **perfectly flat**: {v.average} across all {v.rounds} matchdays.

<Note>

It's no coincidence: every team plays once per matchday, and {v.betTeams} of {v.teams} teams wear a betting company on their shirt.

</Note>

{:else}

We averaged the index of each matchday. The line barely moved, between **{v.min}** and **{v.max}**.

{/if}

</Step>

{#if v.flat}

<Step view="line" height={1.4}>

#### Why is it always the same?

1. Each team plays **just one match per matchday**: {v.teams} shirts spread across {v.perRound} matches.
2. A match's index is **(a + b) ÷ 2**, where _a_ and _b_ are 1 if that team has a betting company and 0 if not.
3. Adding up the {v.perRound} matches, each team counts exactly once: the sum is {v.betTeams} ÷ 2, and the average is {v.betTeams} ÷ 2 ÷ {v.perRound} = **{v.betTeams} ÷ {v.teams} = {v.ratio}**.

<Note>

Each matchday's average is the share of teams with a betting company. The fixture decides who plays whom, but it can't change that.

</Note>

</Step>

{/if}

<Step view="clubs" height={1.2}>

Behind that number are **{v.betTeams} of {v.teams} clubs** with a betting company on their shirt: {v.betTeamNames}.

</Step>

<Step view="clubs" height={1.2}>

{#if v.allChest}

All {v.betBrands} brands are on the **chest**. In the shirts we analyzed, no betting company appears on the upper chest, the collar, the sleeve or the lower part.

{:else}

{v.chestBrands} of the {v.betBrands} brands are on the **chest**. The other {v.otherBrands} appear in another area of the shirt ({v.otherWhere}).

{/if}

</Step>

<Step view="industries" height={1.4}>

If we look only at each club's main sponsor, betting companies are the **{v.rank} industry**: {v.betClubs} of {v.teams} clubs ({v.betClubsPct}). {v.overtaken}

<Note>

Since no betting company appears outside the chest, this chart leaves none out.

</Note>

</Step>

</Impact>
