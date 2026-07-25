import { Zap, Users2, LineChart, type LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  tone: string;
  title: string;
  copy: string;
}

const features: Feature[] = [
  {
    icon: Zap,
    tone: "bg-primary-soft text-primary",
    title: "Lightning Fast",
    copy: "Zero-latency architecture ensuring messages arrive instantly without refresh.",
  },
  {
    icon: Users2,
    tone: "bg-destructive/10 text-destructive",
    title: "Agent Collaboration",
    copy: "Invite team members to private internal threads without the customer ever knowing.",
  },
  {
    icon: LineChart,
    tone: "bg-success/15 text-success",
    title: "Deep Analytics",
    copy: "Monitor response times, satisfaction scores, and team performance in real-time.",
  },
];

export function FeaturesSection() {
  return (
    <section className="border-t border-border/60 bg-background/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3 sm:px-6">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.title}>
              {/* Feature Icon */}
              <div
                className={`grid h-11 w-11 place-items-center rounded-xl ${feature.tone}`}
              >
                <Icon className="h-5 w-5" />
              </div>

              {/* Feature Title */}
              <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>

              {/* Feature Description */}
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.copy}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
