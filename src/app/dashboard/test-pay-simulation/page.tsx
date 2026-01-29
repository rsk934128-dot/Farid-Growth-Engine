"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useStreamableValue } from 'ai/rsc';

import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { aiPricingSafeguard, AIPricingSafeguardOutput } from "@/ai/flows/ai-pricing-safeguard";
import { AlertCircle, Bot, Loader2, Send, Sparkles } from "lucide-react";

const formSchema = z.object({
  financialCalculationDescription: z.string().min(10, { message: "Please provide more details about the calculation." }),
  pricingDetails: z.string().min(10, { message: "Please provide more details about the pricing." }),
  aiAgentDetails: z.string().min(10, { message: "Please provide more details about the AI agent." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function TestPaySimulationPage() {
  const { toast } = useToast();
  const [generation, setGeneration] = React.useState<AIPricingSafeguardOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      financialCalculationDescription: "",
      pricingDetails: "",
      aiAgentDetails: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneration(null);
    try {
      const result = await aiPricingSafeguard(values);
      setGeneration(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred.",
        description: "Failed to get a response from the AI. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="TestPay AI Guard" />
      <main className="flex-1 p-4 md:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>AI Pricing Safeguard</CardTitle>
              <CardDescription>
                Use this AI tool to monitor and reason about potential pricing issues in financial calculations performed by other AI agents.
              </CardDescription>
            </CardHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="financialCalculationDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Financial Calculation Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., Calculating recurring subscription fees with tiered pricing and usage-based add-ons." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pricingDetails"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pricing Details</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., Basic: $10/mo for 100 units. Pro: $50/mo for 1000 units. Overage: $0.10/unit." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="aiAgentDetails"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>AI Agent Details</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., Agent uses a decision tree to classify user tier and calculates final price by summing base fee and overage charges." {...field} />
                        </FormControl>
                         <FormDescription>
                          Describe the AI agent performing the calculation, including its logic and constraints.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2" />}
                    Analyze with AI
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
          
          <div className="space-y-4">
            <Card className="min-h-[500px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="text-primary"/> Analysis Result
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center gap-4 text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">AI is analyzing the details... <br/>This may take a moment.</p>
                  </div>
                ) : generation ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-destructive">Potential Pricing Issues</h3>
                      <p className="text-sm text-muted-foreground">{generation.potentialPricingIssues}</p>
                    </div>
                     <div className="space-y-2">
                      <h3 className="font-semibold">Reasoning</h3>
                      <p className="text-sm text-muted-foreground">{generation.reasoning}</p>
                    </div>
                     <div className="space-y-2">
                      <h3 className="font-semibold text-green-600">Recommendations</h3>
                      <p className="text-sm text-muted-foreground">{generation.recommendations}</p>
                    </div>
                     <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2"><AlertCircle/>Overall Risk Assessment</h3>
                      <p className="text-sm font-medium">{generation.overallRiskAssessment}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 text-center h-full">
                    <Sparkles className="h-12 w-12 text-muted-foreground/50"/>
                    <p className="text-muted-foreground">Your AI-powered risk assessment will appear here.</p>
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
