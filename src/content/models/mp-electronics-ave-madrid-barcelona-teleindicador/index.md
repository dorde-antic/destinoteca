---
name: Tablero LED de salidas de MP Electronics de la alta velocidad Madrid-Barcelona
summary: >-
  El tablero de salidas de Lleida Pirineus: siete trenes en paneles de LED, una
  fila de avisos y un reloj digital en la cabecera. Llevó primero una cara
  blanca y después la de ADIF.
kind: departure-board
technologies:
  - led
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
  - ref: renfe
    role: owner
    to: 2005
  - ref: adif
    role: owner
    from: 2005
families:
  - mp-electronics-ave-madrid-barcelona
countries:
  - es
status: in-service
variants:
  - id: cara-blanca
    name: Cara blanca
    description: >-
      La de las primeras fotografías: blanca, con «Sortides / Salidas» y los
      rótulos de las columnas impresos en azul, en una letra con remates, el
      catalán encima del castellano.
    replicaPreset:
      cara: white
  - id: adif
    name: Cara de ADIF
    description: >-
      Cabecera verde con «Salidas | Sortides | Departures» y el logotipo de
      ADIF, y los rótulos de las columnas en castellano, catalán e inglés
      sobre fondo oscuro.
    replicaPreset:
      cara: adif
  - id: sin-reloj
    name: Sin reloj
    description: >-
      Con la cara de ADIF, solo en castellano e inglés y sin reloj en la
      cabecera, como en dos fotografías de Madrid de hacia 2009.
    replicaPreset:
      cara: adif
      reloj: false
      lengua: ''
      obs: REMARKS
locations:
  - site: es/lleida-pirineus
    status: in-service
    note: Vestíbulo, sobre la puerta a los andenes.
  - site: es/madrid-puerta-de-atocha
    status: unknown
    note: Atribuidos por los trenes que anuncian; las fotografías no dicen la estación.
photos:
  - id: lleida-2005
    src: ./lleida-2005.jpg
    alt: >-
      Un tablero de salidas de cara blanca con el título en azul, siete filas
      de LED ámbar, una fila roja debajo y un reloj digital verde arriba a la
      derecha.
    caption: Lleida Pirineus, 2005, con la cara blanca.
    date: '2005'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P4190016.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-vestibulo-2005
    src: ./lleida-vestibulo-2005.jpg
    alt: >-
      El tablero de salidas de cara blanca, colgado sobre una puerta de un
      vestíbulo con ventanales en arco.
    caption: Lleida Pirineus, 2005, en el vestíbulo.
    date: '2005'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P4190069.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2006
    src: ./lleida-2006.jpg
    alt: >-
      El tablero de salidas de cara blanca, encendido, con siete trenes y la
      fila de avisos en rojo.
    caption: Lleida Pirineus, 2006, todavía con la cara blanca.
    date: '2006-09-16'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P060916023.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2009
    src: ./lleida-2009.jpg
    alt: >-
      El tablero de salidas con la cabecera verde de ADIF, los rótulos sobre
      fondo oscuro y el reloj digital junto al logotipo.
    caption: Lleida Pirineus, 2009, ya con la cara de ADIF.
    date: '2009-06-13'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P090613003.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-vestibulo-2010
    src: ./lleida-vestibulo-2010.jpg
    alt: >-
      El tablero de cabecera verde, colgado sobre la puerta a los andenes de
      un vestíbulo con ventanales en arco.
    caption: Lleida Pirineus, 2010, en el vestíbulo.
    date: '2010-06-12'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P100612265.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2023
    src: ./lleida-2023.jpg
    alt: >-
      El tablero con la cara de ADIF, encendido, con la ventana del reloj y la
      fila de avisos apagadas.
    caption: Lleida Pirineus, con el reloj apagado.
    place: Lleida Pirineus
    author: Usuario de Tripadvisor
    sourceUrl: https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/0f/9c/17/estacion-de-lerida-pirineos.jpg
    source: Tripadvisor
    license: rights-reserved-credited
  - id: madrid-llegadas-2009
    src: ./madrid-llegadas-2009.jpg
    alt: >-
      Un tablero de llegadas de ADIF, sin reloj en la cabecera, con siete
      trenes en ámbar.
    caption: Madrid, 2009, un tablero de llegadas sin reloj.
    date: '2009'
    author: El Mundo
    sourceUrl: https://e01-elmundo.uecdn.es/elmundo/imagenes/2009/07/23/1248341179_0.jpg
    source: El Mundo
    license: rights-reserved-credited
  - id: madrid-salidas
    src: ./madrid-salidas.jpg
    alt: >-
      Un tablero de salidas de ADIF encendido en un vestíbulo oscuro, sin reloj
      en la cabecera.
    caption: Madrid, un tablero de salidas sin reloj.
    author: Usuario de Tripadvisor
    sourceUrl: https://media-cdn.tripadvisor.com/media/photo-s/03/b3/ab/ce/renfe.jpg
    source: Tripadvisor
    license: rights-reserved-credited
cover: lleida-2009
references:
  - title: Lleida Pirineus
    author: Bernat Borràs
    publication: Trenscat
    url: https://www.trenscat.com/renfe/lleida_ct.html
    note: Fotografías de la estación de 2005 a 2017.
replica:
  id: mp-electronics-ave-madrid-barcelona
stage: stub
---

Es el tablero de salidas de [LED](../../tecnologias/led/) del vestíbulo de
Lleida Pirineus, en la línea de alta velocidad Madrid-Barcelona. Lo hizo
[MP Electronics](../../fabricantes/mp-electronics/), cuya placa lleva en el
marco, abajo a la derecha. Lo que comparte con los
[carteles de andén](../mp-electronics-ave-madrid-barcelona-anden/) de la
estación se cuenta en la
[familia](../../familias/mp-electronics-ave-madrid-barcelona/).

## Cómo es

Bajo la cabecera, con el título y un reloj digital de cuatro cifras en verde,
van los rótulos de las columnas y siete filas. Como en el
[tablero de MP Electronics para ADIF](../mp-electronics-adif-teleindicador/),
cada fila son cinco paneles de LED ámbar separados, uno por columna:

| Columna | Caracteres |
| --- | --- |
| Hora | 5 |
| Destino | 18 |
| Tren | 8 |
| Vía | 4 |
| Observaciones | 14 |

La columna del tren es lo que más lo distingue del tablero de ADIF: en ella
caben 8 caracteres, y no 13. Debajo, una fila de avisos ocupa todo el ancho.

En las fotografías de 2005 y 2006 tiene la cara blanca, con «Sortides /
Salidas» en azul; en la de 2009 ya lleva la de ADIF, con los paneles, el reloj
y el marco en el mismo sitio.

Dos tableros de Madrid fotografiados hacia 2009 tienen la columna del tren
igual de estrecha y la cara de ADIF, pero no el reloj, y sus rótulos están
solo en castellano e inglés.

## Qué muestra

Siete trenes, con la hora, el destino, el tren, la vía y las observaciones.
Los avisos de la fila de abajo se desplazan, en rojo.

## Dónde y cuándo

Cuelga sobre la puerta a los andenes del vestíbulo de Lleida Pirineus, donde
se ha fotografiado desde 2005. En una fotografía sin fecha tiene el reloj y
la fila de avisos apagados.

## Lo que no se sabe

- **Cuándo se instaló.** La primera fotografía es de 2005.
- **Si los tableros de Madrid son el mismo modelo y en qué estación
  estaban.** Las fotografías no lo dicen.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
