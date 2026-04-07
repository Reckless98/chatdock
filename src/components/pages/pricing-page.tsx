"use client";

import Link from "next/link";
import { Check, WandSparkles } from "lucide-react";
import { motion } from "framer-motion";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tiers = [
  {
    description: "Rule-based flows, local persistence, and the embed surface for small sites.",
    features: ["Flow builder", "Widget customizer", "Script tag embed", "Local analytics"],
    name: "Free",
    price: "$0",
  },
  {
    description: "Real AI backends, webhook delivery, and a cleaner runtime for shipping teams.",
    features: ["OpenAI config", "Custom API routing", "Webhook transcripts", "Priority analytics"],
    name: "Pro",
    price: "$49/mo",
  },
  {
    description: "Custom deployment, dedicated onboarding, and integration help when the chat layer gets serious.",
    features: ["Custom SLAs", "Team training", "Enterprise routing rules", "Private rollout support"],
    name: "Enterprise",
    price: "Custom",
  },
];

export function PricingPage() {
  return (
    <>
      <PageIntro
        actions={
          <Button asChild>
            <Link href="/builder">
              <WandSparkles />
              Start building
            </Link>
          </Button>
        }
        badge={<Badge>Pricing</Badge>}
        description="Free keeps the routing layer simple. Pro adds AI backends. Enterprise is for teams that want the rollout handled with them."
        title="Pay for the widget and the workflow, not a pile of unrelated chat software."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="h-full rounded-[34px]">
              <CardHeader>
                <Badge variant={tier.name === "Pro" ? "success" : "muted"}>
                  {tier.name}
                </Badge>
                <CardTitle className="mt-4 text-3xl">{tier.price}</CardTitle>
                <CardDescription className="mt-3 leading-7">
                  {tier.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {tier.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-[22px] border border-border bg-card px-4 py-3 text-sm text-foreground"
                  >
                    <Check className="text-primary" />
                    {feature}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">Free</Badge>
            <CardTitle className="mt-4">Rule-based by default</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Good when your top support or onboarding paths are still deterministic and you want predictable routing.
          </CardContent>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">Pro</Badge>
            <CardTitle className="mt-4">AI when it adds value</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Use OpenAI or a custom backend where free-form answers or data lookups help, without rebuilding the widget shell.
          </CardContent>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">Enterprise</Badge>
            <CardTitle className="mt-4">Custom rollout support</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            For larger teams that want custom routing, onboarding help, and infrastructure choices aligned to their stack.
          </CardContent>
        </Card>
      </div>
    </>
  );
}
