---
name: Teleindicador LED de andén vertical con reloj de MP Electronics para ADIF
summary: >-
  La versión alta del cartel de andén de MP Electronics para ADIF: el número
  de vía y un reloj de MP Electronics arriba, y debajo las tres filas de LED.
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
  - mp-electronics-adif
countries:
  - es
status: in-service
variants:
  - id: izquierda
    name: Franja a la izquierda
    description: La franja verde a la izquierda y el reloj a la derecha del número.
    replicaPreset:
      lado: left
  - id: derecha
    name: Franja a la derecha
    description: La franja verde a la derecha y el reloj a la izquierda del número.
    replicaPreset:
      lado: right
  - id: numero-fino
    name: Con el número fino
    description: >-
      El número de vía en trazo fino, como en los carteles de la fotografía de
      fábrica de MP Electronics; en Alcázar de San Juan es grueso.
    replicaPreset:
      cifra: thin
locations:
  - site: es/alcazar-de-san-juan
    status: in-service
photos:
  - id: alcazar-de-san-juan
    src: ./alcazar-de-san-juan.jpg
    alt: >-
      Dos carteles altos, apagados, colgados uno por cara del poste de un andén
      al aire libre, con la franja verde junto al poste.
    caption: Alcázar de San Juan, dos carteles espalda con espalda, uno de cada mano.
    place: Alcázar de San Juan
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/Z3oysAnejuXqVSTcA
    source: Google Maps
    license: rights-reserved-credited
  - id: mp-electronics-fabrica
    src: ./mp-electronics-fabrica.jpg
    alt: Una fila de carteles altos encendidos, en el suelo de una nave.
    caption: Carteles recién fabricados.
    author: MP Electronics
    sourceUrl: https://www.mpelectronics.es/wp-content/uploads/24.jpg
    source: MP Electronics
    license: rights-reserved-credited
cover: alcazar-de-san-juan
replica:
  id: mp-electronics-adif-anden-vertical
stage: stub
---

Es la versión alta del
[cartel de andén de MP Electronics](../mp-electronics-adif-anden/) para
[ADIF](../../operadores/adif/), con filas de [LED](../../tecnologias/led/) y
un reloj de agujas. Una fotografía de la propia
[MP Electronics](../../fabricantes/mp-electronics/) muestra una fila de ellos
recién fabricados; en servicio se ha fotografiado en Alcázar de San Juan. Lo
que comparte con los demás equipos de la serie se cuenta en la
[familia](../../familias/mp-electronics-adif/).

## Cómo es

En lugar de ir al lado de las filas, el número de vía y el reloj van encima
de ellas, uno junto al otro, y la franja verde recorre todo un costado;
debajo van las tres filas de LED. El reloj lleva en la esfera la marca de MP
Electronics, sin números y con agujas de barra.

Se hace en dos manos, con la franja a la izquierda o a la derecha. El número
de vía es de trazo fino en la fotografía de fábrica y grueso en Alcázar de San
Juan.

## Dónde y cuándo

En Alcázar de San Juan, un poste del andén sostiene dos carteles espalda con
espalda, cada uno con la franja del lado del poste.

## Lo que no se sabe

- **Cuándo se instalaron.**
- **En qué otras estaciones hay o hubo.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
