"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bot, MessageCircle, Workflow } from "lucide-react";
import { useRef, useState } from "react";
import { submitFastLead } from "@/features/leads/fastActions";
import { BoothBadge } from "@/components/booth/BoothBadge";
import { LogoWordmark } from "@/components/brand/LogoWordmark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const boothId = process.env.NEXT_PUBLIC_BOOTH_ID ?? "GITEX";

type Props = {
  whatsAppHref: string | null;
};

export function FastCaptureLanding({ whatsAppHref }: Props) {
  const formRef = useRef<HTMLDivElement>(null);
  const [interest, setInterest] = useState<"yes" | "exploring" | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showWhatsAppSetupHint, setShowWhatsAppSetupHint] = useState(false);
  const [showInterestRequired, setShowInterestRequired] = useState(false);

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    if (!interest) {
      setShowInterestRequired(true);
      return;
    }
    setShowInterestRequired(false);
    setSubmitting(true);
    const res = await submitFastLead({
      fullName,
      phone,
      companyName: companyName || undefined,
      interest,
    });
    setSubmitting(false);
    if (!res.ok) {
      const fe = res.error.fieldErrors;
      if (fe) setFieldErrors(fe as Record<string, string[]>);
      setError("Please check the form.");
      return;
    }
    setSuccess(true);
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col">
      <section className="flex flex-1 flex-col items-center justify-center gap-10 px-5 py-10 text-center md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex max-w-3xl flex-col items-center gap-6"
        >
          <LogoWordmark size="lg" />
          <BoothBadge boothId={boothId} />
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            WhatsApp automation for{" "}
            <span className="text-brand-green">high-volume</span> teams
          </h1>
          <p className="max-w-xl text-pretty text-lg text-muted-foreground md:text-xl">
            Lead routing, support, and campaigns — built for Meta WhatsApp.
            Leave your details; we&apos;ll reach out.
          </p>
          <div className="flex w-full max-w-md flex-col gap-4 sm:max-w-lg sm:flex-row sm:justify-center">
            <Button
              type="button"
              size="lg"
              className="min-h-16 flex-1 text-base font-semibold"
              onClick={scrollToForm}
            >
              Get contacted in 30 seconds
            </Button>
            {whatsAppHref ? (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-16 flex-1 border-2 border-brand-green/70 bg-brand-green/5 text-base font-semibold text-brand-green shadow-sm hover:bg-brand-green/15 hover:text-brand-green"
              >
                <a href={whatsAppHref} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp
                </a>
              </Button>
            ) : (
              <div className="flex min-h-16 flex-1 flex-col justify-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="min-h-16 w-full border-2 border-amber-500/60 bg-amber-500/10 text-base font-semibold text-amber-100 hover:bg-amber-500/20"
                  onClick={() => setShowWhatsAppSetupHint((v) => !v)}
                >
                  Open WhatsApp — setup required
                </Button>
                {showWhatsAppSetupHint ? (
                  <p className="text-left text-sm text-amber-200/90">
                    Add{" "}
                    <code className="rounded bg-background/50 px-1 py-0.5 text-xs">
                      NEXT_PUBLIC_WHATSAPP_E164
                    </code>{" "}
                    to your{" "}
                    <code className="rounded bg-background/50 px-1 py-0.5 text-xs">
                      .env
                    </code>{" "}
                    (digits only, no +), then restart the dev server.
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </motion.div>
      </section>

      <section
        className="mx-auto w-full max-w-5xl px-5 pb-6 pt-2 md:pb-10"
        aria-labelledby="about-1confirmed-heading"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-2xl border border-border/60 p-6 md:p-10"
        >
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            About 1Confirmed
          </p>
          <h2
            id="about-1confirmed-heading"
            className="mx-auto mt-3 max-w-3xl text-balance text-center text-xl font-bold tracking-tight text-foreground md:text-2xl"
          >
            We help enterprises run{" "}
            <span className="text-brand-green">WhatsApp at scale</span> — with
            AI, automation, and the Meta stack.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            1Confirmed works alongside the{" "}
            <strong className="font-semibold text-foreground/90">
              Meta WhatsApp Business Platform
            </strong>{" "}
            to design conversational experiences: smart routing, support
            deflection, marketing journeys, and deep integrations with your CRM
            and tools — so every message is handled faster, with full traceability.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                title: "Meta & WhatsApp",
                body: "Official patterns on the Business Platform: Cloud API, templates, quality rating, and compliant high-volume messaging.",
              },
              {
                icon: Bot,
                title: "AI & chatbots",
                body: "LLM-ready assistants, guided flows, and seamless handoff to human agents when it matters.",
              },
              {
                icon: Workflow,
                title: "Automation",
                body: "End-to-end orchestration: lead capture, campaigns, ticketing, and data sync across your stack.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="flex flex-col rounded-xl border border-border/50 bg-card/40 p-5 text-left"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      <section
        ref={formRef}
        className="mx-auto w-full max-w-lg px-5 pb-16 pt-4 md:pb-24"
      >
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel rounded-2xl border border-border/60 p-8 text-center"
            >
              <p className="text-2xl font-bold text-brand-green">Thank you!</p>
              <p className="mt-3 text-muted-foreground">
                We&apos;ll contact you shortly. You can also message us on
                WhatsApp now.
              </p>
              {whatsAppHref ? (
                <Button
                  asChild
                  size="lg"
                  className="mt-6 min-h-14 w-full sm:w-auto"
                >
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Continue on WhatsApp
                  </a>
                </Button>
              ) : null}
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel rounded-2xl border border-border/60 p-6 md:p-8"
            >
              <h2 className="text-center text-xl font-semibold text-brand-gold md:text-2xl">
                Quick details
              </h2>
              <p
                id="interest-question"
                className="mt-2 text-center text-sm text-muted-foreground"
              >
                Are you interested in automating your WhatsApp communication?{" "}
                <span className="font-medium text-foreground/80">
                </span>
              </p>
              <div
                className={cn(
                  "mt-4 rounded-xl p-1 transition-[box-shadow,background-color]",
                  showInterestRequired &&
                    "bg-destructive/5 ring-2 ring-destructive/60 ring-offset-2 ring-offset-card",
                )}
                role="group"
                aria-labelledby="interest-question"
                aria-describedby={
                  showInterestRequired ? "interest-required-msg" : undefined
                }
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setInterest("yes");
                      setShowInterestRequired(false);
                    }}
                    className={cn(
                      "min-h-14 rounded-xl border-2 px-4 text-base font-semibold transition-colors",
                      interest === "yes"
                        ? "border-brand-green bg-brand-green/15 text-foreground"
                        : "border-border bg-card/50 text-muted-foreground hover:border-brand-green/40",
                    )}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInterest("exploring");
                      setShowInterestRequired(false);
                    }}
                    className={cn(
                      "min-h-14 rounded-xl border-2 px-4 text-base font-semibold transition-colors",
                      interest === "exploring"
                        ? "border-brand-gold bg-brand-gold/10 text-foreground"
                        : "border-border bg-card/50 text-muted-foreground hover:border-brand-gold/40",
                    )}
                  >
                    Just exploring
                  </button>
                </div>
                {showInterestRequired ? (
                  <p
                    id="interest-required-msg"
                    role="alert"
                    className="mt-3 px-1 text-center text-sm font-medium text-destructive"
                  >
                    Merci d’indiquer si vous êtes intéressé : appuyez sur{" "}
                    <strong>Yes</strong> ou <strong>Just exploring</strong> avant
                    d’envoyer.
                  </p>
                ) : null}
              </div>
              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input
                    id="fullName"
                    className="min-h-12 text-base"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                    placeholder="Your name"
                  />
                  {fieldErrors.fullName?.[0] ? (
                    <p className="text-sm text-destructive">
                      {fieldErrors.fullName[0]}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (WhatsApp)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    className="min-h-12 text-base"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    placeholder="+971…"
                  />
                  {fieldErrors.phone?.[0] ? (
                    <p className="text-sm text-destructive">
                      {fieldErrors.phone[0]}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company (optional)</Label>
                  <Input
                    id="company"
                    className="min-h-12 text-base"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    autoComplete="organization"
                    placeholder="Company name"
                  />
                </div>
                {error ? (
                  <p className="text-sm text-destructive">{error}</p>
                ) : null}
                <Button
                  type="submit"
                  className="min-h-14 w-full text-base font-semibold"
                  disabled={submitting}
                >
                  {submitting ? "Sending…" : "Submit"}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
