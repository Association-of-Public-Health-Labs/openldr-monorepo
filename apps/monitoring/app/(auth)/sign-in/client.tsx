"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useSignIn } from "@clerk/nextjs";
import { getDashboards } from "@repo/design_system/dashboards";
import { tr } from "@repo/design_system/i18n/locale";
import { getLocale } from "@repo/design_system/i18n/store";
import { SignInScreen } from "@repo/design_system/app/organisms/auth/SignInScreen";
import {
  completePasswordReset,
  postSignInUrl,
  requestPasswordReset,
  signInWithPassword,
  type SignInResourceLike,
} from "@repo/design_system/app/organisms/auth/sign-in-flow";

const CURRENT = "monitoring" as const;
// Only Monitoria until it is released (then add it to the other portals and list them here).
const PORTALS = getDashboards().filter((d) => d.id === "monitoring");

export default function SignInClientPage() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const { isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) router.push("/");
  }, [isSignedIn, router]);

  function clerk(): SignInResourceLike {
    if (!isLoaded || !signIn) throw new Error(tr(getLocale(), "A autenticação ainda está a carregar. Tente de novo.", "Authentication is still loading. Please try again."));
    return signIn as unknown as SignInResourceLike;
  }

  function go(url: string) {
    if (url === "/") router.push("/");
    else window.location.assign(url);
  }

  return (
    <SignInScreen
      currentId={CURRENT}
      portals={PORTALS}
      backgroundSrc="/login-bg.jpg"
      onSignIn={async (portal, email, password) => {
        await signInWithPassword(clerk(), setActive!, email, password);
        go(postSignInUrl(portal, CURRENT));
      }}
      onRequestReset={(email) => requestPasswordReset(clerk(), email)}
      onCompleteReset={async (portal, code, password) => {
        await completePasswordReset(clerk(), setActive!, code, password);
        go(postSignInUrl(portal, CURRENT));
      }}
    />
  );
}
