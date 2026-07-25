"use client";

import { ShieldCheck, Award } from "lucide-react";

export function AccountStatus() {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <h3 className="text-base font-bold">Account Status</h3>

      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-success/15 text-success">
            <ShieldCheck className="h-4 w-4" />
          </div>

          <div>
            <div className="text-sm font-semibold">Identity Verified</div>

            <div className="text-xs text-muted-foreground">
              Last checked today
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary-soft text-primary">
            <Award className="h-4 w-4" />
          </div>

          <div>
            <div className="text-sm font-semibold">Priority Support</div>

            <div className="text-xs text-muted-foreground">
              Premium Tier Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
