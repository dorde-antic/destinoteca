---
name: Panel electromagnético de vestíbulo de PAGE Ibérica, 4 líneas
summary: >-
  Panel de vestíbulo de Renfe Cercanías Madrid con cuatro líneas flip-dot de 20
  caracteres, una por tren, para anunciar las próximas salidas de toda la
  estación. Visto en Cantoblanco y en Pinar de las Rozas.
kind: concourse-board
technologies:
  - flip-dot
  - led
transportModes:
  - rail
features:
  - scrolling-text
  - printed-legends
manufacturers:
  - ref: page-iberica
    role: integrator
operators:
  - ref: renfe-cercanias-madrid
    role: operator
families:
  - page-iberica-electromagneticos-cercanias-madrid
countries:
  - es
status: retired
variants:
  - id: dos-puntos
    name: Dos puntos en algunas líneas
    description: >-
      En Cantoblanco Universidad, la segunda línea lleva un vinilo de dos
      puntos antes de los dos últimos caracteres; las demás no.
locations:
  - site: es/cantoblanco
    line: C-4
    status: retired
    note: En el vestíbulo.
  - site: es/pinar-de-las-rozas
    status: retired
    note: En una pared.
photos:
  - id: cantoblanco-vestibulo
    src: ./cantoblanco-vestibulo-1.jpg
    alt: >-
      Un panel de cuatro líneas y un reloj sobre las puertas de los andenes,
      en el vestíbulo de Cantoblanco Universidad.
    caption: Cantoblanco Universidad.
    place: Cantoblanco Universidad
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/ffrVRkup8ibVMKjk9
    source: Google Maps
    license: rights-reserved-credited
  - id: cantoblanco-vestibulo-2023
    src: ./cantoblanco-vestibulo-2.jpg
    alt: >-
      Un panel de cuatro líneas sobre las puertas de los andenes, en el
      vestíbulo de Cantoblanco Universidad, visto desde lejos.
    caption: Cantoblanco Universidad, junio de 2023.
    date: '2023-06'
    place: Cantoblanco Universidad
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/NMZHqnzu1PT5AkTeA
    source: Google Maps
    license: rights-reserved-credited
  - id: pinar-video
    src: ./pinar-video.jpg
    alt: >-
      Un panel de cuatro líneas en una pared amarilla, visto de frente, con
      las líneas flip-dot y la fila de LED encendidas.
    caption: Pinar de las Rozas. En la fila de LED, la eñe sale como Q.
    place: Pinar de las Rozas
    author: Ferrocarril Ibérico - Canal Oficial
    sourceUrl: https://www.youtube.com/watch?v=8SDaOLen0Uw
    source: YouTube
    license: rights-reserved-credited
references:
  - title: Renfe Cercanías - Panel de información en Pinar
    author: Ferrocarril Ibérico - Canal Oficial
    publication: YouTube
    url: https://www.youtube.com/watch?v=8SDaOLen0Uw
    note: El panel de Pinar de las Rozas en servicio.
replica:
  id: page-iberica-vestibulo-4-lineas
  poster:
    via1: 2
    dest1: CHAMARTIN
    min1: 8
    via2: 1
    dest2: COLMENAR VIEJO
    min2: 8
    via3: 2
    dest3: ATOCHA
    min3: 15
    via4: 1
    dest4: ALCOBENDAS
    min4: 22
stage: stub
---

Panel de vestíbulo de Renfe Cercanías Madrid con cuatro líneas
[flip-dot](../../tecnologias/flip-dot/) de 20 caracteres, que anunciaba los
próximos trenes de toda la estación. Es de la
[familia](../../familias/page-iberica-electromagneticos-cercanias-madrid/) de
los [teleindicadores de andén](../page-iberica-anden-electromagnetico/) de
[PAGE Ibérica](../../fabricantes/page-iberica/), que cuenta lo que comparte
con ellos. Se ha visto en Cantoblanco y en Pinar de las Rozas. Existe también
una versión de [2 líneas](../page-iberica-vestibulo-2-lineas/).

## Cómo es

La cabecera lleva «Vía», con el logotipo de Cercanías encima, «Destino» y, a
la derecha, «Próxima Llegada». Debajo van las cuatro líneas flip-dot, de 20
caracteres, cuatro más que la del cartel de andén, cada una con un «min.»
fijo al final y un tubo fluorescente debajo que la ilumina. Bajo ellas hay
una fila de [LED](../../tecnologias/led/), algo más ancha.

## Qué muestra

Cada línea anuncia un tren: la vía, el destino y los minutos que faltan. Por
la fila de LED pasa texto móvil.

## Dónde y cuándo

El de Cantoblanco estaba en el vestíbulo, sobre las puertas de los andenes;
una de sus fotografías es de junio de 2023. El de Pinar de las Rozas, en una
pared, se conoce por un
[vídeo](https://www.youtube.com/watch?v=8SDaOLen0Uw) que lo muestra en
servicio.

## La eñe que sale como Q

En el vídeo de Pinar de las Rozas, un aviso recorre la fila de LED y la
palabra «SEÑALES» aparece como «SEQALES». Las líneas flip-dot de la
[familia](../../familias/page-iberica-electromagneticos-cercanias-madrid/#curiosidades)
tienen eñes duplicadas en su juego de caracteres para su enlace de 7 bits; no
se sabe qué causaba el cambio en esta fila de LED.

## Lo que no se sabe

- **Si las líneas son como la del cartel de andén.** De este panel no se ha
  abierto ninguna.
- **En qué otras estaciones hubo.**
- **Cuándo se instalaron y cuándo se retiraron.** No se conoce ninguno en
  servicio.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
