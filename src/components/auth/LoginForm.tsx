"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, Lock, Mail } from "lucide-react";
import { signInWithEmail } from "@/lib/actions/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { OAuthButtons } from "./OAuthButtons";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectParam = searchParams.get("redirect");
  const authError = searchParams.get("error");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await signInWithEmail(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    const destination =
      result.redirectTo === "/admin" &&
      redirectParam?.startsWith("/admin")
        ? redirectParam
        : result.redirectTo || "/";

    router.push(destination);
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/8 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
              <Zap className="w-7 h-7 text-black" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold gradient-text">Hamza Electronics</h1>
          <p className="text-foreground/40 mt-2 text-sm">Sign in to your account</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-8 gold-glow">
          {(error || authError) && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error ||
                (authError === "unauthorized"
                  ? "You don't have admin access."
                  : "Authentication failed. Please try again.")}
            </div>
          )}

          <OAuthButtons />

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-surface text-foreground/40">or continue with email</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-5 text-foreground/50">
            <Lock className="w-4 h-4" />
            <span className="text-sm">Email & Password</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
            />
            <Button type="submit" loading={loading} className="w-full">
              <Mail className="w-4 h-4" />
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-foreground/40 mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-gold hover:text-gold-light font-medium">
              Sign up
            </Link>
          </p>
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="text-sm text-foreground/30 hover:text-gold transition-colors">
            ← Back to store
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
