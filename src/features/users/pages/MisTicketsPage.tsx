import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Ticket, RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/authContext.shared";
import {
  getMyTickets,
  refundOrder,
  type BuyerTicket,
} from "../services/tickets.service";

interface HttpErrorLike {
  response?: { data?: { message?: string } };
}

function isHttpErrorLike(value: unknown): value is HttpErrorLike {
  return typeof value === "object" && value !== null && "response" in value;
}

function statusLabel(status: string): string {
  const s = (status || "").toUpperCase();
  if (["VIGENTE", "VALID", "ACTIVE", "EMITIDO"].includes(s)) return "Vigente";
  if (["CANCELLED", "ANULADO", "REFUNDED"].includes(s)) return "Anulado";
  if (["USED", "USADO", "REDEEMED"].includes(s)) return "Usado";
  return status;
}

function statusClass(status: string): string {
  const s = (status || "").toUpperCase();
  if (["VIGENTE", "VALID", "ACTIVE", "EMITIDO"].includes(s)) return "bg-green-100 text-green-700";
  if (["USED", "USADO", "REDEEMED"].includes(s)) return "bg-gray-200 text-gray-600";
  return "bg-red-100 text-red-700";
}

function formatEventDate(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("es-PE", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function isEventFuture(value: string): boolean {
  if (!value) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.getTime() > Date.now();
}

interface TicketGroup {
  key: string;
  orderId?: string | number;
  items: BuyerTicket[];
}

export default function MisTicketsPage() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<BuyerTicket[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [refundingKey, setRefundingKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    getMyTickets()
      .then((data) => { if (!cancelled) setTickets(data); })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = isHttpErrorLike(err) ? err.response?.data?.message : undefined;
        setError(message || "No se pudieron cargar tus entradas. El módulo de tickets del comprador puede no estar disponible en el backend.");
      });
    return () => { cancelled = true; };
  }, [user, refresh]);

  const groups = useMemo<TicketGroup[]>(() => {
    const map = new Map<string, BuyerTicket[]>();
    for (const ticket of tickets ?? []) {
      const key = ticket.orderId != null ? String(ticket.orderId) : `ticket-${ticket.id}`;
      const current = map.get(key) ?? [];
      current.push(ticket);
      map.set(key, current);
    }
    return Array.from(map.entries()).map(([key, items]) => ({
      key,
      orderId: items[0]?.orderId,
      items,
    }));
  }, [tickets]);

  const canRefund = (group: TicketGroup): boolean =>
    group.orderId != null &&
    group.items.length > 0 &&
    group.items.every(
      (ticket) =>
        ["VIGENTE", "VALID", "ACTIVE", "EMITIDO"].includes(ticket.status.toUpperCase()) &&
        isEventFuture(ticket.eventDate)
    );

  const handleRefund = async (group: TicketGroup) => {
    if (group.orderId == null) return;

    const confirmed = window.confirm(
      "¿Reembolsar esta compra? Se anularán todas sus entradas y se repondrá el cupo. Esta acción no se puede deshacer."
    );
    if (!confirmed) return;

    setFeedback(null);
    try {
      setRefundingKey(group.key);
      await refundOrder(group.orderId);
      setFeedback({
        type: "success",
        message: `La compra #${group.orderId} fue reembolsada y sus entradas quedaron anuladas.`,
      });
      setTickets(null);
      setRefresh((r) => r + 1);
    } catch (err: unknown) {
      const message = isHttpErrorLike(err) ? err.response?.data?.message : undefined;
      setFeedback({
        type: "error",
        message: message || "No se pudo procesar el reembolso. Inténtalo de nuevo.",
      });
    } finally {
      setRefundingKey(null);
    }
  };

  const loading = user !== null && tickets === null && !error;

  const header = (
    <div className="flex items-center gap-3 mb-6">
      <Ticket className="h-8 w-8 text-indigo-600" />
      <h1 className="text-3xl font-extrabold text-slate-900">Mis Entradas</h1>
    </div>
  );

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10">
        {header}
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-slate-600 mb-4">Inicia sesión para ver tus entradas.</p>
          <Link to="/login" className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg">Iniciar sesión</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {header}

      {feedback && (
        <div
          className={`mb-6 flex items-center gap-3 rounded-xl border p-4 text-sm font-medium ${
            feedback.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {loading && <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"><p className="text-slate-600">Cargando tus entradas...</p></div>}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
          <p className="text-red-700 mb-4">{error}</p>
          <button onClick={() => { setError(null); setTickets(null); setRefresh((r) => r + 1); }} className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg">Reintentar</button>
        </div>
      )}

      {!loading && !error && tickets?.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-slate-600 mb-4">Aún no tienes entradas. ¡Compra desde el catálogo!</p>
          <Link to="/" className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg">Ver eventos</Link>
        </div>
      )}

      {!loading && !error && groups.length > 0 && (
        <ul className="grid grid-cols-1 gap-4">
          {groups.map((group) => (
            <li key={group.key} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    Compra {group.orderId != null ? `#${group.orderId}` : ""}
                  </p>
                  <p className="text-xs text-slate-500">
                    {group.items.length} {group.items.length === 1 ? "entrada" : "entradas"}
                  </p>
                </div>

                {canRefund(group) && (
                  <button
                    type="button"
                    onClick={() => handleRefund(group)}
                    disabled={refundingKey === group.key}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-red-700 disabled:opacity-60 transition"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {refundingKey === group.key ? "Procesando..." : "Reembolsar compra"}
                  </button>
                )}
              </div>

              <ul className="divide-y divide-slate-100">
                {group.items.map((ticket) => (
                  <li key={String(ticket.id)} className="py-3">
                    <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${statusClass(ticket.status)}`}>
                      {statusLabel(ticket.status)}
                    </span>
                    <h2 className="mt-2 font-display font-extrabold text-lg text-slate-900">{ticket.eventTitle}</h2>
                    <p className="text-sm text-slate-600">{ticket.ticketType}</p>
                    <p className="text-sm text-slate-500">{formatEventDate(ticket.eventDate)}{ticket.venue ? ` · ${ticket.venue}` : ""}</p>
                    <p className="mt-1 text-xs text-slate-400">Entrada #{String(ticket.id)}</p>
                    {ticket.code ? <p className="mt-2 font-mono text-xs text-slate-500 break-all">Código: {ticket.code}</p> : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
