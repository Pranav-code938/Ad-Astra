import { useState } from "react";
import { useLocation } from "wouter";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Facebook, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";

const onboardingSchema = z.object({
  businessGoal: z.string().min(1, "Please select a business goal"),
  conversionEvent: z.string().min(1, "Please select a conversion event"),
  targetCpa: z.coerce.number().min(1, "Must be greater than 0"),
  dailyBudget: z.coerce.number().min(1, "Must be greater than 0"),
  deliveryMethod: z.string().min(1, "Please select a delivery method"),
});

type OnboardingValues = z.infer<typeof onboardingSchema>;

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const form = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      businessGoal: "",
      conversionEvent: "",
      targetCpa: 0,
      dailyBudget: 0,
      deliveryMethod: "",
    },
  });

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 1500);
  };

  const onSubmit = (data: OnboardingValues) => {
    localStorage.setItem("adAstraConfig", JSON.stringify(data));
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background/50">
      <Navbar showHomeButton />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Configure Ad Astra</h1>
            <p className="text-muted-foreground mt-2">Let's set up your account to get the most accurate insights.</p>
          </div>

          <Card className="border-border/50 shadow-lg shadow-primary/5">
            <CardHeader className="pb-4">
              <CardTitle>Account Details</CardTitle>
              <CardDescription>Connect your data and define your goals.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-8 p-4 rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1877F2]/10 flex items-center justify-center text-[#1877F2]">
                      <Facebook className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Meta Ads Account</h3>
                      <p className="text-xs text-muted-foreground">
                        {isConnected ? "Connected to Acme Corp" : "Not connected"}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant={isConnected ? "outline" : "default"}
                    onClick={handleConnect}
                    disabled={isConnecting || isConnected}
                    className={isConnected ? "text-green-600 border-green-200 bg-green-50 hover:bg-green-50 hover:text-green-600" : ""}
                  >
                    {isConnecting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    {isConnected ? "Connected" : "Connect"}
                  </Button>
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="businessGoal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Goal</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select goal" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Get more purchases">Get more purchases</SelectItem>
                              <SelectItem value="Get more leads">Get more leads</SelectItem>
                              <SelectItem value="Increase traffic">Increase traffic</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="conversionEvent"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Conversion Event</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select event" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Purchase">Purchase</SelectItem>
                              <SelectItem value="Add to Cart">Add to Cart</SelectItem>
                              <SelectItem value="WhatsApp Message">WhatsApp Message</SelectItem>
                              <SelectItem value="Form Submission">Form Submission</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="targetCpa"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Target CPA ($)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g. 25" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dailyBudget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Daily Budget ($)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g. 100" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="deliveryMethod"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Insight Delivery Method</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="How should we send your reports?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Email">Email</SelectItem>
                              <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button type="submit" size="lg" disabled={!isConnected} className="w-full md:w-auto">
                      Complete Setup
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
