export const adif: Record<string, string> = {
  'adif.label': 'Adif',
  'adif.description':
    'Llegadas y salidas en directo de las pantallas de Adif (info.adif.es): todos los operadores y todo tipo de trenes, con sus paradas, de las estaciones que Adif publica. Las estaciones grandes reenvían su tablero entero cada pocos segundos: unos cientos de kB cada vez.',
  'adif.field.station': 'Estación',
  'adif.searchPlaceholder': 'Nombre, municipio o código',
  'adif.field.traffic': 'Trenes',
  'adif.field.traffic.help': 'Qué trenes de la estación se tienen en cuenta, como en las pantallas de Adif.',
  'adif.traffic.CRL': 'Todos',
  'adif.traffic.C': 'Cercanías y Rodalies',
  'adif.traffic.RL': 'Larga y media distancia',
  'adif.traffic.L': 'Larga distancia',
  'adif.traffic.R': 'Media distancia y regionales',
  'adif.viewOnAdif': 'Ver en info.adif.es',
  'adif.needStation': 'elige una estación',
  'adif.nodata': 'Adif no publica pantallas para esta estación, o aún no ha enviado datos.',
  'adif.error.lost': 'Conexión perdida. Reintentando…',
  'adif.error.refused': 'Adif ha rechazado la conexión. Reintentando…',
  'adif.error.closed': 'Adif ha cerrado la conexión. Reintentando…',
  'adif.error.unsupported': 'Este navegador no admite WebSocket.',
  'adif.disclaimer':
    'Los horarios se muestran tal y como llegan y pueden estar incompletos, retrasados o ser incorrectos. No sirven para planificar ningún viaje: consulta siempre los paneles oficiales de la estación o la <a href="https://info.adif.es/" target="_blank" rel="noopener noreferrer">información oficial de Adif</a>. No se acepta responsabilidad alguna por pérdidas o daños derivados de su uso.',
  'adif.notice':
    '<strong>Nota para Adif.</strong> Esto es un proyecto de aficionado sin ánimo de lucro, hecho de buena fe para documentar y preservar una parte del patrimonio ferroviario: no tiene publicidad, ni analítica, ni monetización de ningún tipo. Todo ocurre en el navegador de quien visita la página, sin ningún servidor intermedio: se abre una conexión por cada réplica en pantalla, a una sola estación cada vez, contra el mismo servicio público que alimenta sus paneles de información al viajero, y se cierra cuando la pestaña queda oculta. Es Adif quien envía los cambios; el cliente solo responde con un ping cada 15 segundos, vuelve a pedir el tablero si pasan cinco minutos sin recibirlo y reintenta con espera creciente si se corta. No se recopilan datos de forma masiva, no se almacenan, no se redistribuyen ni se presentan como fuente oficial: a los usuarios se les remite siempre a los canales oficiales. Si en Adif prefieren que esta fuente no exista, basta con un mensaje en el <a href="https://github.com/oierlauzi/destinoteca/issues" target="_blank" rel="noopener noreferrer">repositorio de GitHub</a> y se retirará sin demora y sin necesidad de ningún trámite formal. La intención nunca ha sido perjudicar sus sistemas ni competir con sus servicios.',
  'adif.credit':
    '<strong>Datos de <a href="https://info.adif.es/" target="_blank" rel="noopener noreferrer">Adif</a></strong>, los mismos que muestran las pantallas de sus estaciones. La lista de estaciones procede del <a href="https://data.renfe.com/dataset/estaciones-listado-completo" target="_blank" rel="noopener noreferrer">listado de estaciones de Renfe</a> (CC BY 4.0).',
};
