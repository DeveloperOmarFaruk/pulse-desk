"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  UserRound,
  Mail,
  Lock,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Cloud,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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

export default function SignupPage() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!agree) return;

    setSession({
      name: name || "New User",
      email: email || "new@example.com",
      role,
    });

    router.push(role === "agent" ? "/agent" : "/dashboard");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_480px]">
      {/* Left Side */}
      <div className="relative hidden lg:block">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=60)",
          }}
        />

        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo size="lg" subtitle="Support Operations" />

          <div>
            <h2 className="text-4xl font-black tracking-tight">
              Join our professional support ecosystem.
            </h2>

            <p className="mt-4 max-w-md text-muted-foreground">
              Everything you need to run a modern support team — chats, tickets,
              analytics, and collaboration.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold tracking-wide">
                ENTERPRISE SECURE
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Cloud className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold tracking-wide">99.9% UPTIME</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col dot-grid px-4 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-md">
          <Logo size="lg" variant="stacked" className="mx-auto" />

          <form
            onSubmit={submit}
            className="mt-8 rounded-2xl border bg-card p-6 shadow-lg sm:p-8"
          >
            <h1 className="text-2xl font-black tracking-tight">
              Create Your Account
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Join our professional support ecosystem and start managing
              operations efficiently.
            </p>

            <div className="mt-6 space-y-4">
              {/* Full Name */}
              <div>
                <Label className="mb-1.5 block text-sm font-semibold">
                  Full Name
                </Label>

                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="h-11 rounded-lg pl-10"
                  />
                </div>
              </div>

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
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label className="mb-1.5 block text-sm font-semibold">
                    Password
                  </Label>

                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      type="password"
                      required
                      defaultValue="password"
                      className="h-11 rounded-lg pl-10"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <Label className="mb-1.5 block text-sm font-semibold">
                    Confirm Password
                  </Label>

                  <div className="relative">
                    <RotateCcw className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      type="password"
                      required
                      defaultValue="password"
                      className="h-11 rounded-lg pl-10"
                    />
                  </div>
                </div>
              </div>

              {/* Role */}
              <div>
                <Label className="mb-2 block text-sm font-semibold">
                  I am a
                </Label>

                <RadioGroup
                  value={role}
                  onValueChange={(value) => setRole(value as Role)}
                  className="grid grid-cols-2 gap-2"
                >
                  {(["customer", "agent"] as const).map((r) => (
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

              {/* Terms */}
              <label className="flex items-start gap-2 text-sm text-muted-foreground">
                <Checkbox
                  checked={agree}
                  onCheckedChange={(value) => setAgree(!!value)}
                  className="mt-0.5"
                />

                <span>
                  I agree to the{" "}
                  <a
                    className="font-medium text-primary hover:underline"
                    href="#"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    className="font-medium text-primary hover:underline"
                    href="#"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              {/* Submit */}
              <Button
                type="submit"
                disabled={!agree}
                className="h-12 w-full rounded-lg text-base font-semibold"
              >
                Create Account
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            {/* Login */}
            <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-semibold text-primary hover:underline"
              >
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
