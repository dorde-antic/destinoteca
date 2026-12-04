---
name: Teleindicador LED de andén con reloj de MP Electronics para ADIF
summary: >-
  El cartel de andén de MP Electronics para ADIF con un reloj redondo al
  lado de las filas de LED, en el extremo opuesto al número de vía.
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
  - ref: festina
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
    name: Vía a la izquierda
    description: El número de vía y la franja verde a la izquierda; el reloj, a la derecha.
    replicaPreset:
      lado: left
  - id: derecha
    name: Vía a la derecha
    description: El número de vía y la franja verde a la derecha; el reloj, a la izquierda.
    replicaPreset:
      lado: right
  - id: esfera-mp
    name: Con esfera de MP Electronics
    description: El reloj lleva la esfera de MP Electronics, sin números y con agujas de barra, en lugar de la de Festina.
    replicaPreset:
      esfera: mp
  - id: numero-grueso
    name: Con el número grueso
    description: El número de vía en trazo grueso, como en Alcázar de San Juan.
    replicaPreset:
      cifra: bold
locations:
  - site: es/alcazar-de-san-juan
    status: in-service
  - site: es/barcelona-sants
    status: in-service
photos:
  - id: alcazar-de-san-juan
    src: ./alcazar-de-san-juan.jpg
    alt: >-
      Un cartel de andén apagado, bajo la marquesina de una estación de fachada
      naranja, con la franja verde y el número de vía a la izquierda y un reloj
      iluminado a la derecha.
    caption: Alcázar de San Juan, con la esfera de MP Electronics.
    place: Alcázar de San Juan
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/Zztvoae2x7iE432w9
    source: Google Maps
    license: rights-reserved-credited
  - id: sants-via-2
    src: ./sants-via-2.jpg
    alt: >-
      Un cartel de andén con un reloj redondo a la izquierda, colgado en un
      andén subterráneo junto a un tren.
    caption: Barcelona Sants, vía 2, con el reloj a la izquierda y la vía a la derecha.
    place: Barcelona Sants
    author: Usuario de Google Maps
    sourceUrl: 'https://www.google.com/maps/place/Barcelona-Sants/@41.3784694,2.1399016,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICG0omJSg!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9RspKntp-apLG3R_qBz_T-JQU3M8OLdNhy-HGbnqFBBnhAhaQFE0vsN0vHdkavjstu2dICm8G1UGfzEShVnPPhzhuUow1Zyo77UF-nIC9ioV8HdztY90pKijQ0FTAjgL7XvT1vF%3Dw203-h152-k-no!7i4608!8i3456!4m16!1m8!3m7!1s0x12a498863a0819fd:0xfdb69df66dad168c!2sSants,+Sants-Montju%C3%AFc,+Barcelona!3b1!8m2!3d41.3754426!4d2.1355003!16s%2Fm%2F02rg8xp!3m6!1s0x12a49880d4cf5639:0x3a7c2d44a50f178f!8m2!3d41.37896!4d2.13983!10e5!16s%2Fm%2F03c2wrl'
    source: Google Maps
    license: rights-reserved-credited
  - id: sants-via-3
    src: ./sants-via-3.jpg
    alt: >-
      Un cartel de andén con un reloj redondo a la derecha, colgado de dos
      barras sobre un andén subterráneo por el que caminan viajeros con maletas.
    caption: Barcelona Sants, vía 3, con la vía a la izquierda y el reloj a la derecha.
    place: Barcelona Sants
    author: Usuario de Google Maps
    sourceUrl: 'https://www.google.com/maps/place/Barcelona-Sants/@41.37896,2.13983,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBk-S7CFLbT0OFnc9ECY9VL!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9TSyXxUq5vRW8-z3O6qlrbXGXfiYsDVw8OSv6R9EfY_5BILU0REEl9-8cWnXaUJEO1XD_C5JTW5WKTvSWixnB344jjvw83uq5l4aZw69pcQ7LJw_04CEQ2eRWru1xJNb1zUPh8bnjtHlvaM%3Dw203-h270-k-no!7i3060!8i4080!4m16!1m8!3m7!1s0x12a498863a0819fd:0xfdb69df66dad168c!2sSants,+Sants-Montju%C3%AFc,+Barcelona!3b1!8m2!3d41.3754426!4d2.1355003!16s%2Fm%2F02rg8xp!3m6!1s0x12a49880d4cf5639:0x3a7c2d44a50f178f!8m2!3d41.37896!4d2.13983!10e5!16s%2Fm%2F03c2wrl'
    source: Google Maps
    license: rights-reserved-credited
replica:
  id: mp-electronics-adif-anden-reloj
stage: stub
---

Es el [cartel de andén de MP Electronics](../mp-electronics-adif-anden/) para
[ADIF](../../operadores/adif/) con un reloj de agujas al lado de las filas de
[LED](../../tecnologias/led/). Se ha fotografiado en Barcelona Sants y en
Alcázar de San Juan, donde el reloj lleva la marca de
[MP Electronics](../../fabricantes/mp-electronics/). Lo que comparte con los
demás equipos de la serie se cuenta en la
[familia](../../familias/mp-electronics-adif/).

## Cómo es

El reloj es redondo, con aro metálico, y va en el extremo contrario al número
de vía. En las fotografías de Barcelona Sants lleva la esfera del
[reloj Festina de ADIF](../festina-adif-reloj/); en la de Alcázar de San Juan,
la de MP Electronics: su marca, sin números y con agujas de barra.

Como el cartel sin reloj, se hace en dos manos: con la vía y la franja verde
a la izquierda y el reloj a la derecha, o al revés. En Barcelona Sants los
rótulos impresos añaden el catalán; en Alcázar de San Juan el número de vía es
de trazo grueso.

## Qué muestra

Las tres filas son las del cartel sin reloj: la hora y el tren, el destino, y
las paradas o los avisos.

## Dónde y cuándo

En Barcelona Sants cuelga de dos barras sobre los andenes subterráneos, de una
mano o de la otra según la vía; en Alcázar de San Juan, bajo la marquesina del
andén.

## Lo que no se sabe

- **Cuándo se instalaron.**
- **En qué otras estaciones hay o hubo.**
- **Por qué unos relojes llevan una esfera y otros la otra.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
