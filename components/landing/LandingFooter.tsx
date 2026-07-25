import Link from "next/link";
import { Logo } from "../logo/Logo";

export function LandingFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        {/* Logo */}
        <Logo size="sm" />

        {/* Footer Navigation */}
        <nav className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Status</a>
          <a href="#">Contact</a>
        </nav>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © 2026 PulseDesk Operations Inc. All rights reserved. Technical
          Partner:{" "}
          <Link href="https://dev-omarfaruk.vercel.app/" target="_blank">
            <span className="font-bold text-gray-900 tracking-wide">
              Omar Faruk
            </span>
          </Link>
        </p>
      </div>
    </footer>
  );
}
