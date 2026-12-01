/**
 * The platform signs the 404 page may show, one picked at random on each
 * visit. Each is the replica of an archive entry with the same id, showing a
 * frame typed by hand, by URL key as in an embed URL. "Vía 404" goes where
 * the sign has room for three digits; on the rest the 404 goes in the text.
 *
 * Only replicas whose entry is published: the page links to it.
 */
export interface LostSign {
  /** Replica id, and the id of the entry it belongs to. */
  replica: string;
  frame: Record<string, string>;
}

export const LOST_SIGNS: readonly LostSign[] = [
  { replica: 'page-iberica-anden-continuo', frame: { via: '404', text: 'NO EXISTE', hora: '04:04', led: 'LA PAGINA QUE BUSCA NO EXISTE O HA CAMBIADO DE SITIO' } },
  { replica: 'mp-electronics-adif-anden', frame: { via: '', h1: '04:04', t1: 'ERROR 404', d1: 'NO ENCONTRADO', fila: 'LA PAGINA QUE BUSCA NO EXISTE O HA CAMBIADO DE SITIO' } },
  { replica: 'ikusi-anden-atocha', frame: { hora: '04:04', via: '', texto: 'ERROR 404', led: 'LA PAGINA QUE BUSCA NO EXISTE O HA CAMBIADO DE SITIO' } },
  { replica: 'ikusi-euskotren-anden', frame: { hora: '04:04', texto: 'ORRIA EZ DAGO', via: '' } },
  { replica: 'ikusi-metro-bilbao-anden', frame: { dest1: 'ORRIA EZ DAGO', par1: '', min1: '', dest2: 'PAGINA NO EXISTE', par2: '', min2: '' } },
  { replica: 'aeg-anden-ave', frame: { hora: '04:04', texto: 'DESTINO DESCONOCIDO', tren: 'ERROR 404', paradas: 'SIN PARADAS', abajo: '', hora2: '04:04' } },
  { replica: 'aeg-anden-pequeno', frame: { hora: '04:04', tren: 'ERROR 404', destino: 'SIN DESTINO', paradas: 'VIA 404' } },
];

/** The query string that sets a replica to show the sign's frame. */
export function lostSignQuery(sign: LostSign): string {
  const query = new URLSearchParams(sign.frame);
  query.set('source', 'raw');
  return query.toString();
}
