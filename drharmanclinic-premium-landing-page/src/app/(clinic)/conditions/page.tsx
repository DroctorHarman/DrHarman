"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Users,
} from "lucide-react";

import { AppointmentVolumeChart } from "@/components/dashboard/charts/AppointmentVolumeChart";
import { ChartCard } from "@/components/dashboard/charts/ChartCard";
import { EndoscopySplitChart } from "@/components/dashboard/charts/EndoscopySplitChart";
import { FunnelChart } from "@/components/dashboard/charts/FunnelChart";
import { RankedBarList } from "@/components/dashboard/charts/RankedBarList";
import { Badge } from "@/components/dashboard/ui/Badge";
import { Card, CardBody, CardHeader } from "@/components/dashboard/ui/Card";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { KpiCard } from "@/components/dashboard/ui/KpiCard";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import {
  ChartSkeleton,
  KpiGridSkeleton,
  PageHeaderSkeleton,
} from "@/components/dashboard/ui/Skeleton";
import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { cx } from "@/lib/dashboard/cx";
import { createMockAnalytics } from "@/lib/dashboard/mock-data";
import { CONDITION_META } from "@/lib/dashboard/types";

export default function ConditionsPage() {
  const { status, reload } = useClinic();
  const [analytics, setAnalytics] = useState(() => createMockAnalytics(new Date()));
  const [analyticsMode, setAnalyticsMode] = useState<"demo" | "live">("demo");

  // Live aggregation from the clinic tables. Unauthenticated (demo/preview)
  // calls return 401 and the page keeps the synthetic dataset, clearly labelled.
  useEffect(() => {
    if (typeof fetch !== "function") return;
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/admin/analytics", { cache: "no-store" });
        if (cancelled) return;
        if (!response.ok) return;
        const payload = (await response.json()) as { analytics?: typeof analytics };
        if (cancelled) return;
        if (payload.analytics) {
          setAnalytics(payload.analytics);
          setAnalyticsMode("live");
        }
      } catch {
        // Demo dataset stays; no user-visible failure for a preview build.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="space-y-5" aria-busy="true">
        <PageHeaderSkeleton />
        <KpiGridSkeleton count={4} />
        <div className="grid gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartSkeleton height={260} />
          </div>
          <ChartSkeleton height={260} />
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartSkeleton height={240} />
          </div>
          <ChartSkeleton height={240} />
        </div>
        <span className="sr-only">Loading conditions analytics…</span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="space-y-5 dash-fade-in">
        <PageHeader
          eyebrow="Patient education"
          title="Conditions analytics"
          description="What patients ask about, and how condition content converts to appointments."
        />
        <Card className="p-5">
          <EmptyState
            variant="error"
            action={
              <button
                type="button"
                onClick={reload}
                className="inline-flex h-11 items-center rounded-dash-control bg-dash-primary-strong px-4 text-[13.5px] font-semibold text-dash-on-primary hover:bg-dash-primary-ink"
              >
                Retry loading
              </button>
            }
          />
        </Card>
      </div>
    );
  }

  const isLive = analyticsMode === "live";
  const hasCardTaps = analytics.cardTaps > 0;
  const hasQuestions = analytics.questions.length > 0;
  const weeklyRequests = analytics.weeklyVolume.map((point) => point.requests);
  const weeklyConfirmed = analytics.weeklyVolume.map((point) => point.confirmed);
  const endoscopyTotal = analytics.endoscopy.ogd + analytics.endoscopy.colonoscopy;
  const ogdShare = endoscopyTotal > 0 ? Math.round((analytics.endoscopy.ogd / endoscopyTotal) * 100) : 0;

  const topCondition = [...analytics.conditionDemand].sort((a, b) => b.requests - a.requests)[0];
  const topQuestion = [...analytics.questions].sort((a, b) => b.asks - a.asks)[0];
  const unsure = analytics.conditionDemand.find((point) => point.condition === "unsure");
  const gallbladder = analytics.conditionDemand.find((point) => point.condition === "gallbladder");

  return (
    <div className="space-y-5 dash-fade-in">
      <PageHeader
        eyebrow="Patient education"
        title="Conditions analytics"
        description="Which conditions patients ask about, what they want to know before booking, and where the referral journey loses momentum."
        meta={
          <>
            <Badge tone="slate">{analytics.periodLabel}</Badge>
            <Badge tone={isLive ? "emerald" : "slate"} dot>
              {isLive ? "Live data" : "Demo data"}
            </Badge>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Appointment requests"
          value={analytics.funnel[0].value}
          caption="All channels · last 8 weeks"
          icon={Users}
          tone="primary"
          delta={isLive ? undefined : { value: "+18%", direction: "up" }}
          spark={weeklyRequests}
        />
        <KpiCard
          label="Card tap → request"
          value={hasCardTaps ? `${analytics.conversionRate}%` : "—"}
          caption={
            hasCardTaps
              ? `${analytics.cardTapsToRequests} requests from ${analytics.cardTaps} condition card taps`
              : "Card-tap tracking not enabled"
          }
          icon={Sparkles}
          tone="sky"
          delta={!isLive && hasCardTaps ? { value: "+2.4 pts", direction: "up" } : undefined}
          spark={hasCardTaps ? weeklyConfirmed : []}
        />
        <KpiCard
          label="Top condition"
          value={topCondition ? CONDITION_META[topCondition.condition].short : "—"}
          caption={
            topCondition
              ? `${topCondition.requests} requests · ${topCondition.conversion}% convert`
              : "No demand data"
          }
          icon={Stethoscope}
          tone="indigo"
          spark={weeklyRequests}
        />
        <KpiCard
          label="Most-asked question"
          value={topQuestion ? `${topQuestion.asks}` : "—"}
          caption={topQuestion ? topQuestion.question : "No questions logged"}
          icon={MessageCircle}
          tone="amber"
          delta={!isLive && topQuestion ? { value: `+${topQuestion.trend}%`, direction: "up" } : undefined}
          spark={hasQuestions ? weeklyRequests : []}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard
          className="xl:col-span-2"
          title="Most-requested conditions"
          subtitle="Requests and conversion rate by condition card · last 8 weeks"
          icon={TrendingUp}
          tone="primary"
          action={<Badge tone="slate">Ranked by volume</Badge>}
          srTable={{
            caption: "Appointment requests by condition with conversion rate",
            columns: ["Condition", "Requests", "Conversion"],
            rows: analytics.conditionDemand.map((point) => [
              CONDITION_META[point.condition].label,
              point.requests,
              `${point.conversion}%`,
            ]),
          }}
          footer={
            <>
              <span className="text-[11px] text-dash-muted">
                {unsure
                  ? `“Not sure what I need” converts at ${unsure.conversion}% — triage content opportunity.`
                  : "Condition-level demand only."}
              </span>
              <span className="dash-tabular text-[11px] text-dash-faint">
                {analytics.funnel[0].value} requests total
              </span>
            </>
          }
        >
          <RankedBarList
            items={analytics.conditionDemand.map((point) => ({
              label: CONDITION_META[point.condition].label,
              value: point.requests,
              meta: `${point.requests} · ${point.conversion}%`,
              color: CONDITION_META[point.condition].color,
            }))}
          />
        </ChartCard>

        <ChartCard
          title="Confirmation funnel"
          subtitle="Request → reviewed → confirmed → completed"
          icon={Activity}
          tone="sky"
          srTable={{
            caption: "Appointment confirmation funnel",
            columns: ["Stage", "Count", "Detail"],
            rows: analytics.funnel.map((step) => [step.stage, step.value, step.hint]),
          }}
          footer={
            <span className="text-[11px] text-dash-muted">
              {Math.round((analytics.funnel[3].value / analytics.funnel[0].value) * 100)}% of requests
              reach a completed visit.
            </span>
          }
        >
          <FunnelChart steps={analytics.funnel} />
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard
          className="xl:col-span-2"
          title="Weekly appointment requests"
          subtitle="Volume and confirmed slots · last 8 weeks"
          icon={TrendingUp}
          tone="primary"
          srTable={{
            caption: "Weekly appointment requests and confirmed slots",
            columns: ["Week of", "Requests", "Confirmed"],
            rows: analytics.weeklyVolume.map((point) => [point.label, point.requests, point.confirmed]),
          }}
        >
          <AppointmentVolumeChart data={analytics.weeklyVolume} />
        </ChartCard>

        <ChartCard
          title="Endoscopy demand"
          subtitle="OGD vs colonoscopy · last 8 weeks"
          icon={Activity}
          tone="sky"
          srTable={{
            caption: "Endoscopy sessions by type",
            columns: ["Type", "Sessions"],
            rows: [
              ["OGD", analytics.endoscopy.ogd],
              ["Colonoscopy", analytics.endoscopy.colonoscopy],
            ],
          }}
        >
          <EndoscopySplitChart ogd={analytics.endoscopy.ogd} colonoscopy={analytics.endoscopy.colonoscopy} />
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartCard
          className={hasCardTaps ? "xl:col-span-2" : "xl:col-span-3"}
          title="Common patient questions"
          subtitle="Questions asked before booking · ranked by volume"
          icon={MessageCircle}
          tone="amber"
          action={<Badge tone="slate">Education signals</Badge>}
          srTable={{
            caption: "Common patient questions with ask counts and trend",
            columns: ["Question", "Asks", "Trend", "Condition"],
            rows: analytics.questions.map((question) => [
              question.question,
              question.asks,
              `+${question.trend}%`,
              CONDITION_META[question.condition].label,
            ]),
          }}
        >
          {hasQuestions ? (
          <ul className="divide-y divide-dash-line">
            {analytics.questions.map((question, index) => (
              <li key={question.question} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                <span className="dash-tabular flex size-6 shrink-0 items-center justify-center rounded-md bg-dash-surface-3 text-[10px] font-bold text-dash-muted">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium leading-snug text-dash-ink">{question.question}</p>
                  <p className="mt-0.5 text-[10.5px] text-dash-muted">
                    {CONDITION_META[question.condition].short} · {question.asks} asks
                  </p>
                </div>
                <span
                  className={cx(
                    "dash-tabular inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    question.trend > 0
                      ? "bg-dash-emerald-soft text-dash-emerald-ink"
                      : "bg-dash-rose-soft text-dash-rose-ink",
                  )}
                >
                  <ArrowUpRight className="size-2.5" aria-hidden />
                  {question.trend}%
                </span>
              </li>
            ))}
          </ul>
          ) : (
            <p className="rounded-xl border border-dash-line bg-dash-surface-2 px-4 py-6 text-center text-[12px] leading-relaxed text-dash-muted">
              Question themes are not tracked yet — they come from front-desk notes, not the booking
              tables. Live mode shows request, procedure and conversion data only.
            </p>
          )}
        </ChartCard>

        {hasCardTaps ? (
        <Card className="flex flex-col">
          <CardHeader
            title="Card → appointment conversion"
            subtitle="How condition content turns into a request"
            icon={Sparkles}
            tone="violet"
          />
          <CardBody className="flex flex-1 flex-col">
            <div className="flex items-end gap-2">
              <p className="dash-tabular text-[38px] font-semibold leading-none tracking-[-0.03em] text-dash-ink">
                {analytics.conversionRate}%
              </p>
              <span className="mb-1 inline-flex items-center gap-0.5 rounded-full bg-dash-emerald-soft px-1.5 py-0.5 text-[10px] font-bold text-dash-emerald-ink">
                <ArrowUpRight className="size-2.5" aria-hidden />
                2.4 pts
              </span>
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-dash-muted">
              {analytics.cardTapsToRequests} requests from {analytics.cardTaps} condition card taps.
            </p>

            <div className="mt-4 space-y-2">
              {[
                { label: "Card taps", value: analytics.cardTaps, tone: "bg-dash-violet" },
                { label: "Requests", value: analytics.cardTapsToRequests, tone: "bg-dash-sky" },
                { label: "Confirmed", value: analytics.funnel[2].value, tone: "bg-dash-primary" },
                { label: "Completed", value: analytics.funnel[3].value, tone: "bg-dash-emerald" },
              ].map((step) => (
                <div key={step.label}>
                  <div className="flex items-baseline justify-between text-[11px]">
                    <span className="text-dash-muted">{step.label}</span>
                    <span className="dash-tabular font-semibold text-dash-ink">{step.value}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-dash-surface-3">
                    <div
                      className={cx("h-full rounded-full", step.tone)}
                      style={{ width: `${Math.max(4, (step.value / analytics.cardTaps) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-4">
              <p className="rounded-xl border border-dash-line bg-dash-surface-2 px-3 py-2.5 text-[10.5px] leading-relaxed text-dash-muted">
                <strong className="font-semibold text-dash-ink-2">Referral insight:</strong>{" "}
                {gallbladder && unsure
                  ? `${CONDITION_META.gallbladder.short} converts at ${gallbladder.conversion}% while “Not sure” converts at ${unsure.conversion}%. A short triage guide on the condition page could recover the gap.`
                  : "Condition-level conversion highlights where education content can help."}
              </p>
            </div>
          </CardBody>
        </Card>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Stethoscope,
            title: "Gallbladder is the front door",
            body: gallbladder
              ? `${gallbladder.requests} requests and a ${gallbladder.conversion}% conversion — the strongest entry point for surgical referrals.`
              : "Gallbladder remains the strongest entry point for surgical referrals.",
            tone: "bg-dash-primary-soft text-dash-primary-ink",
          },
          {
            icon: MessageCircle,
            title: "Keyhole surgery anxiety",
            body: topQuestion
              ? `“${topQuestion.question}” is the most-asked question (${topQuestion.asks} asks). Answer it on the gallbladder guide and in WhatsApp replies.`
              : "Pain and recovery questions dominate pre-booking conversations.",
            tone: "bg-dash-amber-soft text-dash-amber-ink",
          },
          {
            icon: Activity,
            title: "Endoscopy is steady",
            body:
              endoscopyTotal > 0
                ? `OGD accounts for ${ogdShare}% of endoscopy sessions. Keep prep instructions visible before booking.`
                : "No endoscopy cases in the window yet — OGD and colonoscopy prep instructions should still be visible before booking.",
            tone: "bg-dash-sky-soft text-dash-sky-ink",
          },
        ].map((insight) => {
          const Icon = insight.icon;
          return (
            <div key={insight.title} className="dash-card p-4">
              <span className={cx("flex size-8 items-center justify-center rounded-xl", insight.tone)}>
                <Icon className="size-4" aria-hidden />
              </span>
              <p className="mt-2.5 text-[12.5px] font-semibold text-dash-ink">{insight.title}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-dash-muted">{insight.body}</p>
            </div>
          );
        })}
      </div>

      <p className="flex items-start gap-2 px-1 text-[10.5px] leading-relaxed text-dash-faint">
        <Sparkles className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Aggregate, anonymised analytics only. Condition card taps are counted without identifiers; no
        patient-level education history is stored in this dashboard.
      </p>
    </div>
  );
}
