/** Políticas y condiciones de acceso conservadas de la ficha anterior. */
export default function EventPolicies() {
  return (
    <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-sm p-6 sm:p-7 min-w-0">
      <h2 className="text-base font-bold text-on-surface mb-3">
        Políticas del evento
      </h2>
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3 rounded-xl bg-surface-container-low p-4 min-w-0">
          <span className="material-symbols-outlined text-primary text-[24px] shrink-0">
            verified_user
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-on-surface">
              Entradas nominadas e intransferibles
            </h3>
            <p className="text-sm text-on-surface-variant wrap-break-word">
              Cada entrada se emite con nombre, apellidos y documento
              (DNI/CE/Pasaporte) del asistente final. El cambio de titular es
              gratuito hasta 48h antes del evento.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl bg-surface-container-low p-4 min-w-0">
          <span className="material-symbols-outlined text-secondary text-[24px] shrink-0">
            security
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-on-surface">
              Acceso con entrada digital
            </h3>
            <p className="text-sm text-on-surface-variant wrap-break-word">
              Presenta tu entrada desde “Mis tickets”. La validación automática
              con QR dinámico estará disponible próximamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
