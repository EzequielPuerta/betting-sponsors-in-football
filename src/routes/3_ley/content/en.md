<script>
	import Card from '$lib/components/Card.svelte';
	import Cards from '$lib/components/Cards.svelte';
	import Stat from '$lib/components/Stat.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Event from '../components/Event.svelte';
	import Timeline from '../components/Timeline.svelte';

	let { v } = $props();
</script>

### Before the law, the problem

The door opens early. According to UNICEF, children start betting [at around 13, boys above all, through digital wallets][unicef], and most bets are on sports, football in particular.

<Stats>
<Stat value="26.2%">

of secondary students [bet money in the previous year][iprofesional] (Sedronar, 2025)

</Stat>
<Stat value="20.5%">

[bet online][iprofesional] over that same period

</Stat>
<Stat value="35% and 18%">

of boys and of girls [bet during the year][iprofesional]

</Stat>
<Stat value="1 in 4">

adolescents [say they have bet at some point][unicef] (UNICEF, 2025)

</Stat>
<Stat value="6 in 10">

children [know someone who has bet][unicef] online

</Stat>
<Stat value="396">

[calls to helpline 141 about compulsive gambling][iprofesional] in 2025; in 2023 there had been 88

</Stat>
</Stats>

It is not only money. Garrahan Hospital warns that gambling addiction in children and teenagers can bring [anxiety, depression, isolation, trouble sleeping and at school, debt and, in severe cases, suicidal thoughts][garrahan].

> If you or someone close needs help in Argentina, [Sedronar's helpline 141][iprofesional] is free, anonymous and open all year.

### The law

On 26 November 2026, the Senate unanimously passed into law the bill on gambling addiction prevention and online betting regulation. It made it at the wire: had it not been taken up before 30 November, [it would have lapsed][caducidad] and the process would have started over.

### Two years of waiting, in order

<Timeline>

<Event date="27 November 2024" title="The lower house passes it">

The Chamber of Deputies approves the bill with [around 140 votes in favor, 36 against and 59 abstentions][diputados]. The 54-article text was backed by [Coalición Cívica, Unión por la Patria, the left and part of the Radical party][chequeado]. Among other things, it bans betting advertising and sponsorship, sportswear included.

</Event>

<Event date="7 October 2025" title="The Church first appeals to the Senate">

The Argentine Bishops' Conference writes to the Senate president, Victoria Villarruel, to [ask for urgent treatment][carta2025]: “Gambling addiction is an attack on life”.

</Event>

<Event date="May 2026" title="The Government files its own bill">

The Executive sends the Senate [a different initiative][gobierno], focused on blocking and punishing illegal sites and leaving legal ones under provincial control. The lower-house bill still waits: the committees [were never called to report it][caducidad].

</Event>

<Event date="5 November 2026" title="“Get your act together”">

Days before the Pope's visit, the head of the bishops, Marcelo Colombo, [tells the senators][colombo] to get their act together and not let the bill die.

</Event>

<Event date="8 to 11 November 2026" title="Leo XIV visits Argentina" highlight>

The Pope travels to [Buenos Aires, Córdoba and Luján][visita]. We found no sign that he spoke about betting, but a line from his first message in the country would return two weeks later.

</Event>

<Event date="23 November" title="“Do not let this bill die”" highlight>

The bishops publish an open letter to the senators that [takes up that line of the Pope's][carta2026], roughly “life is a breath… but good endures”, to ask for a vote before the bill lapses.

</Event>

<Event date="24 November" title="The Government holds its course">

The presidential office lets it be known that [the Church's appeal will not change its timetable][postura]. It wants amendments, which would send the bill back to the lower house.

</Event>

<Event date="25 November" title="A last-minute deal">

The joint committees, with [14 bills on the table][chequeado], [fail to agree on a report][plenario]. With the Church present and over 20,000 signatures in support, the ruling party and Peronists [agree to vote the lower-house text unchanged][acuerdo] and to handle the Government's amendments separately.

</Event>

<Event date="26 November" title="It's law: 72 votes to 0" highlight>

The Senate [passes the lower-house text after the Church's strong appeal][sancion]. Senator Patricia Bullrich suggests calling it the “Leo XIV law”.

</Event>

</Timeline>

### What changes

<Cards>
<Card title="Advertising and sponsorship">

[Advertising, sponsorship and welcome bonuses are banned][sancion], including teams, athletes, stadiums and sportswear.

</Card>
<Card title="Minors">

Platforms must [verify identity and age with biometric data][contenido] against the national registry.

</Card>
<Card title="Payments">

Only [debit cards and wallets with their own funds][contenido]: no credit cards.

</Card>
<Card title="Self-exclusion">

A [National Self-Exclusion Registry][contenido] is created for those who want out.

</Card>
<Card title="Illegal operators">

Operating without a license carries [three to eight years in prison][contenido], plus fines.

</Card>
<Card title="Licensed sites">

They must use the [.bet.ar domain and keep an office and servers in the country][chequeado].

</Card>
<Card title="Schools">

There will be [mandatory awareness days][chequeado] and financial education in classrooms.

</Card>
<Card title="What is left">

The Executive has to promulgate it and [issue its regulations within 120 days][contenido].

</Card>
</Cards>

In the top flight we went through, **{v.betTeams} of {v.teams} clubs** wear a betting company on their shirt. The law bans that sponsorship: how and when it disappears from the shirts is what to watch from now on.

<!-- Sources. For the hover preview of a link, add its URL to ../previews.ts -->

[diputados]: https://www.infobae.com/politica/2024/11/27/camara-de-diputados-en-vivo-comenzo-la-sesion-por-las-modificaciones-a-la-ley-de-ludopatia-y-juego-online/
[carta2025]: https://pastoralsocial.org.ar/2025/10/07/los-gobiernos-no-pueden-ser-complices-de-la-ludopatia-carta-del-episcopado-al-senado/
[gobierno]: https://chequeado.com/el-explicador/ludopatia-el-gobierno-presento-un-proyecto-propio-y-reavivo-el-debate-por-las-apuestas-online-en-menores/
[chequeado]: https://chequeado.com/el-explicador/apuestas-online-que-dice-el-proyecto-de-ley-de-ludopatia-y-por-que-la-iglesia-pidio-al-congreso-no-dejarlo-caer/
[caducidad]: https://www.diariojornada.com.ar/427131/politica/la_ley_de_ludopatia_sigue_cajoneada_y_al_borde_de_caducar
[visita]: https://www.vaticannews.va/es/papa/news/2026-11/leon-xiv-ya-esta-en-argentina-segunda-etapa-viaje-apostolico.html
[carta2026]: https://www.infobae.com/politica/2026/11/23/con-una-frase-del-papa-leon-xiv-la-iglesia-reclamo-al-senado-que-apruebe-la-ley-contra-la-ludopatia-no-dejen-morir-este-proyecto/
[postura]: https://www.perfil.com/politica/ley-contra-la-ludopatia-el-senado-define-el-dictamen-con-cambios-y-el-gobierno-sostiene-su-estrategia-pese-al-reclamo-de-la-iglesia-aa8gC7u1TdVP
[plenario]: https://www.parlamentario.com/2026/11/25/ludopatia-el-senado-avanzara-con-el-proyecto-aprobado-en-diputados-y-se-sumara-otro-proyecto-del-oficialismo/
[acuerdo]: https://www.lanacion.com.ar/politica/tras-la-presion-de-la-iglesia-oficialismo-y-oposicion-acordaron-avanzar-con-la-ley-contra-la-nid25112026/
[sancion]: https://www.lanacion.com.ar/politica/el-senado-se-apresta-a-aprobar-la-ley-de-ludopatia-tras-un-fuerte-reclamo-de-la-iglesia-nid26112026/
[contenido]: https://www.parlamentario.com/2026/11/26/el-senado-convirtio-en-ley-el-proyecto-de-prevencion-de-la-ludopatia-y-regulacion-de-las-apuestas-online/
[colombo]: https://pastoralsocial.org.ar/2026/11/05/monsenor-colombo-dejar-morir-la-ley-de-ludopatia-es-ser-parte-de-la-muerte-silenciosa-de-tantos-jovenes/
[iprofesional]: https://www.iprofesional.com/actualidad/470070-contundentes-datos-que-muestran-por-que-ludopatia-ya-es-un-flagelo-en-argentina
[unicef]: https://www.unicef.org/argentina/apuestas-online-salud-mental
[garrahan]: https://www.portalgarrahan.org.ar/material/ludopatia-infanto-juvenil-una-adiccion-compleja/
