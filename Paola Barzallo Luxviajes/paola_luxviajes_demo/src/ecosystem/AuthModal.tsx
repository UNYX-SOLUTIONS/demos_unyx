import { useEffect, useState, type FormEvent } from "react";
import { Check, Eye, EyeOff, X } from "lucide-react";

import { usePaoEcosystem } from "./store";

export function AuthModal() {
  const {
    authOpen,
    authMode,
    closeAuth,
    setAuthMode,
    loginDemo,
  } = usePaoEcosystem();
  const [email, setEmail] = useState("demo@paobarzallo.com");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (!authOpen) return;

    setError("");
    setLoading(false);
    setSuccess("");
    setExpired(false);
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
  }, [authMode, authOpen]);

  useEffect(() => {
    if (!authOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAuth();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [authOpen, closeAuth]);

  if (!authOpen) return null;

  const titles: Record<typeof authMode, string> = {
    login: "Qué gusto tenerte de vuelta.",
    register: "Crea tu cuenta.",
    recover: "Recupera tu acceso.",
    activate: "Activa tu cuenta.",
    reset: "Crea una nueva contraseña.",
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (authMode === "login") {
      if (!email.trim() || password.length < 4) {
        setError("Revisa tu correo y contraseña para continuar.");
        return;
      }
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setSuccess("Sesión iniciada correctamente.");
        window.setTimeout(() => loginDemo(email), 700);
      }, 600);
      return;
    }

    if (authMode === "register") {
      if (!firstName.trim() || !lastName.trim() || !email.trim() || password.length < 6) {
        setError("Completa tus datos y usa una contraseña de al menos 6 caracteres.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden.");
        return;
      }
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setSuccess("Tu cuenta de demostración está lista.");
        window.setTimeout(() => loginDemo(email), 700);
      }, 600);
      return;
    }

    if (authMode === "recover") {
      if (!email.trim()) {
        setError("Escribe el correo asociado a tu cuenta.");
        return;
      }
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setSuccess("Si el correo existe, enviaremos las instrucciones.");
      }, 600);
      return;
    }

    if (authMode === "activate" || authMode === "reset") {
      if (password.length < 6) {
        setError("La contraseña debe tener al menos 6 caracteres.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden.");
        return;
      }
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setSuccess(
          authMode === "activate"
            ? "Cuenta activada. Ya puedes iniciar sesión."
            : "Contraseña actualizada correctamente."
        );
      }, 600);
    }
  };

  const fieldClass =
    "w-full rounded-sm border border-pao-wine/20 bg-pao-surface px-4 py-3 font-pao-body text-sm text-pao-ink outline-none transition-colors focus:border-pao-wine";

  return (
    <div
      className="pao-demo fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pao-auth-title"
    >
      <button
        type="button"
        aria-label="Cerrar"
        className="pao-eco-overlay absolute inset-0 bg-pao-wine/55 backdrop-blur-[2px]"
        onClick={closeAuth}
      />

      <div className="pao-modal-panel relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-sm bg-pao-ivory p-6 text-pao-ink shadow-[0_24px_70px_-24px_rgba(57,12,14,0.5)] sm:p-8">
        <button
          type="button"
          onClick={closeAuth}
          aria-label="Cerrar inicio de sesión"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center text-pao-wine/60 transition-colors hover:text-pao-wine"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
          Tu cuenta
        </span>
        <h2
          id="pao-auth-title"
          className="mt-2 max-w-[18rem] font-pao-display text-3xl leading-[1.05] text-pao-wine"
        >
          {titles[authMode]}
        </h2>

        {expired ? (
          <div className="mt-6 space-y-4">
            <p className="font-pao-body text-sm leading-6 text-pao-muted">
              El enlace ha expirado por seguridad. Solicita uno nuevo para
              continuar.
            </p>
            <button
              type="button"
              onClick={() => {
                setExpired(false);
                setAuthMode("recover");
              }}
              className="pao-eco-button pao-eco-button--wine w-full"
            >
              Solicitar un nuevo enlace
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            {authMode === "register" && (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
                    Nombres
                  </span>
                  <input
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    className={fieldClass}
                    autoComplete="given-name"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
                    Apellidos
                  </span>
                  <input
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    className={fieldClass}
                    autoComplete="family-name"
                  />
                </label>
              </div>
            )}

            {authMode !== "activate" && authMode !== "reset" && (
              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
                  Correo electrónico
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={fieldClass}
                  autoComplete="email"
                />
              </label>
            )}

            {authMode === "activate" && (
              <div className="rounded-sm border border-pao-wine/15 bg-pao-butter/35 p-4">
                <p className="font-pao-body text-sm leading-6 text-pao-wine">
                  Tu compra está asociada a <strong>demo@paobarzallo.com</strong>.
                  Crea una contraseña segura para activar tu cuenta.
                </p>
              </div>
            )}

            {(authMode === "login" ||
              authMode === "register" ||
              authMode === "activate" ||
              authMode === "reset") && (
              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
                  {authMode === "login" ? "Contraseña" : "Nueva contraseña"}
                </span>
                <span className="relative block">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={`${fieldClass} pr-12`}
                    autoComplete={
                      authMode === "login" ? "current-password" : "new-password"
                    }
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-pao-muted transition-colors hover:text-pao-wine"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </span>
              </label>
            )}

            {(authMode === "register" ||
              authMode === "activate" ||
              authMode === "reset") && (
              <label className="block space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pao-muted">
                  Confirmar contraseña
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className={fieldClass}
                  autoComplete="new-password"
                />
              </label>
            )}

            {authMode === "register" && (
              <label className="flex items-start gap-3 font-pao-body text-xs leading-5 text-pao-muted">
                <input type="checkbox" required className="mt-0.5 accent-pao-wine" />
                <span>
                  Acepto los{" "}
                  <a href="/terminos-y-condiciones" className="underline underline-offset-2">
                    Términos y condiciones
                  </a>{" "}
                  y la{" "}
                  <a href="/politica-de-privacidad" className="underline underline-offset-2">
                    Política de privacidad
                  </a>
                  .
                </span>
              </label>
            )}

            {error && (
              <p role="alert" className="font-pao-body text-sm text-[#9e3a32]">
                {error}
              </p>
            )}
            {success && (
              <p
                role="status"
                className="flex items-center gap-2 font-pao-body text-sm text-[#5d6b45]"
              >
                <Check className="h-4 w-4" />
                {success}
              </p>
            )}
            {authMode === "recover" && success && (
              <button
                type="button"
                onClick={() => setAuthMode("reset")}
                className="font-pao-body text-xs font-semibold text-pao-wine underline underline-offset-4"
              >
                Crear una nueva contraseña
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="pao-eco-button pao-eco-button--wine w-full disabled:cursor-wait disabled:opacity-70"
            >
              {loading
                ? "Procesando..."
                : authMode === "login"
                  ? "Iniciar sesión"
                  : authMode === "register"
                    ? "Crear mi cuenta"
                    : authMode === "recover"
                      ? "Enviar instrucciones"
                      : authMode === "activate"
                        ? "Activar mi cuenta"
                        : "Cambiar contraseña"}
            </button>
          </form>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-pao-wine/10 pt-4 font-pao-body text-xs text-pao-muted">
          {authMode === "login" ? (
            <>
              <button
                type="button"
                onClick={() => setAuthMode("recover")}
                className="transition-colors hover:text-pao-wine"
              >
                Olvidé mi contraseña
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className="font-semibold text-pao-wine transition-colors hover:text-pao-wine/70"
              >
                Crear una cuenta
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("activate")}
                className="transition-colors hover:text-pao-wine"
              >
                Activar mi cuenta
              </button>
            </>
          ) : authMode === "register" ? (
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              className="font-semibold text-pao-wine transition-colors hover:text-pao-wine/70"
            >
              Ya tengo una cuenta
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              className="font-semibold text-pao-wine transition-colors hover:text-pao-wine/70"
            >
              Volver a iniciar sesión
            </button>
          )}

          {authMode === "reset" && (
            <button
              type="button"
              onClick={() => setExpired(true)}
              className="transition-colors hover:text-pao-wine"
            >
              Simular enlace expirado
            </button>
          )}
        </div>

        <p className="mt-4 font-pao-body text-[11px] leading-5 text-pao-muted/75">
          Experiencia de demostración. No se crean cuentas ni se envían correos
          reales desde este prototipo.
        </p>
      </div>
    </div>
  );
}
