
"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { aiPortfolioFromFreelanceFlow, AIPortfolioFromFreelanceFlowOutput } from "@/ai/flows/ai-portfolio-from-freelance-flow";
import { Bot, Loader2, Send, Sparkles } from "lucide-react";

const formSchema = z.object({
  freelanceFlowHistory: z.string().min(20, { message: "Please provide a detailed history of your work on FreelanceFlow." }),
  stylePreferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiPortfolioPage() {
  const { toast } = useToast();
  const [generation, setGeneration] = React.useState<AIPortfolioFromFreelanceFlowOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      freelanceFlowHistory: "",
      stylePreferences: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneration(null);
    try {
      const result = await aiPortfolioFromFreelanceFlow(values);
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
      <Header title="AI Portfolio Generator" />
      <main className="flex-1 p-4 md:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Generate Your AI Portfolio</CardTitle>
              <CardDescription>
                Provide your FreelanceFlow history and let our AI create a professional portfolio for you.
              </CardDescription>
            </CardHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="freelanceFlowHistory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>FreelanceFlow History</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your completed projects, skills demonstrated, and client feedback from your FreelanceFlow profile..." 
                            className="min-h-[200px]"
                            {...field} />
                        </FormControl>
                        <FormDescription>
                          Be as detailed as possible for the best results.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stylePreferences"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Style Preferences (Optional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., 'A professional and corporate tone', 'A creative and modern style', 'Focus on my web development skills'." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2" />}
                    Generate Portfolio
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
          
          <div className="space-y-4">
            <Card className="min-h-[500px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="text-primary"/> Your Generated Portfolio
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center gap-4 text-center h-full">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">AI is building your portfolio... <br/>This may take a moment.</p>
                  </div>
                ) : generation ? (
                  <div className="space-y-6 whitespace-pre-wrap text-sm text-muted-foreground">
                    {generation.portfolioContent}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 text-center h-full">
                    <Sparkles className="h-12 w-12 text-muted-foreground/50"/>
                    <p className="text-muted-foreground">Your AI-generated portfolio content will appear here.</p>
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
