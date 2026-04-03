"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setPending(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Check your email to confirm your account.");
    form.reset();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_30px_100px_rgba(20,19,18,0.08)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex p-8 sm:p-10">
          <div className="mx-auto flex w-full max-w-md flex-col justify-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-[-0.04em] text-stone-950">
                Create your account
              </h1>
              <p className="text-sm leading-6 text-stone-600">
                Start with email and password. We&apos;ll send a confirmation link to
                finish setup.
              </p>
            </div>

            <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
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

              <label className="grid gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
                  Password
                </span>
                <Input
                  required
                  minLength={6}
                  name="password"
                  type="password"
                  placeholder="At least 6 characters"
                  className="h-12 rounded-2xl border-stone-300 px-4"
                />
              </label>

              <p className="text-xs leading-6 text-stone-500">
                Password must be at least 6 characters long.
              </p>

              <Button
                type="submit"
                size="lg"
                className="mt-1 h-12 w-full rounded-full bg-[#f36b31] text-white hover:bg-[#da5c26]"
                disabled={pending}
              >
                {pending ? "Creating account..." : "Sign up"}
              </Button>

              <div aria-live="polite" className="min-h-12 rounded-2xl bg-stone-50 px-4 py-3 text-sm">
                {error ? <span className="text-red-700">{error}</span> : null}
                {!error && message ? <span className="text-emerald-700">{message}</span> : null}
              </div>
            </form>
          </div>
        </section>

        <section className="flex flex-col gap-12 bg-[#f4efe6] p-8 text-stone-900 sm:p-10">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em]"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#171412] text-white">
              S
            </span>
            SceneFlow
          </Link>

          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.34em] text-[#b4542f]">
              Join the platform
            </p>
            <h2 className="max-w-md text-4xl font-semibold tracking-[-0.05em] text-stone-950 sm:text-5xl">
              Build repeatable AI video launches with less operational drag.
            </h2>
            <p className="max-w-md text-base leading-7 text-stone-600">
              Once your email is confirmed, you can log in and manage rollout plans,
              reviews, and campaign variants from one system.
            </p>
          </div>

          <p className="mt-auto text-sm text-stone-600">
            Already registered?{" "}
            <Link href="/login" className="text-stone-950 underline underline-offset-4">
              Log in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
