import { formatPEN } from "../services/event-detail.service";
import type { TicketTier, TicketTierId } from "../types/event-detail.types";

interface TicketTierListProps {
  tiers: TicketTier[];
  quantities: Record<number, number>;
  onUpdateQuantity: (tier: TicketTierId, delta: number) => void;
  totalSelected: number;
  maxTickets: number;
}

/** Sección de entradas: tarifas, cupos y selector de cantidad. */
export default function TicketTierList({
  tiers,
  quantities,
  onUpdateQuantity,
  totalSelected,
  maxTickets,
}: TicketTierListProps) {
  const maxReached = totalSelected >= maxTickets;

  return (
    <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-sm p-6 sm:p-7 min-w-0">
      <div className="pb-4 border-b border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-on-surface">
            Entradas y tarifas
          </h2>
          <p className="text-xs text-outline mt-0.5">
            Selecciona la cantidad de entradas que deseas adquirir.
          </p>
        </div>
        <span className="text-[11px] font-semibold text-primary bg-primary-fixed px-2.5 py-1 rounded-full self-start sm:self-auto">
          Máx. {maxTickets} por orden
        </span>
      </div>

      {maxReached && (
        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-secondary bg-secondary-fixed/40 rounded-lg px-3 py-2">
          <span className="material-symbols-outlined text-[18px] shrink-0">
            info
          </span>
          Alcanzaste el máximo de {maxTickets} entradas por orden.
        </p>
      )}

      <div className="divide-y divide-outline-variant/30">
        {tiers.map((tier) => {
          const quantity = quantities[tier.id] ?? 0;
          const canAdd = !maxReached;

          return (
            <div
              key={tier.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-bold text-on-surface">
                    {tier.name}
                  </h3>
                  {tier.zone && (
                    <span className="text-[11px] font-semibold bg-surface-container text-on-surface-variant px-2 py-0.5 rounded">
                      {tier.zone}
                    </span>
                  )}
                </div>
                <span className="inline-block text-[11px] text-outline font-medium">
                  {tier.description}
                </span>
                {tier.note !== "Disponibilidad regular" && (
                  <span className="block text-[11px] font-semibold text-secondary">
                    {tier.note}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5 min-w-0">
                <span className="text-base sm:text-lg font-extrabold text-on-surface whitespace-nowrap">
                  {formatPEN(tier.price)}
                </span>
                <div className="flex items-center border border-outline-variant/50 rounded-lg bg-surface-container-low/70 p-0.5 shrink-0">
                  <button
                    aria-label={`Disminuir ${tier.name}`}
                    onClick={() => onUpdateQuantity(tier.id, -1)}
                    disabled={quantity === 0}
                    type="button"
                    className="w-7 h-7 rounded bg-surface-container-lowest text-on-surface-variant flex items-center justify-center border border-outline-variant/40 hover:bg-surface-container transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      remove
                    </span>
                  </button>
                  <span
                    className="w-8 text-center text-sm font-bold text-on-surface"
                    aria-live="polite"
                  >
                    {quantity}
                  </span>
                  <button
                    aria-label={`Aumentar ${tier.name}`}
                    onClick={() => onUpdateQuantity(tier.id, 1)}
                    disabled={!canAdd}
                    type="button"
                    className="w-7 h-7 rounded bg-surface-container-lowest text-on-surface-variant flex items-center justify-center border border-outline-variant/40 hover:bg-surface-container transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      add
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
