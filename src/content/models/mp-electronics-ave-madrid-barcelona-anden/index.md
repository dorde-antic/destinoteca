---
name: Teleindicador LED de andén con reloj de MP Electronics de la alta velocidad Madrid-Barcelona
summary: >-
  El cartel de andén de Lleida Pirineus, Camp de Tarragona y Tarragona: hora,
  tren y destino en tres filas de LED, el número de vía impreso en grande y un reloj
  de agujas. Llevó primero una cara blanca y después la de adif.
kind: platform-indicator
technologies:
  - led
  - analog
transportModes:
  - rail
features:
  - integrated-clock
  - scrolling-text
  - printed-legends
manufacturers:
  - ref: mp-electronics
    role: manufacturer
operators:
  - ref: adif
    role: owner
families:
  - mp-electronics-ave-madrid-barcelona
countries:
  - es
status: in-service
variants:
  - id: cara-blanca
    name: Cara blanca
    description: >-
      Blanca, con los rótulos en azul, en una letra con remates, y el número
      de vía en azul, y el primer reloj, blanco.
    replicaPreset:
      cara: white
      esfera: original
  - id: adif
    name: Cara de adif
    description: >-
      Oscura, con los rótulos en castellano, catalán e inglés y el número de
      vía en blanco, y el reloj de Festina.
    replicaPreset:
      cara: adif
      esfera: festina
  - id: esfera-mp
    name: Con esfera de MP Electronics
    description: >-
      Con la cara de adif y un reloj con la esfera de la propia MP
      Electronics, sin números y con su logotipo entero bajo las 12, como el
      que lleva también el marco (Tarragona).
    replicaPreset:
      cara: adif
      esfera: mp
      placa: logo
  - id: reloj-derecha
    name: Reloj a la derecha
    description: Las filas a la izquierda, y a su derecha el número de vía y el reloj.
    replicaPreset:
      lado: right
  - id: reloj-izquierda
    name: Reloj a la izquierda
    description: El reloj a la izquierda, y a su derecha el número de vía y las filas.
    replicaPreset:
      lado: left
  - id: tercera-fila-roja
    name: Tercera fila en rojo
    description: Como se ha fotografiado en Camp de Tarragona.
    replicaPreset:
      colorfila: '#ff3b30'
locations:
  - site: es/lleida-pirineus
    status: in-service
  - site: es/camp-de-tarragona
    status: in-service
  - site: es/tarragona
    status: unknown
photos:
  - id: lleida-2006
    src: ./lleida-2006.jpg
    alt: >-
      Cartel de andén de cara blanca colgado junto a un pilar azul, con tres
      filas de LED ámbar, el número de vía en azul y un reloj de agujas a la
      derecha.
    caption: Lleida Pirineus en 2006, con la cara blanca.
    date: '2006-12-28'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P061228104.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2008
    src: ./lleida-2008.jpg
    alt: >-
      El mismo cartel con la cara oscura de adif, sobre un andén al que llega
      un tren de alta velocidad.
    caption: Lleida Pirineus en 2008, ya con la cara de adif.
    date: '2008-01-21'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P080121011.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-via-2-2008
    src: ./lleida-via-2-2008.jpg
    alt: >-
      Un tren de alta velocidad parado en la estación; arriba a la derecha,
      carteles de andén con el reloj a la izquierda.
    caption: Lleida Pirineus en 2008, carteles con el reloj a la izquierda.
    date: '2008-02-23'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P080223056.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-vias-5-6-2017
    src: ./lleida-vias-5-6-2017.jpg
    alt: >-
      Un andén cubierto con dos carteles colgados a los lados de un pilar, uno
      con el reloj a la izquierda y otro con el reloj a la derecha.
    caption: Lleida Pirineus en 2017, uno de cada mano.
    date: '2017-01-18'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P170118662.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2023
    src: ./lleida-2023.jpg
    alt: >-
      Viajeros en un andén bajo un cartel de adif con un reloj Festina a la
      izquierda, el número de vía y tres filas de LED ámbar.
    caption: Lleida Pirineus, con la esfera de Festina.
    date: '2023'
    place: Lleida Pirineus
    author: La Vanguardia
    sourceUrl: https://www.lavanguardia.com/uploads/2023/10/08/6522cc9577970.jpeg
    source: La Vanguardia
    license: rights-reserved-credited
  - id: camp-de-tarragona-2021
    src: ./camp-de-tarragona-2021.jpg
    alt: >-
      Andén de una estación al aire libre; bajo la marquesina cuelga un cartel
      de adif con el reloj a la derecha y la última fila en rojo.
    caption: Camp de Tarragona en 2021.
    date: '2021-10-01'
    place: Camp de Tarragona
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/lav/images/camptarragona/P211001062.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: tarragona
    src: ./tarragona.jpg
    alt: >-
      Bajo una marquesina, un cartel de andén de adif colgado de un pilar, con
      las filas a la izquierda, el número de vía y un reloj a la derecha.
    caption: Tarragona, con el reloj de esfera de MP Electronics.
    place: Tarragona
    author: Usuario de minube
    sourceUrl: https://www.minube.com/rincon/estacion-de-tren-de-tarragona-a94369
    source: minube
    license: rights-reserved-credited
cover: lleida-2023
references:
  - title: Lleida Pirineus
    author: Bernat Borràs
    publication: Trenscat
    url: https://www.trenscat.com/renfe/lleida_ct.html
    note: Fotografías de la estación de 2005 a 2017.
replica:
  id: mp-electronics-ave-madrid-barcelona-anden
stage: stub
---

Es el cartel que anuncia el próximo tren de cada vía en Lleida Pirineus y en
Camp de Tarragona, estaciones de la línea de alta velocidad Madrid-Barcelona;
también se ha fotografiado en Tarragona, fuera de ella. Lo hizo
[MP Electronics](../../fabricantes/mp-electronics/), como el
[tablero de salidas](../mp-electronics-ave-madrid-barcelona-teleindicador/) del
vestíbulo de Lleida; su placa va en el marco, bajo las filas.

## Cómo es

Tiene tres filas de paneles de LED. En la primera van dos paneles, la hora y el
tren; en la segunda, el destino; la tercera, del mismo ancho, recorre las
paradas o da avisos. Encima de cada panel va impreso su rótulo. Al lado de las
filas, el número de vía, impreso en grande bajo la palabra «Vía», y un reloj
redondo de agujas, con aro metálico.

No es el [cartel de andén de MP Electronics para ADIF](../mp-electronics-adif-anden-reloj/):
no lleva la franja verde, el número de vía queda entre las filas y el reloj, y
la hora y el tren comparten la primera fila.

Se hace en dos manos: con el reloj en el extremo derecho o en el izquierdo. En
Lleida hay de las dos, a veces en el mismo andén.

## Las dos caras

En 2006 tenía la cara blanca, con los rótulos y el número de vía en azul; en
2008 ya llevaba la oscura de adif. La caja, las filas y el reloj son los
mismos: se cambió la cara. En lugar del reloj blanco de entonces, unos
carteles llevan ahora el [reloj Festina de ADIF](../festina-adif-reloj/) y
otros, como uno de Tarragona, uno con la esfera de MP Electronics, sin
números.

En Camp de Tarragona la tercera fila se ha fotografiado en rojo; en Lleida,
en ámbar.

## Lo que no se sabe

- **Cuándo se instalaron**, y en qué otras estaciones de la línea.
- **De quién era la esfera blanca** del reloj de los primeros años.
- **Qué decide la tercera fila**: cuándo recorre las paradas y cuándo da
  avisos, y cuándo va en rojo.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
