/** Evento del catálogo (todos son elegibles para la promo futura). */
export interface CatalogEvent {
  id: number;
  title: string;
  /** Nombre dinámico de la categoría administrada en el backend. */
  category: string;
  /** Mes abreviado para la insignia de fecha (ej. "NOV"). */
  month: string;
  /** Día para la insignia de fecha (ej. "22"). */
  day: string;
  /** Orden cronológico; se usa para ordenar por próxima fecha. */
  dateOrder: number;
  venue: string;
  city: string;
  /** Precio base en soles, sin descuento. */
  price: number;
  /** Porcentaje vendido (0-100); >= 85 se marca como urgente. */
  soldPct: number;
  image: string;
  tag?: string;
}

/** Criterios de orden del toolbar. */
export type SortKey = "popular" | "date" | "price-asc" | "price-desc";

/** Densidad visual de la grilla de resultados. */
export type ViewMode = "grid" | "list";

/** Rango de precio del filtro (montos en soles). */
export interface PriceRange {
  id: string;
  label: string;
  min: number;
  max: number;
}
