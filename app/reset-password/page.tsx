"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      setPending(false);
      setError("Passwords do not match.");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    setPending(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <section className="w-full rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_30px_100px_rgba(20,19,18,0.08)] sm:p-10">
        <div className="mx-auto max-w-md">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#b4542f]">
            New password
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-stone-950">
            Choose a new password
          </h1>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Set a new password for your account, then we&apos;ll send you back to the
            homepage signed in.
          </p>

          <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
                New password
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

            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
                Confirm password
              </span>
              <Input
                required
                minLength={6}
                name="confirmPassword"
                type="password"
                placeholder="Repeat your password"
                className="h-12 rounded-2xl border-stone-300 px-4"
              />
            </label>

            <Button
              type="submit"
              size="lg"
              className="mt-2 h-12 rounded-full bg-[#171412] text-white hover:bg-[#2c2724]"
              disabled={pending}
            >
              {pending ? "Updating password..." : "Update password"}
            </Button>

            <p aria-live="polite" className="min-h-6 text-sm text-red-700">
              {error}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
