import { Link } from "react-router-dom";

/** Migas de pan con rutas reales al catálogo. */
export default function Breadcrumbs({ title }: { title: string }) {
  return (
    <nav
      aria-label="Ruta de navegación"
      className="flex items-center gap-2 text-xs font-medium text-outline mb-4 min-w-0 overflow-x-auto whitespace-nowrap"
    >
      <Link to="/" className="hover:text-primary transition-colors shrink-0">
        Inicio
      </Link>
      <span className="text-outline-variant shrink-0">/</span>
      <Link to="/" className="hover:text-primary transition-colors shrink-0">
        Eventos
      </Link>
      <span className="text-outline-variant shrink-0">/</span>
      <span className="text-on-surface font-semibold truncate">{title}</span>
    </nav>
  );
}
