// Textos de Ajustes del evento (antes "Cierre").
//
// La página va ordenada por momento: antes, durante y después del evento, y al
// final el estado (Terminar o, si ya terminó, Reabrir) y, para un admin en un
// evento del Historial, Borrar el evento. Arriba de todo, desde
// una semana antes de que se borren las fotos, el aviso. Quien la abre suele estar apurado y con el celular: frases
// cortas, y cada botón dice lo que hace. Los verbos compartidos (Publicar,
// Descargar, Revisar fotos, Guardar…) viven en comun.ts; acá, lo propio.

import { comun } from "./comun";
import { estiloPantalla } from "./estiloPantalla";

export const ajustes = {
  pestana: (evento: string) => `${evento} · Ajustes`,
  cargando: "Cargando el evento…",
  noEncontrado: "No encontramos este evento",
  noEncontradoDetalle: "Puede que el link esté mal o que el evento no sea tuyo.",

  // ── Borrado de las fotos ─────────────────────────────────
  // A los 30 días de la fecha del evento se borran solos. Las cuentas de
  // fotos quedan; las fotos, no.

  /** Arriba de todo, desde 7 días antes y hasta la víspera. `dias` es
   *  cuántos faltan (1 o más): el día del borrado ya no se ofrece descargar,
   *  y la página dice `borrandoTitulo`. */
  avisoBorrado: (dias: number) =>
    dias <= 1
      ? "Mañana se borran las fotos. Descargalas hoy."
      : `En ${dias} días se borran las fotos. Descargalas antes.`,
  /** Siempre, en "Después del evento". `fecha` ya viene escrita. */
  seBorranEl: (fecha: string) => `Las fotos se borran el ${fecha}.`,
  borradasTitulo: (fecha: string) => `Las fotos se borraron el ${fecha}`,
  /** El día del borrado, mientras la limpieza todavía no pasó: ya no se
   *  pueden bajar. */
  borrandoTitulo: "Las fotos se están borrando",
  borradasDetalle: "Se borran solas a los 30 días de la fecha del evento.",
  /** Debajo de los números, cuando ya no hay fotos que revisar (el porqué
   *  lo dice la tarjeta de abajo, en "Después del evento"). */
  resumenBorradas: "Lo que llegó al evento.",

  // ── Antes del evento ─────────────────────────────────────
  antes: "Antes del evento",

  publicarTitulo: "Publicá el evento",
  publicarAviso:
    "Mientras no lo publiques, el QR no funciona: quien lo escanee no va a poder mandar fotos. La pantalla tampoco se puede conectar.",

  publicadoAviso: "Publicado. El QR ya recibe fotos.",

  configTitulo: "Pantalla e invitados",
  segundos: "Segundos por foto",
  segundosAyuda: "Cuánto queda cada foto en la pantalla. La pantalla lo toma sola, sin recargarla.",
  segundosMenos: "Un segundo menos",
  segundosMas: "Un segundo más",
  cupo: "Máximo de fotos por celular",
  cupoAyuda: "Cuántas fotos puede mandar cada invitado desde su celular.",
  cupoMenos: "Una foto menos",
  cupoMas: "Una foto más",
  fueraDeRango: (min: number, max: number) => `Tiene que ser entre ${min} y ${max}.`,

  // Estilo de la pantalla. Cada control se guarda al tocarlo, como en los
  // Ajustes de iOS: no hay botón Guardar. Los nombres y las ayudas de cada
  // control (fondo, cambio de foto, nombre, QR) vienen de estiloPantalla.ts,
  // los mismos que en Mi cuenta.
  estiloTitulo: "Estilo de la pantalla",
  estiloDetalle: "Se guarda al tocarlo. La pantalla lo toma sola, sin recargarla.",
  guardando: "Guardando…",
  ...estiloPantalla,

  /** "Cambia sólo este evento. Los nuevos arrancan con lo que elijas en
   *  [Mi cuenta]." El link lleva a /admin/cuenta. Escrito acá y no importado
   *  de cuenta.ts: este archivo y ese no se importan entre sí (un import de
   *  ida y vuelta entre textos se rompe al cargar), y lo que comparten vive
   *  en estiloPantalla.ts. Si allá cambia el nombre de la página, cambiarlo
   *  también acá. */
  predeterminados: {
    antes: "Cambia sólo este evento. Los nuevos arrancan con lo que elijas en ",
    enlace: "Mi cuenta",
    despues: ".",
  },

  compartirTitulo: "Compartir y pantalla",
  compartirDetalle: "El QR para imprimir, el link para invitados y cómo conectar la pantalla.",

  // ── Durante el evento ────────────────────────────────────
  durante: "Durante el evento",
  fotosTitulo: "Fotos",
  pendientes: "Pendientes",
  aprobadas: "Aprobadas",
  rechazadas: "Rechazadas",
  revisarConPendientes: (n: number) => `Revisar fotos (${n})`,
  sinPendientes: "No hay fotos esperando.",
  sinFotos: "Todavía no llegó ninguna foto.",

  // ── Después del evento ───────────────────────────────────
  despues: "Después del evento",

  descargaTitulo: "Descargar fotos",
  descargaDetalle: (total: string) =>
    `${total} en total. Si son muchas, el archivo tarda un rato en prepararse.`,
  descargarAprobadas: (n: number) => `Descargar las aprobadas (${n})`,
  descargarTodas: (n: number) => `Descargar todas (${n})`,
  preparando: "Preparando el archivo… no cierres esta pestaña.",
  nombreArchivo: (evento: string, fecha: string, incluir: "aprobadas" | "todas") =>
    `${evento} - ${fecha} - ${incluir}.zip`,

  // ── Estado: terminar o reabrir ───────────────────────────
  final: "Cuando termine",
  terminarDetalle:
    "Deja de recibir fotos nuevas y la pantalla muestra el cierre. Las aprobadas siguen pasando y lo podés reabrir.",
  confirmarTitulo: "¿Terminar el evento?",
  confirmarMensaje:
    "Deja de recibir fotos nuevas. La pantalla muestra el cierre y las aprobadas siguen pasando. Si hace falta, lo podés reabrir.",

  estadoTitulo: "Estado del evento",
  terminadoTitulo: "El evento terminó",
  terminadoAviso:
    "No recibe fotos nuevas. La pantalla muestra el cierre y las aprobadas siguen pasando. Si lo reabrís, el QR vuelve a recibir fotos.",
  terminadoBorradoAviso:
    "No recibe fotos y la pantalla ya no muestra ninguna. Como las fotos se borraron, ya no se puede reabrir.",
  terminadoBorrandoAviso:
    "No recibe fotos y la pantalla ya no muestra ninguna. Como las fotos se están borrando, ya no se puede reabrir.",
  reabrir: "Reabrir",

  // ── Borrar el evento ─────────────────────────────────────
  // Sólo lo ve un admin, y sólo en un evento del Historial. Al final de todo y
  // aparte, como el estado. El diálogo es el mismo del Historial: sus textos
  // viven en historial.ts (`borrar`); el verbo, en comun.ts.
  borrarTitulo: "Borrar el evento",
  borrarDetalle: "Se borra para siempre, con todo lo que tiene. No se puede deshacer.",
  borrarAccion: comun.verbos.borrarEvento,
} as const;
