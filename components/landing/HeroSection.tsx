"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ProductMock } from "./ProductMock";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 text-center sm:px-6 sm:pt-20">
      {/* Version Badge */}
      <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-semibold text-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        V2.0 NOW LIVE
      </span>

      {/* Hero Heading */}
      <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
        Real-Time <span className="text-primary">Customer Support</span>
      </h1>

      {/* Hero Description */}
      <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        Connect customers and support agents through fast, real-time
        conversations. PulseDesk minimizes friction so your team can focus on
        solving problems, not managing tools.
      </p>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/auth/login">
          <Button className="rounded-xl px-6 py-6 text-base font-semibold shadow-md cursor-pointer">
            Login to Dashboard
          </Button>
        </Link>

        <Button
          variant="outline"
          className="rounded-xl border-border bg-card px-6 py-6 text-base font-semibold cursor-pointer"
        >
          Book a Demo
        </Button>
      </div>

      {/* Product Mockup */}
      <div className="mt-16">
        <ProductMock />
      </div>
    </section>
  );
}
