import { useState } from "react";

import { demoUser } from "./data";
import { AccountLayout } from "./AccountLayout";
import { usePaoEcosystem } from "./store";
import { EcoField, EcoInput, PrimaryButton } from "./ui";

export function AccountProfilePage() {
  const { user, openAuth } = usePaoEcosystem();
  const accountUser = user ?? demoUser;
  const [firstName, setFirstName] = useState(accountUser.firstName);
  const [lastName, setLastName] = useState(accountUser.lastName);
  const [email, setEmail] = useState(accountUser.email);
  const [phone, setPhone] = useState(accountUser.phone);
  const [idType, setIdType] = useState(accountUser.idType);
  const [idNumber, setIdNumber] = useState(accountUser.idNumber);
  const [billingName, setBillingName] = useState(accountUser.billingName);
  const [newsletter, setNewsletter] = useState(accountUser.newsletter);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const save = () => {
    setSaved(false);
    setError("");
    if (!firstName.trim() || !lastName.trim() || !email.includes("@")) {
      setError("Revisa tu nombre y correo antes de guardar.");
      return;
    }
    setSaved(true);
  };

  return (
    <AccountLayout
      active="perfil"
      title="Mi perfil"
      description="Tus datos personales, de facturación y preferencias."
    >
      <div className="mt-8 space-y-10">
        <section>
          <h3 className="font-pao-display text-2xl text-pao-wine">
            Información personal
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <EcoField label="Nombres" htmlFor="account-first-name">
              <EcoInput
                id="account-first-name"
                value={firstName}
                onChange={setFirstName}
                autoComplete="given-name"
              />
            </EcoField>
            <EcoField label="Apellidos" htmlFor="account-last-name">
              <EcoInput
                id="account-last-name"
                value={lastName}
                onChange={setLastName}
                autoComplete="family-name"
              />
            </EcoField>
            <EcoField label="Correo electrónico" htmlFor="account-email">
              <EcoInput
                id="account-email"
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
              />
            </EcoField>
            <EcoField label="Teléfono" htmlFor="account-phone">
              <EcoInput
                id="account-phone"
                type="tel"
                value={phone}
                onChange={setPhone}
                autoComplete="tel"
              />
            </EcoField>
          </div>
        </section>

        <section className="border-t border-pao-wine/15 pt-7">
          <h3 className="font-pao-display text-2xl text-pao-wine">
            Información de facturación
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <EcoField label="Tipo de identificación" htmlFor="account-id-type">
              <select
                id="account-id-type"
                value={idType}
                onChange={(event) => setIdType(event.target.value)}
                className="w-full rounded-sm border border-pao-wine/20 bg-pao-surface px-4 py-3 font-pao-body text-sm text-pao-ink outline-none transition-colors focus:border-pao-wine"
              >
                <option>Cédula</option>
                <option>Pasaporte</option>
                <option>RUC</option>
              </select>
            </EcoField>
            <EcoField label="Número de identificación" htmlFor="account-id-number">
              <EcoInput
                id="account-id-number"
                value={idNumber}
                onChange={setIdNumber}
              />
            </EcoField>
            <EcoField
              label="Nombre o razón social"
              htmlFor="account-billing-name"
              className="sm:col-span-2"
            >
              <EcoInput
                id="account-billing-name"
                value={billingName}
                onChange={setBillingName}
              />
            </EcoField>
          </div>
        </section>

        <section className="border-t border-pao-wine/15 pt-7">
          <h3 className="font-pao-display text-2xl text-pao-wine">Seguridad</h3>
          <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
            Para cuidar tu cuenta, la contraseña no se muestra ni se envía por
            correo.
          </p>
          <PrimaryButton
            tone="outline"
            className="mt-4"
            onClick={() => openAuth("reset")}
          >
            Cambiar contraseña
          </PrimaryButton>
        </section>

        <section className="border-t border-pao-wine/15 pt-7">
          <h3 className="font-pao-display text-2xl text-pao-wine">
            Preferencias
          </h3>
          <label className="mt-4 flex items-start gap-3 font-pao-body text-sm leading-6 text-pao-muted">
            <input
              type="checkbox"
              checked={newsletter}
              onChange={(event) => setNewsletter(event.target.checked)}
              className="mt-1 accent-pao-wine"
            />
            <span>
              Quiero recibir novedades, recomendaciones y recursos de Pao
              Barzallo. Puedo darme de baja cuando quiera.
            </span>
          </label>
        </section>

        <div className="border-t border-pao-wine/15 pt-6">
          {error && (
            <p role="alert" className="mb-3 font-pao-body text-sm text-[#9e3a32]">
              {error}
            </p>
          )}
          {saved && (
            <p role="status" className="mb-3 font-pao-body text-sm text-[#5d6b45]">
              Cambios guardados en la vista de demostración.
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <PrimaryButton onClick={save}>Guardar cambios</PrimaryButton>
            <a
              href="/politica-de-privacidad"
              className="font-pao-body text-xs text-pao-muted underline underline-offset-4 transition-colors hover:text-pao-wine"
            >
              Política de privacidad
            </a>
          </div>
        </div>
      </div>
    </AccountLayout>
  );
}
