<script>
	import Card from '$lib/components/Card.svelte';
	import Capture from '../components/Capture.svelte';
	import Cards from '$lib/components/Cards.svelte';
	import Stat from '$lib/components/Stat.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Event from '../components/Event.svelte';
	import Help from '../components/Help.svelte';
	import Timeline from '../components/Timeline.svelte';

	let { v } = $props();
</script>

### El contexto actual

La puerta de entrada se abre temprano. Según UNICEF, los chicos empiezan a apostar [alrededor de los 13 años, sobre todo los varones, a través de las billeteras virtuales][unicef], y la mayor parte de las apuestas son deportivas, especialmente en el fútbol.

<Stats>
<Stat value="26,2 %">

de los estudiantes secundarios [apostó dinero en el último año][iprofesional] (Sedronar, 2025)

</Stat>
<Stat value="20,5 %">

[apostó online][iprofesional] en ese mismo período

</Stat>
<Stat value="35 % y 18 %">

de varones y de mujeres [apostaron en el año][iprofesional]

</Stat>
<Stat value="1 de cada 4">

adolescentes [dice haber apostado alguna vez][unicef] (UNICEF, 2025)

</Stat>
<Stat value="6 de cada 10">

chicos [conocen a alguien que apostó][unicef] de manera virtual

</Stat>
<Stat value="396">

[consultas a la Línea 141 por juego compulsivo][iprofesional] en 2025; en 2023 habían sido 88

</Stat>
</Stats>

El problema no termina en la adolescencia. La psicóloga Débora Blanca, especialista en ludopatía, cuenta que [atiende pacientes de 18, 19 y 20 años que empezaron a apostar a los 15 o 16][blanca]. Una de las señales de la adicción es justamente la plata: falta, y cuando las pérdidas se acumulan llegan los préstamos y las deudas. Mientras tanto, el endeudamiento creció en todo el país. Según el Banco Central, a fines de 2025 había [6,7 millones de personas con créditos de empresas fintech, 2 millones más que un año antes][bcraInclusion], por montos chicos: en promedio, un 10 % de lo que se debe a un banco. Y cuesta cada vez más pagarlos: en febrero de 2026, [el 26,2 % del dinero prestado por las fintech estaba en mora][bcraMora], 6,6 puntos más que seis meses antes.

Las deudas también alcanzan a los chicos. En una encuesta de Cruz Roja Argentina, [el 12 % de los adolescentes que habían apostado dijo haber quedado endeudado][cruzroja], es decir, como señaló la analista María Migliore en Infobae, cerca de [uno de cada ocho][deudaOcho]. Blanca también describe que [piden prestado a amigos y familiares, y a veces a prestamistas que los contactan por redes sociales][blanca].

El Hospital Garrahan enumera [otras señales de que un chico o adolescente puede estar sufriendo adicción al juego][garrahan]: pide plata todo el tiempo sin explicar para qué, se muestra ansioso o irritable, tiene depresión, se aísla, duerme mal, rinde menos en la escuela y puede tener ideas suicidas. El psiquiatra Federico Pavlovsky conecta ese malestar con las deudas: [“Estamos viendo chicos que presentan síntomas de ansiedad, con síntomas depresivos, con ideas suicidas, muchas veces porque endeudan a la familia y están muy preocupados y avergonzados”][pavlovsky].

En paralelo, en la Argentina ocurre otro flagelo. Desde 2022 el suicidio es [la principal causa de muerte entre los 15 y los 24 años][suicidio], y en 2024 pasó a serlo también entre los 25 y los 34. Claramente esto tiene muchas causas, y si bien no podemos relacionar esas muertes directamente con las apuestas, el riesgo de todos modos está documentado.

La Organización Mundial de la Salud advierte que [el juego puede aumentar las enfermedades mentales y el suicidio][oms], y cita un estudio sueco en el que las personas con trastorno por juego tenían 15 veces más probabilidades de morir de esa manera que la población general.

<Cards>
<Help kicker="Juego y consumos" number="141" title="Línea de Sedronar">

Si vos o alguien cercano necesita ayuda, es [gratuita, anónima y atiende todo el año][iprofesional].

</Help>
<Help kicker="Crisis o ideas de suicidio" number="135" title="Centro de Asistencia al Suicida">

[Gratis desde CABA y el Gran Buenos Aires][suicidio]. Desde todo el país, <span class="whitespace-nowrap">**[(011) 5275-1135](tel:+541152751135)**</span>. También podés llamar al Hospital Bonaparte, <span class="whitespace-nowrap">**[0800-999-0091](tel:08009990091)**</span>, las 24 horas.

</Help>
</Cards>

### Las apuestas dentro de la cancha

Como si fuera poco, el daño no termina en quien apuesta. Cuando hay plata en juego según lo que pasa durante un partido, los deportistas quedan en el medio y algunos hasta reciben amenazas.

En noviembre de 2026, el tenista argentino Juan Manuel La Serna, de 22 años, mostró [los mensajes que le mandó un apostador][serna] en el Challenger de Florianópolis. Durante el partido le pedía que llegara a un tie break; La Serna ganó sin jugarlo, y entonces llegaron las amenazas contra él y su familia.

> “Ahora vas a pagar con sangre”, decía uno de los mensajes. “Los tenistas, todos mis colegas, [recibimos estos mensajes constantemente][serna2]”, contó después La Serna.

<Capture src="news/la-serna-mensajes.png" href="https://tn.com.ar/resizer/v2/en-una-de-las-capturas-el-usuario-le-escribio-vas-a-pagar-de-alguna-forma-el-dinero-que-nos-hiciste-perder-pero-la-intimidacion-fue-mucho-mas-alla-en-otro-mensaje-el-agresor-le-advirtio-los-proximos-seran-tu-familiamanulaserna-ig-C3NUHKID3BGALJOMLUAZQCQZZU.jpg?auth=083d28ec006bd7b5296938b9165c34ea7b52c37f6117cdd23375f2fca0091c28&width=1440" alt="Captura de los mensajes que un apostador le envió a La Serna" caption="Capturas de los mensajes, compartidas por La Serna en Instagram. Vía TN. También compartió otras con fotos de violencia extrema explícita, que decidí no mostrar." />

En el fútbol, la sospecha de jugar en contra de su propio equipo a veces apunta incluso al propio plantel. Los propios deportistas no son ajenos a esta problemática.

<Cards>
<Card title="El Porvenir, 2022">

El club de Primera C [denunció ante la policía y la AFA][porvenir] que jugadores habían recibido dinero para “ir para atrás”. La causa terminó con [un solo condenado][porvenirFallo]: un representante, a seis meses de prisión en suspenso.

</Card>
<Card title="Godoy Cruz, 2024">

Una [denuncia de la Lotería de la Ciudad de Buenos Aires][godoy] por presuntos arreglos puso al plantel bajo sospecha. Los futbolistas [lo negaron][godoyDescargo].

</Card>
</Cards>

### Ley de Prevención de Ludopatía y Regulación de Apuestas en Línea

El 26 de noviembre de 2026, a raíz de todo lo que venimos hablando, el Senado convirtió en ley, por unanimidad, el proyecto de prevención de la ludopatía y regulación de las apuestas online. Llegó sobre el límite. Si no se trataba antes del 30 de noviembre, [perdía estado parlamentario][caducidad] y había que empezar de nuevo.

### Dos años de espera

<Timeline>

<Event date="11 de noviembre de 2024" title="Un ex Codere, al frente de Niñez" highlight>

En plena discusión del proyecto, el Gobierno [pone al frente de la Secretaría de Niñez, Adolescencia y Familia][ordonez] a Juan Bautista Ordoñez, que [entre 2018 y 2022 había sido _country manager_ de Codere][codere], la casa de apuestas que por entonces auspiciaba a River. En el ministerio [aseguraron que dejó la empresa por la “incomodidad” que le generaba el juego online][ordonezMinisterio].

</Event>

<Event date="27 de noviembre de 2024" title="Diputados le da media sanción">

La Cámara baja aprueba en general el proyecto, con [alrededor de 140 votos a favor, 36 en contra y 59 abstenciones][diputados]. El texto, de 54 artículos, lo apoyaron [la Coalición Cívica, Unión por la Patria, la izquierda y parte del radicalismo][chequeado]. Entre otras cosas, prohíbe la publicidad y el patrocinio de las apuestas, incluida la indumentaria deportiva.

</Event>

<Event date="7 de octubre de 2025" title="La Iglesia reclama por primera vez al Senado">

La Conferencia Episcopal le escribe a la presidenta del Senado, Victoria Villarruel, para [pedir que se trate con urgencia][carta2025]: “La ludopatía es un atentado contra la vida”.

</Event>

<Event date="Mayo de 2026" title="El Gobierno presenta su propio proyecto">

El Ejecutivo envía al Senado [una iniciativa distinta][gobierno], enfocada en bloquear y penar a los sitios ilegales, que deja a los legales bajo control de las provincias. El de Diputados sigue sin tratarse: las comisiones [no se convocaron para dictaminar][caducidad].

</Event>

<Event date="8 de junio de 2026" title="Mientras tanto, cada provincia a su manera">

Sin una ley nacional, el juego online [se regula provincia por provincia: unas 20 de las 24 jurisdicciones lo habían habilitado][provincias]. El gobierno bonaerense reconocía que cerca del 80 % de las apuestas pasaba por plataformas no registradas.

</Event>

<Event date="5 de noviembre de 2026" title="“Que se pongan las pilas”">

A días de la visita del Papa, el presidente del Episcopado, monseñor Marcelo Colombo, [les pide a los senadores][colombo] que “se pongan las pilas y no la dejen morir”.

</Event>

<Event date="8 al 11 de noviembre de 2026" title="León XIV visita la Argentina" highlight>

El Papa recorre [Buenos Aires, Córdoba y Luján][visita]. No encontramos que haya hablado de apuestas, pero una frase de su primer mensaje en el país iba a volver dos semanas después.

</Event>

<Event date="23 de noviembre de 2026" title="“No dejen morir este proyecto”" highlight>

Los obispos publican una carta abierta a los senadores que [retoma aquella frase del Papa][carta2026], “es un soplo la vida… pero perdura el bien”, para pedir la sanción antes de que el proyecto caduque. Entre los motivos de la campaña estaban [los suicidios de jóvenes y el endeudamiento][iglesia].

</Event>

<Event date="24 de noviembre de 2026" title="El Gobierno no cambia de estrategia">

La Casa Rosada deja trascender que [el reclamo de la Iglesia no va a alterar sus tiempos][postura]. Quiere introducir cambios, lo que obligaría a devolver el proyecto a Diputados.

</Event>

<Event date="25 de noviembre de 2026" title="Acuerdo de último momento">

El plenario de comisiones, con [14 proyectos sobre la mesa][chequeado], [no logra un dictamen][plenario]. Con la Iglesia presente y más de 20.000 firmas de apoyo, oficialismo y peronismo [acuerdan votar el texto de Diputados sin cambios][acuerdo] y tratar aparte las modificaciones que pide el Gobierno.

</Event>

<Event date="26 de noviembre de 2026" title="Es ley: 72 votos a 0" highlight>

El Senado [aprueba el texto de Diputados tras el fuerte reclamo de la Iglesia][sancion].

</Event>

</Timeline>

### Qué cambia

<Cards>
<Card title="Publicidad y patrocinio">

Se [prohíben la publicidad, el patrocinio y los bonos de bienvenida][sancion], incluidos los equipos, deportistas, estadios y la ropa deportiva.

</Card>
<Card title="Menores">

Las plataformas tienen que [verificar identidad y edad con datos biométricos][contenido] contra el Renaper.

</Card>
<Card title="Medios de pago">

Solo [débito y billeteras con fondos propios][contenido]: nada de tarjetas de crédito.

</Card>
<Card title="Autoexclusión">

Se crea el [Registro Nacional de Autoexclusión][contenido] para quien quiera quedar afuera.

</Card>
<Card title="Operadores ilegales">

Quienes operen sin autorización enfrentan [de tres a ocho años de prisión][contenido], además de multas.

</Card>
<Card title="Sitios autorizados">

Tienen que usar el [dominio .bet.ar y tener oficina y servidores en el país][chequeado].

</Card>
<Card title="Escuelas">

Habrá [jornadas obligatorias de concientización][chequeado] y educación financiera en las aulas.

</Card>
<Card title="Lo que falta">

El Poder Ejecutivo tiene que promulgarla y [reglamentarla en un plazo de 120 días][contenido].

</Card>
</Cards>

En el capítulo anterior recorrimos las camisetas de la Primera División, donde **{v.betTeams} de {v.teams} clubes** llevan una casa de apuestas en la camiseta. Ahora la ley prohíbe ese patrocinio: cómo y cuándo desaparecerán de la vestimenta es lo que habrá que mirar a partir de ahora.

<!-- Fuentes. Para la vista previa de cada link, sumar su URL en ../previews.ts -->

[ordonez]: https://www.tiempoar.com.ar/informacion-general/secretario-ninez-apuestas-online/
[codere]: https://www.laizquierdadiario.com/Juan-Ordonez-de-ex-ejecutivo-de-una-empresa-de-juegos-online-a-la-Secretaria-de-Ninez
[ordonezMinisterio]: https://www.lanacion.com.ar/politica/la-trastienda-del-desembarco-del-nuevo-secretario-de-ninez-y-adolescencia-con-pasado-en-las-nid18112024/
[provincias]: https://www.canal26.com/general/2026/06/08/el-mosaico-roto-regular-el-juego-online-provincia-a-provincia-es-una-solucion-que-ya-nacio-vieja/
[suicidio]: https://chequeado.com/el-explicador/el-suicidio-ya-es-la-principal-causa-de-muerte-entre-adolescentes-y-jovenes-adultos-en-argentina/
[oms]: https://www.who.int/news-room/fact-sheets/detail/gambling
[iglesia]: https://www.lanacion.com.ar/politica/por-que-presiona-la-iglesia-los-suicidios-y-el-fuerte-endeudamiento-explican-la-campana-de-los-nid26112026/
[bcraInclusion]: https://www.bcra.gob.ar/archivos/Pdfs/publicacionesestadisticas/informes/informe-inclusion-financiera-2026-04.pdf
[bcraMora]: https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/informes/informe-proveedores-no-financieros-credito-junio-2026.pdf
[cruzroja]: https://www.infobae.com/salud/2025/12/02/apuestas-online-en-el-pais-el-60-de-los-adolescentes-esta-expuesto-segun-una-encuesta-de-cruz-roja-argentina/
[pavlovsky]: https://www.infobae.com/salud/2024/07/05/apuestas-online-9-signos-de-ludopatia-en-los-jovenes-y-como-deben-actuar-los-padres/
[deudaOcho]: https://www.infobae.com/politica/2026/11/03/uno-de-cada-ocho-adolescentes-que-aposto-tiene-deudas-la-preocupacion-por-el-avance-del-juego-online/
[blanca]: https://www.cadena3.com/noticia/politica-y-economia/ludopatia-las-senales-que-pueden-revelar-que-un-adolescente-es-adicto-a-las-apuestas_616866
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
[serna]: https://www.lanacion.com.ar/deportes/tenis/un-tenista-argentino-compartio-las-amenazas-de-muerte-que-recibio-por-parte-de-apostadores-vas-a-nid25112026/
[serna2]: https://www.elancasti.com.ar/politica-y-economia/la-serna-los-tenistas-convivimos-amenazas-apostadores-n626850
[porvenir]: https://www.c5n.com/deportes/escandalo-el-futbol-argentino-equipo-echo-8-jugadores-apuestas-ilegales-n11785
[porvenirFallo]: https://www.infobae.com/deportes/2025/05/29/un-arbitro-penales-insolitos-y-goles-en-contra-los-supuestos-arreglos-de-partidos-vinculados-a-las-apuestas-que-investiga-la-justicia/
[godoy]: https://el-periodico.com.ar/deportes/jugadores-de-godoy-cruz-involucrados-en-acusaciones-por-apuestas-deportivas_a6744f985775d679e17be9844
[godoyDescargo]: https://www.todojujuy.com/deportes/futbolistas-godoy-cruz-se-expresaron-denuncias-su-contra-apuestas-deportivas-n261314
