import { useState } from "react";

interface EventHeroProps {
  title: string;
  category?: string;
  venue: string;
  city?: string;
  dateLabel: string;
  timeLabel?: string;
  capacity?: number;
  image?: string;
}

/** Cabecera del evento: banner, título y datos clave. */
export default function EventHero({
  title,
  category,
  venue,
  city,
  dateLabel,
  timeLabel,
  capacity,
  image,
}: EventHeroProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(image && !imgError);
  const place = city && city !== venue ? `${venue}, ${city}` : venue;
  const dateTime = timeLabel ? `${dateLabel} • ${timeLabel}` : dateLabel;

  return (
    <section className="w-full min-w-0">
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-sm overflow-hidden">
        <div className="relative h-60 sm:h-72 md:h-80 w-full overflow-hidden bg-surface-container-high">
          {showImage ? (
            <img
              src={image}
              alt={title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-indigo-900 via-primary to-slate-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-white/30">
                event
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent pointer-events-none"></div>

          {category && (
            <div className="absolute top-4 left-4">
              <span className="bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {category}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight leading-snug wrap-break-word">
            {title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm text-on-surface-variant min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                calendar_month
              </span>
              <span className="font-medium text-on-surface">{dateTime}</span>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                location_on
              </span>
              <span className="truncate">{place}</span>
            </div>
            {capacity !== undefined && (
              <div className="flex items-center gap-2 border-l border-outline-variant/40 pl-4 sm:pl-6 min-w-0">
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                  confirmation_number
                </span>
                <span>
                  Aforo total:{" "}
                  <strong className="text-on-surface font-semibold">
                    {capacity} {capacity === 1 ? "persona" : "personas"}
                  </strong>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
