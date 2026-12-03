"use client";

import { useSignIn } from "@clerk/nextjs";
import { useState } from "react";
import { Input } from "@repo/design_system/components/ui/input";
import { Button } from "@repo/design_system/components/ui/button";
import { useT } from "@repo/design_system/i18n/store";

export function SignInForm() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const t = useT();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"start" | "verify">("start");

  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (!isLoaded) return;
    try {
      await signIn.create({ identifier: email });
      setStep("verify");
    } catch (err) {
      setError(err.errors?.[0]?.message || "Failed to send code");
    }
  };

  const handleVerify = async () => {
    if (!isLoaded) return;
    try {
      const result = await signIn.attemptFirstFactor({
        strategy: "email_code",
        code,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        window.location.href = "/"; // Or use next/router if preferred
      }
    } catch (err) {
      setError(err.errors?.[0]?.message || "Verification failed");
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-bold">{t("Entrar", "Sign in")}</h2>

      {step === "start" && (
        <>
          <Input
            placeholder={t("Seu email", "Your email")}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button onClick={handleSignIn}>{t("Enviar código", "Send code")}</Button>
        </>
      )}

      {step === "verify" && (
        <>
          <Input
            placeholder={t("Código de verificação", "Verification code")}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button onClick={handleVerify}>{t("Verificar", "Verify")}</Button>
        </>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
