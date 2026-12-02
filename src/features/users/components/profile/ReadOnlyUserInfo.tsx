import type { AuthUser } from "@/shared/types/auth.types";
import { Lock, User, Mail, ShieldAlert } from "lucide-react";

interface ReadOnlyUserInfoProps {
  user: AuthUser;
}

export default function ReadOnlyUserInfo({ user }: ReadOnlyUserInfoProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">

      {/* Encabezado de Sección */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Datos de Identidad</h3>
            <p className="text-xs text-slate-500">Información que identifica tu cuenta</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-xs font-semibold text-slate-600 border border-slate-200">
          <Lock className="h-3 w-3 text-slate-400" />
          Solo Lectura
        </span>
      </div>

      {/* Aviso informativo de seguridad */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50/80 border border-amber-200/70 text-amber-900 text-xs leading-relaxed">
        <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Datos protegidos:</span> El correo electrónico y el DNI no se pueden modificar, ya que identifican tu cuenta y tu identidad.
        </div>
      </div>

      {/* Grid de Campos en Solo Lectura */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Correo Electrónico */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Correo Electrónico
          </label>
          <div className="relative">
            <input
              type="email"
              readOnly
              disabled
              value={user.email || "No registrado"}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 cursor-not-allowed select-none focus:outline-none"
            />
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>
        </div>

        {/* Número de Documento */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Número de Documento (DNI)
          </label>
          <div className="relative">
            <input
              type="text"
              readOnly
              disabled
              value={user.documentNumber || "No registrado"}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 cursor-not-allowed select-none focus:outline-none"
            />
            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>
        </div>

      </div>
    </div>
  );
}
