"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, DollarSign, Handshake, Milestone, CheckSquare, Circle } from "lucide-react";
import { PRINCIPLES, BUNDLE_STRATEGIES, EXECUTION_ROADMAP } from "@/lib/constants";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"

const revenueChartData = [
  { phase: "0m", revenue: 0 },
  { phase: "3m", revenue: 75 },
  { phase: "6m", revenue: 150 },
  { phase: "9m", revenue: 225 },
  { phase: "12m", revenue: 300 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const partnershipChecklist = [
    { text: "API Integration Complete", completed: true },
    { text: "Co-marketing campaign launch", completed: false },
    { text: "Bundling in Base-Platform", completed: true },
];


export default function DashboardOverviewPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="Overview" />
      <main className="flex-1 space-y-6 p-4 md:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Welcome to the Farid Growth Engine</CardTitle>
              <CardDescription>
                A 6-12 month actionable roadmap reflecting Sheikh Farid's philosophy of trust, quality, and long-term value.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {PRINCIPLES.map((principle) => (
                  <div key={principle.title} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{principle.title}</h3>
                      <p className="text-sm text-muted-foreground">{principle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Revenue Target
              </CardTitle>
               <CardDescription>
                Projected growth to $300k+ ARR in 12 months.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[150px] w-full">
                <LineChart
                  accessibilityLayer
                  data={revenueChartData}
                  margin={{
                    top: 5,
                    right: 10,
                    left: -20,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis
                    dataKey="phase"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => `$${value}k`}
                    domain={[0, 300]}
                  />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent
                      formatter={(value) => `$${value}k`}
                      hideIndicator
                     />}
                  />
                  <Line
                    dataKey="revenue"
                    type="monotone"
                    stroke="var(--color-revenue)"
                    strokeWidth={2}
                    dot={true}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Milestone className="h-5 w-5 text-primary" />
                6–12 Month Execution Roadmap
              </CardTitle>
              <CardDescription>
                A phased approach to launch, generate revenue, and scale across four key phases.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {EXECUTION_ROADMAP.map((phase) => (
                  <div key={phase.phase} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{phase.phase}</div>
                      <div>
                        <h4 className="font-semibold">{phase.title}</h4>
                        <p className="text-xs text-muted-foreground">{phase.duration}</p>
                      </div>
                    </div>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
                      {phase.tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Handshake className="h-5 w-5 text-primary" />
                Bundle & Cross-Sell
              </CardTitle>
              <CardDescription>
                Strategies to increase contract value and customer retention.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {BUNDLE_STRATEGIES.map((bundle) => (
                <div key={bundle.title}>
                  <h3 className="font-semibold">{bundle.title}</h3>
                  <p className="text-sm text-muted-foreground">{bundle.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-primary" />
                Partnership Onboarding
              </CardTitle>
               <CardDescription>
                Key steps for successful partner integration.
              </CardDescription>
            </CardHeader>
            <CardContent>
                 <ul className="space-y-3">
                    {partnershipChecklist.map((item) => (
                      <li key={item.text} className="flex items-center gap-3">
                        {item.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : (
                            <Circle className="h-5 w-5 text-muted-foreground/50" />
                        )}
                        <span className="text-sm">{item.text}</span>
                      </li>
                    ))}
                 </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
