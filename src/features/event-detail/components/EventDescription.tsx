interface EventDescriptionProps {
  description: string;
}

/** Tarjeta con la descripción completa del evento. */
export default function EventDescription({ description }: EventDescriptionProps) {
  return (
    <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-sm p-6 sm:p-7 min-w-0">
      <h2 className="text-base font-bold text-on-surface mb-3">
        Descripción del evento
      </h2>
      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed whitespace-pre-line wrap-break-word">
        {description}
      </p>
    </section>
  );
}
