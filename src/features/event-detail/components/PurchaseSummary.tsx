import { Link } from "react-router-dom";
import { formatPEN } from "../services/event-detail.service";
import type { OrderTotals } from "../types/event-detail.types";

interface PurchaseSummaryProps {
  totals: OrderTotals;
  /** Nombre de sesión o null si es visita anónima. */
  sessionName: string | null;
  onCheckout: () => void;
}

/** Resumen de compra sticky: totales, CTA y métodos de pago. */
export default function PurchaseSummary({
  totals,
  sessionName,
  onCheckout,
}: PurchaseSummaryProps) {
  const empty = totals.count === 0;

  return (
    <aside className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-sm p-6 min-w-0">
      <h3 className="text-base font-bold text-on-surface pb-3.5 border-b border-outline-variant/30 flex items-center justify-between gap-2">
        <span>Resumen de compra</span>
        <span className="text-[11px] font-semibold text-primary bg-primary-fixed px-2.5 py-0.5 rounded-full whitespace-nowrap">
          {totals.count} {totals.count === 1 ? "entrada" : "entradas"}
        </span>
      </h3>

      <div className="pt-4 pb-3 flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-outline uppercase tracking-wide">
          Total a pagar
        </span>
        <span className="text-2xl font-black text-on-surface whitespace-nowrap">
          {formatPEN(totals.total)}
        </span>
      </div>

      {(totals.subtotal > 0 || totals.discount > 0) && (
        <div className="pb-4 flex flex-col gap-1.5 text-xs text-on-surface-variant border-b border-outline-variant/30 min-w-0">
          <div className="flex justify-between gap-2">
            <span className="truncate">Subtotal ({totals.count})</span>
            <span className="font-semibold text-on-surface whitespace-nowrap">
              {formatPEN(totals.subtotal)}
            </span>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between gap-2 text-secondary font-medium">
              <span className="truncate">Descuento promo</span>
              <span className="font-bold whitespace-nowrap">
                - {formatPEN(totals.discount)}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="pt-4">
        {sessionName === null && !empty ? (
          <Link
            to="/login"
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 min-w-0 bg-primary text-on-primary hover:opacity-90"
          >
            <span className="truncate">Inicia sesión para comprar</span>
            <span className="material-symbols-outlined text-[18px] shrink-0">
              login
            </span>
          </Link>
        ) : (
          <button
            disabled={empty}
            type="button"
            onClick={onCheckout}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 min-w-0 bg-primary text-on-primary hover:opacity-90 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="truncate">
              {empty ? "Selecciona al menos 1 entrada" : "Continuar al checkout"}
            </span>
            {!empty && (
              <span className="material-symbols-outlined text-[18px] shrink-0">
                arrow_forward
              </span>
            )}
          </button>
        )}
      </div>
    </aside>
  );
}
