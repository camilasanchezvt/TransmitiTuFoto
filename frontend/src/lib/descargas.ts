// Cuándo se borran las fotos de un evento: la cuenta de días hasta el borrado
// y el corte desde el que ya no se ofrece nada que dependa de sus archivos.

import { hoyEnArgentina } from "./fecha";

/** Desde cuántos días antes del borrado se avisa en naranja. */
export const DIAS_DE_AVISO = 7;

/**
 * Cuántos días faltan para que se borren las fotos: 0 es hoy, y
 * negativo si ya pasó la fecha y la limpieza todavía no corrió. Cuenta con el
 * "hoy" de Argentina, como el backend. Ambas son fechas "YYYY-MM-DD".
 */
export function diasParaElBorrado(fotosSeBorranEl: string, hoy: string = hoyEnArgentina()): number | null {
  const hasta = Date.parse(`${fotosSeBorranEl}T00:00:00Z`);
  const desde = Date.parse(`${hoy}T00:00:00Z`);
  if (Number.isNaN(hasta) || Number.isNaN(desde)) return null;
  return Math.round((hasta - desde) / 86_400_000);
}

/**
 * ¿Ya no se ofrece nada que dependa de los archivos del evento (revisar,
 * descargar, reabrir)? Sí cuando se borraron y también desde el DÍA
 * del borrado, aunque la limpieza del backend todavía no haya pasado: ese día
 * puede borrar en cualquier momento. Es el mismo corte que el backend
 * (`limpieza.archivos_vencidos`), que desde ese día responde 410.
 */
export function sinArchivos(evento: { fotos_borradas_en: string | null; fotos_se_borran_el: string }): boolean {
  if (evento.fotos_borradas_en !== null) return true;
  const dias = diasParaElBorrado(evento.fotos_se_borran_el);
  return dias !== null && dias <= 0;
}
