import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Target, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function Landing() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2" />
      </div>

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Zap className="w-4 h-4" />
          <span>Meta Ads Analytics</span>
        </div>

        <div className="mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-foreground max-w-4xl mx-auto">
            Ad Astra
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mt-3">
            Ad Insight Assistant
          </p>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          Get daily insights on what's wrong with your ads and how to fix it. No marketing jargon, just clear actionable signals.
        </p>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          <Link href="/onboarding" className="inline-block">
            <Button size="lg" className="h-14 px-8 text-lg rounded-full group">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Clear Signals</h3>
            <p className="text-muted-foreground">We cut through the noise to tell you exactly how your campaigns are performing.</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Actionable Advice</h3>
            <p className="text-muted-foreground">Get bullet-point recommendations on what to tweak to improve your ROI today.</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Daily Updates</h3>
            <p className="text-muted-foreground">Receive your personalized insights right in your inbox or WhatsApp every morning.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
