import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../context/authContext.shared";
import Footer from "../../../shared/layouts/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import EventDescription from "../components/EventDescription";
import EventHero from "../components/EventHero";
import EventPolicies from "../components/EventPolicies";
import PurchaseSummary from "../components/PurchaseSummary";
import TicketTierList from "../components/TicketTierList";
import { getEventDetail, MAX_TICKETS } from "../services/event-detail.service";
import type {
  EventDetailData,
  TicketTierId,
} from "../types/event-detail.types";
import {
  isPromoUser,
  PROMO_DISCOUNT_PCT,
} from "../../events/services/events.service";
import { useCartContext } from "@/features/checkout/hooks/useCartContext";

/**
 * Ficha del evento: cabecera, descripción, entradas, políticas y resumen.
 * Todo sale del backend vía el servicio según el `:id` de la ruta.
 * El descuento de la promo depende del nombre de sesión.
 */
export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clearCart, addToCart } = useCartContext();
  const { isAuthenticated, user } = useAuth();

  // Guarda la cantidad seleccionada por id de entrada
  const [quantities, setQuantities] = useState<Record<TicketTierId, number>>(
    {},
  );

  // Ficha del evento según la ruta
  const [detail, setDetail] = useState<EventDetailData | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;
    getEventDetail(id ?? "")
      .then((data) => {
        if (active) {
          setDetail(data);
          setLoadedId(id ?? "");
          setError(null);
        }
      })
      .catch(() => {
        if (active) {
          setLoadedId(id ?? "");
          setError("Revisa que el servidor esté activo (npm run server).");
        }
      });
    return () => {
      active = false;
    };
  }, [id, reload]);

  // Cargando mientras no esté cargada la ficha del id actual
  // (si el usuario navega a otro evento, loadedId deja de coincidir).
  const loading = loadedId !== id;

  /** Si el usuario inicio sesion, se toma su nombre para validar si aplica la promocion */
  const sessionName =
    isAuthenticated && user
      ? `${user.firstName} ${user.lastName}`.trim()
      : null;

  // Suma o resta entradas validando que no pase el maximo permitido
  const updateQuantity = (tierId: TicketTierId, delta: number) => {
    setQuantities((prev) => {
      const totalSelected = Object.values(prev).reduce(
        (acc, qty) => acc + qty,
        0,
      );
      const currentQty = prev[tierId] ?? 0;
      const newQty = currentQty + delta;

      if (newQty < 0) return prev;
      if (delta > 0 && totalSelected >= MAX_TICKETS) return prev;

      return { ...prev, [tierId]: newQty };
    });
  };

  const handleRetry = () => {
    setLoadedId(null);
    setError(null);
    setReload((n) => n + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-3 px-4 text-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">
          progress_activity
        </span>
        <p className="text-sm text-on-surface-variant">Cargando evento...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-2 px-4 text-center">
        <span className="material-symbols-outlined text-5xl text-outline">
          cloud_off
        </span>
        <h1 className="font-display font-extrabold text-2xl">
          No se pudo cargar el evento
        </h1>
        <p className="text-sm text-on-surface-variant">{error}</p>
        <button
          onClick={handleRetry}
          className="mt-2 px-4 py-2 bg-primary text-on-primary text-sm font-bold rounded-lg"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!detail || detail.tiers.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-2 px-4 text-center">
        <h1 className="font-display font-extrabold text-4xl">
          Evento no disponible
        </h1>
        <p className="text-sm text-on-surface-variant">
          No encontramos información para este evento.
        </p>
        <Link
          to="/"
          className="mt-2 px-4 py-2 bg-primary text-on-primary text-sm font-bold rounded-lg"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  }

  // Calculo de totales para el resumen de compra
  const totalTickets = detail.tiers.reduce(
    (acc, tier) => acc + (quantities[tier.id] ?? 0),
    0,
  );
  const subtotal = detail.tiers.reduce(
    (acc, tier) => acc + tier.price * (quantities[tier.id] ?? 0),
    0,
  );
  const hasPromo = sessionName !== null && isPromoUser(sessionName);
  const discount = hasPromo ? (subtotal * PROMO_DISCOUNT_PCT) / 100 : 0;
  const totals = {
    count: totalTickets,
    subtotal,
    discount,
    total: subtotal - discount,
  };

  const handleProceedToCheckout = () => {
    if (!user) return;
    if (totalTickets === 0) return;

    clearCart();

    detail.tiers.forEach((tier) => {
      const quantity = quantities[tier.id] ?? 0;
      if (quantity > 0) {
        addToCart({
          id_ticket_type: tier.id,
          ticket_name: tier.name,
          event_name: detail.title,
          event_date: detail.eventDate,
          venue: detail.venue,
          unit_price: tier.price,
          quantity,
        });
      }
    });

    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-surface overflow-x-hidden">
      <main className="w-full min-h-screen min-w-0">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 min-w-0">
          <Breadcrumbs title={detail.title} />

          <EventHero
            title={detail.title}
            category={detail.category}
            venue={detail.venue}
            city={detail.city}
            dateLabel={detail.dateLabel}
            timeLabel={detail.timeLabel}
            capacity={detail.capacity}
            image={detail.image}
          />

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start min-w-0">
            <div className="lg:col-span-8 flex flex-col gap-6 min-w-0">
              <EventDescription
                description={
                  detail.description ||
                  `${detail.title}: ${detail.dateLabel} en ${detail.venue}.`
                }
              />
              <TicketTierList
                tiers={detail.tiers}
                quantities={quantities}
                onUpdateQuantity={updateQuantity}
                totalSelected={totalTickets}
                maxTickets={MAX_TICKETS}
              />
              <EventPolicies />
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-24 min-w-0">
              <PurchaseSummary
                totals={totals}
                sessionName={sessionName}
                onCheckout={handleProceedToCheckout}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
