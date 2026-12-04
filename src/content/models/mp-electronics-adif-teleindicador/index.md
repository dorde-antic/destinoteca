---
name: Panel LED de MP Electronics para ADIF
summary: >-
  El tablero de salidas y llegadas de las estaciones de largo recorrido de
  ADIF: siete trenes en paneles de LED, con hora, destino o procedencia, tren,
  vía y observaciones, y una fila ancha de avisos.
kind: departure-board
technologies:
  - led
transportModes:
  - rail
features:
  - scrolling-text
  - printed-legends
manufacturers:
  - ref: mp-electronics
    role: manufacturer
operators:
  - ref: adif
    role: owner
families:
  - mp-electronics-adif
countries:
  - es
status: in-service
variants:
  - id: castellano
    name: Castellano e inglés
    description: >-
      Cabecera toda verde y filas en ámbar, como en las estaciones de Madrid.
      Los rótulos de las columnas tienen dos líneas.
    replicaPreset: {}
  - id: catalan
    name: Castellano, catalán e inglés
    description: >-
      Título sobre una pestaña gris, filas en verde y observaciones en
      catalán, como en Barcelona Sants.
    replicaPreset:
      lengua: ca
      cabecera: tab
      color: '#5df08f'
  - id: valenciano
    name: Castellano, valenciano e inglés
    description: >-
      Con las filas en rojo, como se ha fotografiado en la Comunitat
      Valenciana.
    replicaPreset:
      lengua: va
      modo: arrivals
      color: '#ff3b30'
  - id: alta-velocidad
    name: Con el servicio en la cabecera
    description: >-
      «Llegadas: Alta velocidad», con el inglés en una franja más oscura en
      medio de la cabecera. Se ha fotografiado en Sevilla-Santa Justa, en
      tableros con placa de DSTA.
    replicaPreset:
      servicio: Alta velocidad
      service: HIGH SPEED
  - id: sin-logotipo
    name: Sin logotipo
    description: >-
      Sin el logotipo de ADIF en la cabecera, como en tableros fotografiados
      en Madrid Puerta de Atocha hacia 2009.
    replicaPreset:
      logo: false
locations:
  - site: es/madrid-chamartin
    status: in-service
    note: Vestíbulo inferior.
photos:
  - id: vestibulo-subterraneo
    src: ./chamartin-vestibulo-inferior.jpg
    alt: >-
      Dos tableros de salidas de ADIF, uno junto al otro, en lo alto de una
      pared blanca con el nombre de la estación, junto a un reloj cuadrado.
    caption: Madrid Chamartín, vestíbulo inferior.
    place: Madrid-Chamartín-Clara Campoamor
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
cover: vestibulo-subterraneo
references:
  - title: Sobre nosotros
    author: MP Electronics
    url: https://www.mpelectronics.es/sobre-nosotros/
    note: La historia de la empresa, que cita las estaciones de ADIF de Atocha, Sants y Chamartín entre sus encargos.
replica:
  id: mp-electronics-adif
stage: stub
---

Es el tablero de salidas y llegadas de [LED](../../tecnologias/led/) de las
estaciones de largo recorrido de [ADIF](../../operadores/adif/). Lo fabricó
[MP Electronics](../../fabricantes/mp-electronics/), de Palamós (Girona), cuyo
nombre aparece en una pequeña placa bajo los paneles; la empresa cuenta las
estaciones de ADIF de Atocha, Sants y Chamartín entre sus grandes encargos.
Hay tableros del mismo aspecto con la placa de otras empresas, que se cuentan
más abajo. Lo que comparte con los demás equipos de la serie se cuenta en la
[familia](../../familias/mp-electronics-adif/).

## Cómo es

Bajo una cabecera verde con el título y el logotipo de ADIF van los rótulos
impresos de las columnas y siete filas. Cada fila no es una sola pantalla,
sino cinco paneles de LED separados, uno por columna:

| Columna | Caracteres |
| --- | --- |
| Hora | 5 |
| Destino o procedencia | 18 |
| Tren | 13 |
| Vía | 4 |
| Observaciones | 14 |

Debajo, una fila más ancha da los avisos.

Cada carácter ocupa 7 columnas y una en blanco, en paneles de 11 filas que
las mayúsculas llenan de arriba abajo. Los trazos verticales tienen dos LED de
grueso y los horizontales uno, y el cero lleva una barra. Las vocales
acentuadas y la eñe se escriben en minúscula, con la tilde encima.

La cabecera va en castellano y en inglés y, en las fotografías de Cataluña y
de la Comunitat Valenciana, con el catalán o el valenciano en medio; con tres
lenguas, los rótulos de las columnas ocupan tres líneas en lugar de dos. Unos
tableros tienen la cabecera toda verde y otros llevan el título en una pestaña
gris claro; algunos, fotografiados hacia 2009, no tienen el logotipo de ADIF.
El rótulo inglés de las observaciones tampoco es el mismo en todos. Las filas
se han fotografiado en ámbar en Madrid, en verde en Barcelona Sants y en rojo
en la Comunitat Valenciana.

## Qué muestra

Siete trenes, con la hora, el destino o la procedencia, el tren, la vía y las
observaciones. En el tren, el producto va a la izquierda y el número a la
derecha; cuando dos trenes van acoplados se escriben los dos números, y del
producto solo cabe la primera letra. Los avisos de la fila de abajo se
desplazan, casi siempre en rojo; sin avisos, la fila repite el título del
tablero.

## Dónde y cuándo

A menudo cuelgan varios juntos, uno al lado de otro o uno encima de otro, y
cada uno sigue con los trenes del anterior. En el vestíbulo inferior de
Madrid Chamartín hay dos, con un
[reloj Festina cuadrado](../festina-adif-reloj-cuadrado/) al lado.

## Lo que no se sabe

- **Cuándo se instalaron.** La historia de la empresa cita estos encargos sin
  dar fechas.
- **En qué otras estaciones hay o hubo.**
- **Quién hizo cada tablero.** Hay tableros de este aspecto con la placa de
  al menos tres empresas: la de MP Electronics, en uno de Barcelona Sants; la
  de [DSTA](../../pendientes/#dsta), de Tres Cantos, en los del acceso a la
  alta velocidad de Sevilla-Santa Justa (DSTA dice además haber hecho los de
  Valencia-Joaquín Sorolla en 2010); y la de
  [Alba Electrónica](../../pendientes/#alba-electrónica) en Málaga María
  Zambrano, en tableros que solo se diferencian en la fila de avisos.
- **Cómo son los rótulos en euskera y en gallego.** No se han visto en
  ninguna fotografía.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
