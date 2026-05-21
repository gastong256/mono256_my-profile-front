"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useAdminAuth } from "@/components/admin/admin-auth-provider";
import {
  AdminShell,
  adminPanelClassName,
} from "@/components/admin/admin-shell";
import { ApiError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function buildLoginErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return "Invalid email or password.";
    }

    if (error.status === 429) {
      return "Too many login attempts. Please wait a moment and try again.";
    }

    if (error.status === 503) {
      return "The authentication service is temporarily unavailable.";
    }
  }

  return "The login request could not be completed.";
}

export function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedNextPath = searchParams.get("next");
  const nextPath = requestedNextPath?.startsWith("/admin")
    ? requestedNextPath
    : "/admin";
  const { login, status } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(nextPath);
    }
  }, [nextPath, router, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await login({
        email: email.trim(),
        password,
      });
      router.replace(nextPath);
    } catch (error) {
      setErrorMessage(buildLoginErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AdminShell
      eyebrow="~/admin/login"
      title="Admin access"
      description="Sign in with backend admin credentials. This route is intentionally hidden from public navigation."
      className="max-w-default"
    >
      <section className={`${adminPanelClassName} p-5 md:p-6`}>
        <div className="w-full max-w-md">
          <p className="font-mono text-12 uppercase tracking-eyebrow text-ink-muted">
            Private route
          </p>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-14 font-medium text-ink"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                maxLength={320}
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-14 font-medium text-ink"
              >
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <div
              aria-live="polite"
              className="min-h-5 text-14 font-medium text-warn"
            >
              {errorMessage}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || status === "loading"}
            >
              {isSubmitting
                ? "Signing in..."
                : status === "loading"
                  ? "Checking session..."
                  : "Sign in"}
            </Button>
          </form>
        </div>
      </section>
    </AdminShell>
  );
}
