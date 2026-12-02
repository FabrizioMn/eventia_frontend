import { useState, type FormEvent } from "react";
import type { AuthUser } from "@/shared/types/auth.types";
import {
  User,
  Phone,
  Key,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface UpdateAccountFormProps {
  user: AuthUser;
  onUpdate: (
    updates: {
      firstName?: string;
      lastName?: string;
      cellphone?: string;
      currentPassword?: string;
      password?: string;
    }
  ) => Promise<void>;
}

export default function UpdateAccountForm({
  user,
  onUpdate,
}: UpdateAccountFormProps) {
  const [firstName, setFirstName] = useState(user.firstName || "");

  const [lastName, setLastName] = useState(user.lastName || "");

  const [cellphone, setCellphone] = useState(user.phoneNumber || "");

  const [changePassword, setChangePassword] =
    useState(false);

  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setError(null);
    setSuccessMessage(null);

    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const trimmedCellphone = cellphone.trim();

    // Validar nombres y apellidos
    if (!trimmedFirstName) {
      setError("El nombre no puede estar vacío.");
      return;
    }

    if (!trimmedLastName) {
      setError("El apellido no puede estar vacío.");
      return;
    }

    // El celular es opcional, pero si se ingresa debe tener el formato correcto
    if (trimmedCellphone && !/^9\d{8}$/.test(trimmedCellphone)) {
      setError(
        "El celular debe tener 9 dígitos y comenzar con 9 (ejemplo: 987654321)."
      );
      return;
    }

    // Validaciones para cambio de contraseña
    if (changePassword) {
      if (!currentPassword) {
        setError(
          "Ingresa tu contraseña actual para autorizar el cambio."
        );
        return;
      }

      if (!newPassword) {
        setError(
          "Ingresa tu nueva contraseña."
        );
        return;
      }

      if (newPassword.length < 6) {
        setError(
          "La nueva contraseña debe tener al menos 6 caracteres."
        );
        return;
      }

      if (newPassword !== confirmPassword) {
        setError(
          "La nueva contraseña y la confirmación no coinciden."
        );
        return;
      }
    }

    // Determinar qué cambió
    const firstNameChanged =
      trimmedFirstName !== (user.firstName || "").trim();

    const lastNameChanged =
      trimmedLastName !== (user.lastName || "").trim();

    const cellphoneChanged =
      trimmedCellphone !== (user.phoneNumber || "").trim();

    const passwordChanged =
      changePassword &&
      newPassword.length > 0;

    // No hay cambios
    if (
      !firstNameChanged &&
      !lastNameChanged &&
      !cellphoneChanged &&
      !passwordChanged
    ) {
      setError("No has realizado cambios en tus datos.");
      return;
    }

    try {
      setIsLoading(true);

      // Preparar datos para enviar al servicio
      const updates: {
        firstName?: string;
        lastName?: string;
        cellphone?: string;
        currentPassword?: string;
        password?: string;
      } = {};

      if (firstNameChanged) {
        updates.firstName = trimmedFirstName;
      }

      if (lastNameChanged) {
        updates.lastName = trimmedLastName;
      }

      if (cellphoneChanged) {
        updates.cellphone = trimmedCellphone;
      }

      if (passwordChanged) {
        updates.currentPassword = currentPassword;
        updates.password = newPassword;
      }

      // Enviar actualización al servicio
      await onUpdate(updates);

      // Mostrar mensaje de éxito
      setSuccessMessage(
        "¡Tus datos personales han sido actualizados exitosamente!"
      );

      // Normalizar valores locales
      setFirstName(trimmedFirstName);
      setLastName(trimmedLastName);
      setCellphone(trimmedCellphone);

      // Limpiar campos de contraseña
      if (passwordChanged) {
        setChangePassword(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setShowCurrentPassword(false);
        setShowNewPassword(false);
        setShowConfirmPassword(false);
      }
    } catch (err: unknown) {
      if (
        err instanceof Error &&
        err.message === "INVALID_CURRENT_PASSWORD"
      ) {
        setError(
          "La contraseña actual ingresada es incorrecta."
        );
      } else {
        setError(
          err instanceof Error && err.message && err.message !== "NOT_AVAILABLE"
            ? err.message
            : "Ocurrió un error al actualizar los datos. Inténtalo de nuevo."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">

      {/* Encabezado de Sección */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
            <User className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Editar Datos Personales
            </h3>

            <p className="text-xs text-slate-500">
              Puedes modificar tus nombres, apellidos, celular y contraseña
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-xs font-semibold text-emerald-700 border border-emerald-200/80">
          Editable
        </span>
      </div>

      {/* Alerta de Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium animate-fadeIn">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Alerta de Éxito */}
      {successMessage && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium animate-fadeIn">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Formulario */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* Nombres y Apellidos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="user-first-name-input"
              className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
            >
              Nombres
            </label>

            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

              <input
                id="user-first-name-input"
                type="text"
                value={firstName}
                onChange={(e) =>
                  setFirstName(e.target.value)
                }
                placeholder="Tus nombres"
                disabled={isLoading}
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="user-last-name-input"
              className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
            >
              Apellidos
            </label>

            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

              <input
                id="user-last-name-input"
                type="text"
                value={lastName}
                onChange={(e) =>
                  setLastName(e.target.value)
                }
                placeholder="Tus apellidos"
                disabled={isLoading}
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Campo Celular */}
        <div>
          <label
            htmlFor="user-cellphone-input"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
          >
            Celular
          </label>

          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

            <input
              id="user-cellphone-input"
              type="tel"
              inputMode="numeric"
              value={cellphone}
              onChange={(e) =>
                setCellphone(e.target.value.replace(/\D/g, "").slice(0, 9))
              }
              placeholder="987654321"
              disabled={isLoading}
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
            />
          </div>

          <p className="mt-1 text-[11px] text-slate-500">
            Opcional. 9 dígitos y debe comenzar con 9.
          </p>
        </div>

        {/* Separador y Checkbox Cambiar Contraseña */}
        <div className="pt-2 border-t border-slate-100">
          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={changePassword}
              onChange={(e) => {
                setChangePassword(
                  e.target.checked
                );

                if (!e.target.checked) {
                  setCurrentPassword("");
                  setNewPassword("");
                  setConfirmPassword("");
                  setError(null);
                }
              }}
              disabled={isLoading}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />

            <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Key className="h-4 w-4 text-indigo-600" />
              ¿Deseas cambiar tu contraseña?
            </span>
          </label>
        </div>

        {/* Campos de Contraseña */}
        {changePassword && (
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-5 space-y-4 animate-fadeIn">

            {/* Contraseña Actual */}
            <div>
              <label
                htmlFor="current-pass-input"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Contraseña Actual
              </label>

              <div className="relative">
                <input
                  id="current-pass-input"
                  type={
                    showCurrentPassword
                      ? "text"
                      : "password"
                  }
                  value={currentPassword}
                  onChange={(e) =>
                    setCurrentPassword(
                      e.target.value
                    )
                  }
                  placeholder="••••••••"
                  disabled={isLoading}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowCurrentPassword(
                      !showCurrentPassword
                    )
                  }
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 disabled:cursor-not-allowed"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Nueva Contraseña */}
              <div>
                <label
                  htmlFor="new-pass-input"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Nueva Contraseña
                </label>

                <div className="relative">
                  <input
                    id="new-pass-input"
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(
                        e.target.value
                      )
                    }
                    placeholder="Mínimo 6 caracteres"
                    disabled={isLoading}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword(
                        !showNewPassword
                      )
                    }
                    disabled={isLoading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 disabled:cursor-not-allowed"
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirmar Nueva Contraseña */}
              <div>
                <label
                  htmlFor="confirm-pass-input"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Confirmar Nueva Contraseña
                </label>

                <div className="relative">
                  <input
                    id="confirm-pass-input"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(
                        e.target.value
                      )
                    }
                    placeholder="Repite la contraseña"
                    disabled={isLoading}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition disabled:bg-slate-50 disabled:cursor-not-allowed"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    disabled={isLoading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 disabled:cursor-not-allowed"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Botón de envío */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60 transition"
          >
            <Save className="h-4 w-4" />

            {isLoading
              ? "Guardando..."
              : "Guardar Cambios"}
          </button>
        </div>

      </form>
    </div>
  );
}
