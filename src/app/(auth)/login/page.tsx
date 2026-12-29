"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/supabase/auth-context";
import {
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { PasswordField } from "@/components/auth/PasswordField";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Vue Mot de passe oublié
  const [isForgotView, setIsForgotView] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [isResetting, setIsResetting] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const { signInWithPassword, resetPasswordForEmail } = useAuth();
  const router = useRouter();

  // Vérifier les paramètres de confirmation email dans l'URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("verified") === "true") {
      setInfoMessage("Votre email est confirmé. Vous pouvez maintenant vous connecter.");
    } else if (params.get("error") === "invalid_or_expired_token") {
      setErrorMessage("Le lien de confirmation est invalide ou a expiré.");
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Veuillez renseigner votre email et mot de passe.");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await signInWithPassword(email.trim(), password);

      if (error) {
        if (error.message.includes("Email not confirmed")) {
          setErrorMessage(
            "Votre adresse email n'est pas encore confirmée. Veuillez vérifier votre messagerie."
          );
          router.push("/verify-email");
        } else {
          setErrorMessage("Email ou mot de passe incorrect.");
        }
        setIsLoading(false);
      } else {
        // Navigation complète pour garantir l'envoi immédiat des cookies de session sans cache routeur obsolète
        window.location.assign("/dashboard");
      }
    } catch {
      setErrorMessage("Une erreur inattendue est survenue.");
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) {
      setErrorMessage("Veuillez renseigner votre adresse email.");
      return;
    }

    setErrorMessage(null);
    setIsResetting(true);
    try {
      await resetPasswordForEmail(resetEmail.trim());
      setResetSent(true);
    } catch {
      setErrorMessage("Erreur de communication avec le serveur.");
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      {isForgotView ? (
        /* Vue Réinitialisation mot de passe */
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="space-y-1.5 text-center">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Mot de passe oublié
            </h1>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Recevez un lien sécurisé pour redéfinir votre mot de passe
            </p>
          </div>

          {resetSent ? (
            <div className="space-y-4 text-center py-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-xs mx-auto leading-relaxed">
                Si un compte correspond à cette adresse, vous recevrez un email contenant les instructions de réinitialisation.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsForgotView(false);
                  setResetSent(false);
                }}
                className="text-xs font-semibold text-[#000000] dark:text-[#4ADE80] hover:underline"
              >
                Retour à la connexion
              </button>
            </div>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="notched-input-group">
                <label htmlFor="reset-email" className="notched-label">
                  Votre adresse email *
                </label>
                <div className="relative">
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="nom@entreprise.cd"
                    className="notched-input text-neutral-900 dark:text-white"
                  />
                  <Mail className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsForgotView(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 text-xs font-semibold transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isResetting}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#000000] hover:bg-[#171717] text-[#FFFFFF] text-xs font-bold transition-all shadow-sm disabled:opacity-50"
                >
                  {isResetting ? "Envoi..." : "Envoyer le lien"}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        /* Vue Connexion Principale */
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="space-y-1.5 text-center">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Connexion à Sept-facture
            </h1>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Accédez à vos entreprises, factures bidevises et règlements
            </p>
          </div>

          {infoMessage && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2.5" role="status">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#000000]" aria-hidden="true" />
              <span className="flex-1">{infoMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" aria-hidden="true" />
              <span className="flex-1">{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3.5">
            <div className="notched-input-group">
              <label htmlFor="login-email" className="notched-label">
                Adresse email *
              </label>
              <div className="relative">
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@entreprise.cd"
                  autoComplete="email"
                  className="notched-input text-neutral-900 dark:text-white"
                />
                <Mail className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <PasswordField
              id="login-password"
              name="password"
              label="Mot de passe"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              showStrengthMeter={false}
            />

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setIsForgotView(true);
                }}
                className="text-xs text-[#000000] dark:text-[#4ADE80] hover:underline font-semibold"
              >
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-[#000000] hover:bg-[#171717] text-[#FFFFFF] text-xs font-bold transition-all shadow-sm shadow-black/15 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Connexion en cours...</span>
                </div>
              ) : (
                <>
                  <span>Se connecter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          <div className="text-center text-xs text-neutral-500 dark:text-neutral-400 pt-2">
            Pas encore de compte ?{" "}
            <Link
              href="/signup"
              className="font-bold text-[#000000] dark:text-[#4ADE80] hover:underline"
            >
              Créer un compte
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
