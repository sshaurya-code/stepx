"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function AuthDoneContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const accessToken = searchParams.get("access_token");
    const refreshToken = searchParams.get("refresh_token");
    const returnTo = searchParams.get("return_to") || "/orders";

    if (accessToken) {
      localStorage.setItem("stepx_access_token", accessToken);
    }
    if (refreshToken) {
      localStorage.setItem("stepx_refresh_token", refreshToken);
    }

    router.push(returnTo);
  }, [searchParams, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 rounded-full bg-lime/20 flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-lime text-xl">✓</span>
        </div>
        <p className="text-white/60 text-sm">Signing you in...</p>
      </div>
    </div>
  );
}

export default function AuthDonePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-white/40">Loading...</p>
        </div>
      }
    >
      <AuthDoneContent />
    </Suspense>
  );
}
