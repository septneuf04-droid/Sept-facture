"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  User,
  Building2,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { registerUserAction } from "@/app/actions/auth";
import { PasswordField } from "@/components/auth/PasswordField";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (!acceptTerms) {
      setErrorMessage("Veuillez accepter les conditions d'utilisation.");
      return;
    }

    setIsLoading(true);

    try {
      const result = await registerUserAction({
        fullName,
        companyName,
        email,
        password,
        confirmPassword,
      });

      if (!result.success) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setErrorMessage(result.message || "Veuillez vérifier les informations saisies.");
      } else {
        setIsSuccess(true);
      }
    } catch {
      setErrorMessage("Une erreur inattendue est survenue.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-5 text-center py-4 animate-in fade-in">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center shadow-xs">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
            Vérifiez votre boîte mail
          </h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto leading-relaxed">
            Un email contenant un lien de confirmation sécurisé a été envoyé à{" "}
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">{email}</span>.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700 text-left text-xs text-neutral-600 dark:text-neutral-300 space-y-1.5">
          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
            Prochaines étapes :
          </p>
          <ul className="list-disc pl-4 space-y-1 text-[11px] text-neutral-500 dark:text-neutral-400">
            <li>Ouvrez l&apos;email de validation expédié par Sept-facture</li>
            <li>Cliquez sur le lien pour valider votre adresse</li>
            <li>Connectez-vous pour commencer à émettre vos factures conformes</li>
          </ul>
        </div>

        <div className="pt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C85FF] hover:bg-[#6B74F5] text-[#1C184B] text-xs font-bold transition-all shadow-sm"
          >
            <span>Aller à la connexion</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="space-y-1.5 text-center">
        <h1 className="text-xl sm:text-2xl font-black text-[#0F172A] dark:text-white tracking-tight">
          Créer votre compte
        </h1>
        <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400">
          Démarrez gratuitement en moins d&apos;une minute
        </p>
      </div>

      {/* Message d'erreur global */}
      {errorMessage && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" aria-hidden="true" />
          <span className="flex-1">{errorMessage}</span>
        </div>
      )}

      {/* Formulaire d'inscription */}
      <form onSubmit={handleSignUp} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="notched-input-group">
            <label htmlFor="fullName" className="notched-label">
              Nom complet *
            </label>
            <div className="relative">
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jean Mukendi"
                autoComplete="name"
                className="notched-input pr-10 text-neutral-900 dark:text-white"
              />
              <User className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>
            {fieldErrors.fullName && (
              <p className="text-xs text-rose-500 font-medium mt-1">{fieldErrors.fullName}</p>
            )}
          </div>

          <div className="notched-input-group">
            <label htmlFor="companyName" className="notched-label">
              Entreprise *
            </label>
            <div className="relative">
              <input
                id="companyName"
                name="companyName"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Katanga Services"
                autoComplete="organization"
                className="notched-input pr-10 text-neutral-900 dark:text-white"
              />
              <Building2 className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            </div>
            {fieldErrors.companyName && (
              <p className="text-xs text-rose-500 font-medium mt-1">{fieldErrors.companyName}</p>
            )}
          </div>
        </div>

        <div className="notched-input-group">
          <label htmlFor="signup-email" className="notched-label">
            Email professionnel *
          </label>
          <div className="relative">
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@entreprise.cd"
              autoComplete="email"
              className="notched-input pr-10 text-neutral-900 dark:text-white"
            />
            <Mail className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          </div>
          {fieldErrors.email && (
            <p className="text-xs text-rose-500 font-medium mt-1">{fieldErrors.email}</p>
          )}
        </div>

        {/* Champ mot de passe fort avec jauge et critères dynamiques */}
        <PasswordField
          id="signup-password"
          name="password"
          label="Mot de passe"
          value={password}
          onChange={setPassword}
          placeholder="12 caractères minimum"
          autoComplete="new-password"
          error={fieldErrors.password}
          showStrengthMeter={true}
        />

        {/* Confirmation du mot de passe */}
        <div className="space-y-1">
          <PasswordField
            id="confirm-password"
            name="confirmPassword"
            label="Confirmer le mot de passe"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Répétez le mot de passe"
            autoComplete="new-password"
            error={fieldErrors.confirmPassword}
            showStrengthMeter={false}
          />
          {confirmPassword.length > 0 && !fieldErrors.confirmPassword && (
            <p
              aria-live="polite"
              className={`text-[11px] font-medium px-1 ${
                password === confirmPassword
                  ? "text-[#1C184B] dark:text-[#4ADE80]"
                  : "text-rose-500"
              }`}
            >
              {password === confirmPassword
                ? "Les mots de passe correspondent"
                : "Les mots de passe ne correspondent pas"}
            </p>
          )}
        </div>

        {/* CGU */}
        <div className="flex items-start gap-2.5 pt-1 text-xs text-neutral-600 dark:text-neutral-400">
          <input
            id="accept-terms"
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-0.5 rounded border-neutral-300 text-[#5B64E0] focus:ring-[#7C85FF]"
          />
          <label htmlFor="accept-terms" className="leading-snug select-none cursor-pointer">
            J&apos;accepte les{" "}
            <Link href="/terms" className="text-[#5B64E0] dark:text-[#4ADE80] font-semibold hover:underline">
              Conditions Générales
            </Link>{" "}
            et la{" "}
            <Link href="/privacy" className="text-[#5B64E0] dark:text-[#4ADE80] font-semibold hover:underline">
              Politique de Confidentialité
            </Link>
            .
          </label>
        </div>

        {/* Bouton d'action */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-4 rounded-xl bg-[#7C85FF] hover:bg-[#6B74F5] text-[#1C184B] text-xs sm:text-[13px] font-bold transition-all shadow-sm shadow-[#7C85FF]/25 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Création en cours...</span>
            </>
          ) : (
            <>
              <span>Créer mon compte</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {/* Pied de page vers login */}
      <div className="text-center text-xs text-neutral-600 dark:text-neutral-400 pt-3 border-t border-neutral-100 dark:border-neutral-800">
        Vous avez déjà un compte ?{" "}
        <Link
          href="/login"
          className="font-bold text-[#5B64E0] dark:text-[#4ADE80] hover:underline"
        >
          Se connecter
        </Link>
      </div>
    </div>
  );
}
