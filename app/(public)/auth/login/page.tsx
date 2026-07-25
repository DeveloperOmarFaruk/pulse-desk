"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Logo } from "@/components/logo/Logo";

export type Role = "agent" | "customer";

const KEY = "pulsedesk_auth";

export type Session = { name: string; email: string; role: Role };

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function setSession(s: Session) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}

export default function LoginPage() {
  const router = useRouter();

  const [show, setShow] = useState(false);
  const [role, setRole] = useState<Role>("agent");
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSession({
      name: role === "agent" ? "Sarah Wilson" : "Omar Faruk",
      email:
        email || (role === "agent" ? "sarah@pulsedesk.io" : "omar@example.com"),
      role,
    });

    router.push(role === "agent" ? "/agent" : "/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center dot-grid px-4 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mx-auto flex justify-center">
          <Logo size="lg" />
        </Link>

        <form
          onSubmit={submit}
          className="mt-8 rounded-2xl border bg-card p-6 shadow-lg sm:p-8"
        >
          <h1 className="text-2xl font-black tracking-tight">Welcome Back</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Login to continue to your account.
          </p>

          <div className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <Label className="mb-1.5 block text-sm font-semibold">
                Email
              </Label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-11 rounded-lg pl-10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold">Password</Label>

                <a
                  href="#"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  type={show ? "text" : "password"}
                  required
                  defaultValue="password"
                  className="h-11 rounded-lg pl-10 pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {show ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <Label className="mb-2 block text-sm font-semibold">
                Sign in as
              </Label>

              <RadioGroup
                value={role}
                onValueChange={(value) => setRole(value as Role)}
                className="grid grid-cols-2 gap-2"
              >
                {(["agent", "customer"] as const).map((r) => (
                  <label
                    key={r}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm capitalize ${
                      role === r
                        ? "border-primary bg-primary-soft"
                        : "border-border"
                    }`}
                  >
                    <RadioGroupItem value={r} />
                    {r}
                  </label>
                ))}
              </RadioGroup>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="h-12 w-full rounded-lg text-base font-semibold shadow-sm"
            >
              Login
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/signup"
            className="font-semibold text-primary hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
