"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(
      formData.get("email") as string,
      {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      },
    );

    setPending(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Check your email for a password reset link.");
    event.currentTarget.reset();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <section className="w-full rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_30px_100px_rgba(20,19,18,0.08)] sm:p-10">
        <div className="mx-auto max-w-md">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#b4542f]">
            Password reset
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-stone-950">
            Reset your password
          </h1>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Enter the email address tied to your account. We&apos;ll send a reset link.
          </p>

          <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
                Email
              </span>
              <Input
                required
                name="email"
                type="email"
                placeholder="you@company.com"
                className="h-12 rounded-2xl border-stone-300 px-4"
              />
            </label>

            <Button
              type="submit"
              size="lg"
              className="mt-2 h-12 rounded-full bg-[#171412] text-white hover:bg-[#2c2724]"
              disabled={pending}
            >
              {pending ? "Sending reset link..." : "Send reset link"}
            </Button>

            <p aria-live="polite" className="min-h-6 text-sm">
              {error ? <span className="text-red-700">{error}</span> : null}
              {!error && message ? <span className="text-emerald-700">{message}</span> : null}
            </p>
          </form>

          <p className="mt-6 text-sm text-stone-600">
            Back to{" "}
            <Link href="/login" className="underline underline-offset-4">
              login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
