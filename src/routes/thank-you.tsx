import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles, ShieldCheck, Calendar, Clock, Users, Gift } from "lucide-react";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { WEBINAR } from "@/lib/webinar";

const WHATSAPP_URL = "https://chat.whatsapp.com/LgykPAzICLw8BPJdu3E0Zu";
const VIP_PASS_URL = "https://learn.coachshwetagupta.com/l/d87e3e6734";

export const Route = createFileRoute("/thank-you")({
  component: ThankYou,
  head: () => ({
    meta: [
      { title: "You're In! — AI & Automation Masterclass" },
      { name: "description", content: "Your AI & Automation Masterclass seat is confirmed. Join the WhatsApp community, then explore the optional VIP Pass for the workshop recording and extra resources." },
      { property: "og:title", content: "You're In! — AI & Automation Masterclass" },
      { property: "og:description", content: "Join the WhatsApp community and discover the optional VIP Pass for the workshop recording and extra resources." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function ThankYou() {
  useEffect(() => {
    try {
      // @ts-expect-error meta pixel
      if (typeof window.fbq === "function") window.fbq("track", "CompleteRegistration");
      // @ts-expect-error gtm dataLayer
      if (typeof window.dataLayer !== "undefined") window.dataLayer.push({ event: "registration_complete" });
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-hero text-foreground flex flex-col">
      <div className="flex-1 flex items-center justify-center px-5 py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-2xl">
          <div className="rounded-3xl border border-border bg-card/95 backdrop-blur p-7 sm:p-12 shadow-2xl text-center">
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 ring-4 ring-primary/10">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Seat Confirmed
            </span>

            <h1 className="mt-5 font-serif text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              You're In! Welcome to Your <span className="text-accent-glow">AI Journey</span> 🚀
            </h1>

            <p className="mt-5 text-base sm:text-lg text-muted-foreground">
              Thank you for reserving your spot. You're now part of a hands-on workshop where
              you'll build real AI workflows that save you 10+ hours every week.
            </p>

            <section className="mt-7 rounded-2xl border border-primary/25 bg-primary/5 p-4 text-left sm:p-5" aria-labelledby="prerequisite-video-title">
              <h2 id="prerequisite-video-title" className="text-lg font-bold">
                Complete These Prerequisites
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Please watch this video before the workshop.
              </p>
              <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-border bg-black">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/K1B7MY1EFC4"
                  title="Workshop prerequisites video"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <a
                className="mt-3 inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline"
                href="https://www.youtube.com/watch?v=K1B7MY1EFC4"
                target="_blank"
                rel="noopener noreferrer"
              >
                If the player doesn’t load, open the video on YouTube →
              </a>
            </section>

            {/* Workshop details */}
            <div className="mt-7 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Calendar className="h-4 w-4" /> Date
                </div>
                <div className="mt-1 text-lg font-bold">{WEBINAR.date}</div>
              </div>
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Clock className="h-4 w-4" /> Time
                </div>
                <div className="mt-1 text-lg font-bold">{WEBINAR.time}</div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-8 rounded-2xl border-2 border-[#25D366]/30 bg-[#25D366]/5 p-5 sm:p-6 text-left">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15">
                  <MessageCircle className="h-5 w-5 text-[#25D366]" />
                </div>
                <div>
                  <h2 className="font-bold text-lg">Step 1 — Join the WhatsApp Community</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Workshop join link, schedule, bonuses & live updates are shared inside the group.
                    Don't miss out!
                  </p>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  try {
                    // @ts-expect-error meta pixel
                    if (typeof window.fbq === "function") window.fbq("track", "Contact");
                    // @ts-expect-error gtm
                    if (typeof window.dataLayer !== "undefined") window.dataLayer.push({ event: "whatsapp_join_click" });
                  } catch {}
                }}
                className="mt-5 group flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg transition hover:scale-[1.01] active:scale-[0.99] hover:bg-[#1ebe5b] animate-pulse"
              >
                <MessageCircle className="h-5 w-5" />
                Join WhatsApp Community
              </a>

              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                <ShieldCheck className="inline h-3 w-3 text-primary" /> Safe & private group · No spam
              </p>
            </div>

            {/* Optional VIP upgrade, shown after the WhatsApp join step */}
            <section className="mt-7 rounded-2xl border-2 border-primary/30 bg-primary/5 p-5 text-left sm:p-6" aria-labelledby="vip-upgrade-title">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Optional VIP Upgrade
              </span>
              <h2 id="vip-upgrade-title" className="mt-3 text-xl font-black sm:text-2xl">
                Step 2 — Get More from Your Workshop
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                After joining the WhatsApp community, upgrade to the VIP Pass for the workshop recording and extra resources you can revisit and use at your own pace.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm font-medium text-foreground/90 sm:flex-row sm:gap-5">
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-primary" /> Workshop recording</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-primary" /> Additional practical resources</span>
              </div>
              <a
                href={VIP_PASS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 group flex w-full items-center justify-center gap-2 rounded-xl bg-accent-gradient px-6 py-4 text-center font-extrabold text-primary-foreground shadow-lg btn-glow transition hover:scale-[1.01] active:scale-[0.99]"
              >
                Unlock My VIP Pass
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                A small upgrade fee · Secure payment
              </p>
            </section>

            {/* What's next */}
            <div className="mt-7 grid sm:grid-cols-3 gap-3 text-left">
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <Users className="h-5 w-5 text-primary" />
                <div className="mt-2 text-sm font-semibold">Join the Group</div>
                <div className="text-xs text-muted-foreground mt-0.5">Tap the green button above</div>
              </div>
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <Calendar className="h-5 w-5 text-primary" />
                <div className="mt-2 text-sm font-semibold">Mark {WEBINAR.dateTimeShort}</div>
                <div className="text-xs text-muted-foreground mt-0.5">Set a reminder now</div>
              </div>
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <Gift className="h-5 w-5 text-primary" />
                <div className="mt-2 text-sm font-semibold">Get Bonuses</div>
                <div className="text-xs text-muted-foreground mt-0.5">Templates + prompts in group</div>
              </div>
            </div>

            <div className="mt-8">
              <Link to="/" className="text-sm text-primary hover:underline">← Back to home</Link>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
