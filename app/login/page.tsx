"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });

    setPending(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_30px_100px_rgba(20,19,18,0.08)] lg:grid-cols-[0.95fr_1.05fr]">
        <section className="flex flex-col gap-12 bg-[#171412] p-8 text-stone-50 sm:p-10">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em]"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#f36b31] text-white">
                S
              </span>
              SceneFlow
            </Link>
          </div>

          <div className="space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.34em] text-[#f7aa85]">
              Welcome back
            </p>
            <h1 className="max-w-md text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Log in to manage your video workflow.
            </h1>
            <p className="max-w-md text-base leading-7 text-stone-300">
              Access scripts, approvals, campaign variants, and rollout status from one
              place.
            </p>
          </div>

          <p className="mt-auto text-sm text-stone-400">
            Need an account?{" "}
            <Link href="/signup" className="text-white underline underline-offset-4">
              Create one
            </Link>
          </p>
        </section>

        <section className="flex p-8 sm:p-10">
          <div className="mx-auto flex w-full max-w-md flex-col justify-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-stone-950">
                Log in
              </h2>
              <p className="text-sm leading-6 text-stone-600">
                Use your email and password to continue.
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
                  name="password"
                  type="password"
                  placeholder="Your password"
                  className="h-12 rounded-2xl border-stone-300 px-4"
                />
              </label>

              <div className="flex items-center justify-between gap-4 pt-2">
                <Link
                  href="/forgot-password"
                  className="text-sm text-stone-600 underline underline-offset-4"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-1 h-12 w-full rounded-full bg-[#f36b31] text-white hover:bg-[#da5c26]"
                disabled={pending}
              >
                {pending ? "Logging in..." : "Log in"}
              </Button>

              <div aria-live="polite" className="min-h-12 rounded-2xl bg-stone-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
