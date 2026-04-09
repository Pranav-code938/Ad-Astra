export interface AdMetrics {
  spend: number;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  frequency: number;
  conversions: number;
  cpa: number;
  previous_ctr: number;
}

export interface AdFlag {
  id: string;
  label: string;
  severity: "critical" | "warning" | "info";
  description: string;
}

export interface AnalysisConfig {
  targetCpa: number;
  dailyBudget: number;
  businessGoal: string;
  conversionEvent: string;
  deliveryMethod: string;
}

export const BASE_METRICS: AdMetrics = {
  spend: 3200,
  impressions: 45000,
  clicks: 900,
  ctr: 2.0,
  cpc: 3.55,
  frequency: 4.2,
  conversions: 5,
  cpa: 640,
  previous_ctr: 2.7,
};

let currentMetrics: AdMetrics = { ...BASE_METRICS };

export function getMetrics(): AdMetrics {
  return { ...currentMetrics };
}

export function runRuleEngine(metrics: AdMetrics, config: AnalysisConfig): AdFlag[] {
  const flags: AdFlag[] = [];

  if (metrics.cpa > config.targetCpa) {
    flags.push({
      id: "high_cpa",
      label: "High CPA",
      severity: "critical",
      description: `Your cost per ${config.conversionEvent.toLowerCase()} ($${metrics.cpa.toFixed(2)}) exceeds your target of $${config.targetCpa.toFixed(2)}.`,
    });
  }

  const ctrDrop = ((metrics.previous_ctr - metrics.ctr) / metrics.previous_ctr) * 100;
  if (ctrDrop > 20) {
    flags.push({
      id: "ctr_drop",
      label: "CTR Drop",
      severity: "warning",
      description: `Click-through rate dropped ${ctrDrop.toFixed(1)}% vs the previous period (from ${metrics.previous_ctr}% to ${metrics.ctr}%).`,
    });
  }

  if (metrics.frequency > 3.5) {
    flags.push({
      id: "audience_fatigue",
      label: "Audience Fatigue",
      severity: "warning",
      description: `Your frequency is ${metrics.frequency.toFixed(1)}x — your audience has seen the same ad too many times, causing diminishing returns.`,
    });
  }

  if (metrics.spend > 2000 && metrics.conversions < 3) {
    flags.push({
      id: "low_conversion_efficiency",
      label: "Low Conversion Efficiency",
      severity: "critical",
      description: `You spent $${metrics.spend.toLocaleString()} but only got ${metrics.conversions} conversion${metrics.conversions !== 1 ? "s" : ""}. Budget is not being spent efficiently.`,
    });
  }

  return flags;
}

export function computeHealthStatus(flags: AdFlag[]): "GOOD" | "AVERAGE" | "POOR" {
  const majorFlags = flags.filter((f) => f.severity === "critical" || f.severity === "warning");
  if (majorFlags.length >= 2) return "POOR";
  if (majorFlags.length === 1) return "AVERAGE";
  return "GOOD";
}

export function generateInsight(flags: AdFlag[], metrics: AdMetrics, config: AnalysisConfig): { insight: string; recommendedActions: string[] } {
  if (flags.length === 0) {
    return {
      insight: `Your ${config.conversionEvent.toLowerCase()} campaign is performing well. Your CPA is within target, engagement is healthy, and your audience hasn't fatigued. Keep monitoring frequency as your campaign matures.`,
      recommendedActions: [
        "Continue current campaign strategy",
        "Monitor frequency weekly to catch early fatigue signals",
        "Consider testing a new creative variant to stay ahead of potential drops",
      ],
    };
  }

  const hasHighCpa = flags.some((f) => f.id === "high_cpa");
  const hasCtrDrop = flags.some((f) => f.id === "ctr_drop");
  const hasAudienceFatigue = flags.some((f) => f.id === "audience_fatigue");
  const hasLowConversion = flags.some((f) => f.id === "low_conversion_efficiency");

  const parts: string[] = [];

  if (hasHighCpa) {
    parts.push(`Your cost per ${config.conversionEvent.toLowerCase()} is higher than your target of $${config.targetCpa.toFixed(2)}`);
  }

  if (hasCtrDrop && hasAudienceFatigue) {
    parts.push("CTR has dropped and frequency is high, suggesting your audience has seen the same ad too many times");
  } else if (hasCtrDrop) {
    parts.push("your click-through rate has dropped significantly from the previous period");
  } else if (hasAudienceFatigue) {
    parts.push("your audience frequency is high, indicating creative fatigue is setting in");
  }

  if (hasLowConversion) {
    parts.push(`you are spending significant budget without enough ${config.conversionEvent.toLowerCase()} conversions to justify it`);
  }

  let insight = "";
  if (parts.length === 1) {
    insight = parts[0]!.charAt(0).toUpperCase() + parts[0]!.slice(1) + ".";
  } else if (parts.length === 2) {
    insight = parts[0]!.charAt(0).toUpperCase() + parts[0]!.slice(1) + `. Additionally, ${parts[1]}.`;
  } else {
    const last = parts.pop()!;
    insight = parts.map((p, i) => (i === 0 ? p.charAt(0).toUpperCase() + p.slice(1) : p)).join(", ") + `. On top of this, ${last}.`;
  }

  const actions: string[] = [];

  if (hasCtrDrop || hasAudienceFatigue) {
    actions.push("Refresh your ad creatives with new visuals or copy");
    actions.push("Rotate in a new audience segment to reduce frequency");
  }

  if (hasHighCpa) {
    actions.push("Review your landing page conversion rate for drop-off points");
    actions.push(`Consider narrowing your audience targeting to higher-intent users`);
  }

  if (hasLowConversion) {
    actions.push("Pause underperforming ad sets and reallocate budget to top performers");
    actions.push("A/B test a new offer or incentive to improve conversion rate");
  }

  if (actions.length === 0) {
    actions.push("Monitor campaign performance over the next 24-48 hours");
  }

  return { insight, recommendedActions: actions };
}

function randomBetween(min: number, max: number, decimals = 2): number {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(decimals));
}

export function simulateNextDay(): AdMetrics {
  const prev = { ...currentMetrics };

  const newCtr = randomBetween(1.2, 3.5);
  const newImpressions = Math.round(randomBetween(30000, 65000, 0));
  const newClicks = Math.round(newImpressions * (newCtr / 100));
  const newConversions = Math.round(randomBetween(1, 15, 0));
  const newSpend = randomBetween(1500, 4500);
  const newCpa = newConversions > 0 ? parseFloat((newSpend / newConversions).toFixed(2)) : 9999;
  const newCpc = newClicks > 0 ? parseFloat((newSpend / newClicks).toFixed(2)) : 0;
  const newFrequency = randomBetween(1.5, 6.5);

  currentMetrics = {
    spend: newSpend,
    impressions: newImpressions,
    clicks: newClicks,
    ctr: newCtr,
    cpc: newCpc,
    frequency: newFrequency,
    conversions: newConversions,
    cpa: newCpa,
    previous_ctr: prev.ctr,
  };

  return { ...currentMetrics };
}
