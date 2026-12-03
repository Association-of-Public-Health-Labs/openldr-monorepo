"use client";

import { useSignUp } from "@clerk/nextjs";
import { useRef, useState } from "react";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/design_system/components/ui/card";
import { Input } from "@repo/design_system/components/ui/input";
import { Button } from "@repo/design_system/components/ui/button";

import { ChevronsUpDown, Plus } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@repo/design_system/components/ui/dropdown-menu"

import {Logo} from "@repo/design_system/app/atoms/images/Logo"
import { Separator } from "@repo/design_system/components/ui/separator"; 
import { useT } from "@repo/design_system/i18n/store";
import type { Localized } from "@repo/design_system/i18n/locale";

const dashboards = [
  {
    name: { pt: "Portal de Tuberculose", en: "Tuberculosis Portal" } as Localized,
    slug: "TB",
    category: "GenXpert",
  },
  {
    name: { pt: "Portal de DPI", en: "EID Portal" } as Localized,
    slug: "DPI",
    category: "HIV/SIDA",
  },
  {
    name: { pt: "Portal de Carga Viral", en: "Viral Load Portal" } as Localized,
    slug: "CV",
    category: "HIV/SIDA",
  },
]

export function SignUpForm() {
  const { signUp, isLoaded } = useSignUp();
  const t = useT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"start" | "verify">("start");
  const [error, setError] = useState<string | null>(null);
  const [selectedDashboard, setSelectedDashboard] = useState<typeof dashboards[number]>(dashboards[0]);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Google OAuth handler
  function handleGoogleSignUp() {
    if (!isLoaded) return;
    signUp.authenticateWithRedirect({
      strategy: "oauth_google",
      redirectUrl: "/",
      redirectUrlComplete: "/",
    });
  }

  // // Email/password sign up handler
  async function handleSignUp() {
    if (!isLoaded) return;
    setError(null);
    try {
      await signUp.create({
        emailAddress: email,
        password,
      });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setStep("verify");
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Sign up failed");
    }
  }

  // // Email code verification handler
  async function handleVerify() {
    if (!isLoaded) return;
    setError(null);
    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      if (result.status === "complete") {
        window.location.href = "/";
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Verification failed");
    }
  }

  return (
    <div className="relative min-h-screen w-full flex">
      {/* Background Illustration */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg5.jpg"
          alt="Sign up illustration"
          fill
          style={{ objectFit: "cover" }}
          className="w-full h-full"
          priority
        />
      </div>

      {/* Right-side Form */} 
      <div className="absolute right-0 bottom-0 top-0 z-10 flex  items-center justify-center px-10">
        <Card className="w-full h-[70%] max-w-lg rounded-4xl shadow-lg border-0 py-8 px-4 md:px-10">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-2">
              <Logo width={80} />
            </div>
            <CardTitle className="text-center text-xl font-bold text-[#222]">
              {t("Republica de Moçambique", "Republic of Mozambique")}
            </CardTitle>
            <CardTitle className="text-center text-xl font-bold text-[#222]">
              {t("Ministério da Saúde", "Ministry of Health")}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            {step === "start" && (
              <>
                <form
                  className="space-y-4"
                  onSubmit={e => {
                    e.preventDefault();
                    handleSignUp();
                  }}
                >
                  <DropdownMenu>
                    <DropdownMenuTrigger className="w-full" asChild>
                      <Button
                        ref={triggerRef}
                        size="lg"
                        variant="outline"
                        className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground py-7 rounded-lg"
                      >
                        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                          {selectedDashboard?.slug}
                        </div>
                        <div className="grid flex-1 text-left text-sm leading-tight">
                          <span className="truncate font-semibold">
                            {selectedDashboard ? t(selectedDashboard.name) : null}
                          </span>
                          <span className="truncate text-xs">
                            {selectedDashboard?.category}
                          </span>
                        </div>
                        <ChevronsUpDown className="ml-auto" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-full min-w-full max-w-full rounded-lg"
                      align="start"
                      // side={isMobile ? "bottom" : "right"}
                      sideOffset={4}
                      style={{
                        width: triggerRef.current?.offsetWidth || "auto",
                      }}
                    >
                      <DropdownMenuLabel className="text-xs text-muted-foreground">
                        {t("Portais", "Portals")}
                      </DropdownMenuLabel>
                      {dashboards?.map((dashboard, index) => (
                        <DropdownMenuItem
                          key={dashboard.slug}
                          onClick={() => setSelectedDashboard(dashboard)}
                          className="gap-2 p-2"
                        >
                          <div className="flex size-6 items-center justify-center rounded-sm border">
                            {dashboard?.slug}
                          </div>
                          {t(dashboard.name)}
                          <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Input
                    placeholder="Email address"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full mb-4"
                  />
                  <Input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    className="w-full"
                    type="submit"
                  >
                    {t("Criar uma conta", "Create an account")}
                  </Button>
                </form>
                <div className="flex items-center my-4">
                  <Separator className="flex-1" />
                  <span className="mx-2 text-xs text-gray-400">{t("ou use um email Google", "or use a Google email")}</span>
                  <Separator className="flex-1" />
                </div>
                <div className="flex justify-center gap-3 mb-2">
                  <Button
                    variant="outline"
                    className="rounded-lg w-full p-2 flex items-center justify-center gap-2"
                    onClick={handleGoogleSignUp}
                    type="button"
                  >
                    <FcGoogle size={24} />
                    <span>{t("Entrar com uma conta Gmail", "Sign in with a Gmail account")}</span>
                  </Button>
                </div>
                <p className="text-xs text-center text-gray-500 mt-2">
                  {t("Ao criar uma conta, você concorda com os", "By creating an account, you agree to the")}{" "}
                  <a
                    href="/terms"
                    className="text-[#3a5a40] underline hover:text-[#8cc84b]"
                  >
                    {t("Termos de uso", "Terms of use")}
                  </a>{" "}
                  {t("e", "and")}{" "}
                  <a
                    href="/privacy"
                    className="text-[#3a5a40] underline hover:text-[#8cc84b]"
                  >
                    {t("Política de protecção de dados", "Data protection policy")}
                  </a>
                  .
                </p>
                <p className="text-sm text-center mt-4">
                  {t("Já tem uma conta?", "Already have an account?")}{" "}
                  <a
                    href="/sign-in"
                    className="text-[#7bb661] font-semibold hover:underline"
                  >
                    {t("Entrar", "Sign in")}
                  </a>
                </p>
                {error && (
                  <p className="text-red-500 text-sm text-center mt-2">{error}</p>
                )}
              </>
            )}

            {step === "verify" && (
              <form
                className="space-y-4"
                onSubmit={e => {
                  e.preventDefault();
                  handleVerify();
                }}
              >
                <Input
                  placeholder="Verification code"
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  required
                />
                <Button className="w-full bg-[#a3d977] hover:bg-[#8cc84b]" type="submit">
                  Verify email
                </Button>
                {error && (
                  <p className="text-red-500 text-sm text-center mt-2">{error}</p>
                )}
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
