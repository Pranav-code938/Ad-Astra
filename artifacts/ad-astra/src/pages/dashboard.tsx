import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, ChevronRight, RefreshCw, AlertTriangle, Info, Zap } from "lucide-react";
import { useAnalyzeAds, useSimulateNextDay } from "@workspace/api-client-react";
import Navbar from "@/components/Navbar";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [config, setConfig] = useState<any>(null);

  const analyzeAds = useAnalyzeAds();
  const simulateNextDay = useSimulateNextDay();

  useEffect(() => {
    const saved = localStorage.getItem("adAstraConfig");
    if (!saved) {
      setLocation("/onboarding");
      return;
    }
    try {
      const parsed = JSON.parse(saved);
      setConfig(parsed);
      if (!analyzeAds.data && !analyzeAds.isPending) {
        analyzeAds.mutate({ data: parsed });
      }
    } catch (e) {
      setLocation("/onboarding");
    }
  }, []);

  if (!config) return null;

  const handleSimulate = () => {
    simulateNextDay.mutate({ data: config });
  };

  const currentData = simulateNextDay.data || analyzeAds.data;
  const isPending = analyzeAds.isPending || simulateNextDay.isPending;

  const renderHealthBadge = (status?: string) => {
    if (!status) return null;
    if (status === "GOOD") {
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200 px-3 py-1"><CheckCircle2 className="w-4 h-4 mr-1" /> GOOD</Badge>;
    }
    if (status === "AVERAGE") {
      return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200 px-3 py-1"><AlertTriangle className="w-4 h-4 mr-1" /> AVERAGE</Badge>;
    }
    return <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-red-200 px-3 py-1"><AlertCircle className="w-4 h-4 mr-1" /> POOR</Badge>;
  };

  const getSeverityIcon = (severity: string) => {
    if (severity === "critical") return <AlertCircle className="w-5 h-5 text-red-500" />;
    if (severity === "warning") return <AlertTriangle className="w-5 h-5 text-orange-500" />;
    return <Info className="w-5 h-5 text-blue-500" />;
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col">
      <Navbar showHomeButton />

      <main className="flex-1 p-6">
        <div className="max-w-6xl mx-auto space-y-6">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-1">Morning Briefing</h1>
              <p className="text-muted-foreground">Here is your clear, jargon-free update on your ads.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-card px-4 py-2 rounded-xl border border-border shadow-sm">
                <span className="text-sm font-medium text-muted-foreground">Overall Health</span>
                {isPending ? (
                  <div className="w-20 h-6 bg-muted rounded animate-pulse" />
                ) : (
                  renderHealthBadge(currentData?.healthStatus)
                )}
              </div>
              <Button
                onClick={handleSimulate}
                disabled={isPending}
                variant="outline"
                size="sm"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isPending ? "animate-spin" : ""}`} />
                Simulate Next Day
              </Button>
            </div>
          </div>

          <Card className="border-primary/20 bg-primary/5 shadow-none animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground">Analyst Insight</h3>
                  {isPending ? (
                    <div className="space-y-2">
                      <div className="h-4 bg-primary/10 rounded w-full animate-pulse" />
                      <div className="h-4 bg-primary/10 rounded w-5/6 animate-pulse" />
                    </div>
                  ) : (
                    <p className="text-foreground/80 leading-relaxed">
                      {currentData?.insight || "Waiting for data..."}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            {[
              { label: "CPA", value: currentData?.metrics?.cpa, prefix: "$" },
              { label: "Spend", value: currentData?.metrics?.spend, prefix: "$" },
              { label: "Conversions", value: currentData?.metrics?.conversions, prefix: "" },
              { label: "CTR", value: currentData?.metrics?.ctr, prefix: "", suffix: "%" },
              { label: "Frequency", value: currentData?.metrics?.frequency, prefix: "" },
              { label: "Impressions", value: currentData?.metrics?.impressions?.toLocaleString(), prefix: "" },
            ].map((metric, i) => (
              <Card key={i} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground mb-1">{metric.label}</div>
                  {isPending ? (
                    <div className="h-7 bg-muted rounded w-16 animate-pulse" />
                  ) : (
                    <div className="text-2xl font-bold">
                      {metric.prefix}{metric.value ?? "0"}{metric.suffix}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-muted-foreground" />
                  Detected Issues
                </CardTitle>
                <CardDescription>Signals that need your attention</CardDescription>
              </CardHeader>
              <CardContent>
                {isPending ? (
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="w-5 h-5 bg-muted rounded-full animate-pulse" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
                          <div className="h-3 bg-muted rounded w-full animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : currentData?.flags && currentData.flags.length > 0 ? (
                  <div className="space-y-4">
                    {currentData.flags.map((flag) => (
                      <div key={flag.id} className="flex gap-3 items-start pb-4 border-b border-border/50 last:border-0 last:pb-0">
                        <div className="mt-0.5">{getSeverityIcon(flag.severity)}</div>
                        <div>
                          <div className="font-medium text-sm mb-1">{flag.label}</div>
                          <div className="text-sm text-muted-foreground leading-relaxed">{flag.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-2 opacity-50" />
                    <p>No critical issues detected.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
                  Recommended Actions
                </CardTitle>
                <CardDescription>What you should do today</CardDescription>
              </CardHeader>
              <CardContent>
                {isPending ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-3 items-center">
                        <div className="w-4 h-4 bg-muted rounded animate-pulse" />
                        <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
                      </div>
                    ))}
                  </div>
                ) : currentData?.recommendedActions && currentData.recommendedActions.length > 0 ? (
                  <div className="space-y-3">
                    {currentData.recommendedActions.map((action, i) => (
                      <div key={i} className="flex gap-3 items-start group">
                        <div className="mt-0.5 text-primary">
                          <ChevronRight className="w-4 h-4" />
                        </div>
                        <div className="text-sm font-medium text-foreground/90 leading-relaxed group-hover:text-foreground transition-colors">
                          {action}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Keep your campaigns running as is.</p>
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        </div>
      </main>
    </div>
  );
}
