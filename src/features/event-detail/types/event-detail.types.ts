/** Identificador de localidad (viene de `ticket_types` en db.json). */
export type TicketTierId = number;

/** Localidad con precios (base y regular tachado) para el checkout. */
export interface TicketTier {
  id: number;
  name: string;
  /** Zona del recinto (ej. "Zona General") cuando el backend la informa. */
  zone?: string;
  description: string;
  note: string;
  price: number;
  regularPrice: number;
  dot: string;
}

/** Ficha del evento armada desde db.json para el detalle. */
export interface EventDetailData {
  id: number;
  title: string;
  description?: string;
  /** Categoría del evento (ej. "Gastronomía & Ferias"). */
  category?: string;
  venue: string;
  city: string;
  /* Fecha legible */
  dateLabel: string;
  /* Rango horario legible (ej. "10:00 - 22:00"). */
  timeLabel?: string;
  /* Mes abreviado (ej. "NOV") */
  month: string;
  day: string;
  /* ISO local para emitir la entrada (ej. "2025-11-22T20:00:00") */
  eventDate: string;
  /* Aforo total del evento, si el backend lo informa. */
  capacity?: number;
  image?: string;
  tiers: TicketTier[];
}

/** Pestañas de la ficha: mapa, artistas y políticas. */
export type DetailTabId = "zones" | "info" | "policies";

/** Resumen de compra calculado en la página. */
export interface OrderTotals {
  count: number;
  subtotal: number;
  discount: number;
  total: number;
}
