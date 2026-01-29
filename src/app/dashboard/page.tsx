import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, DollarSign, GitBranch, Handshake, Milestone } from "lucide-react";
import { PRINCIPLES, BUNDLE_STRATEGIES, EXECUTION_ROADMAP } from "@/lib/constants";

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
                Revenue Potential
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary">$300k+</div>
              <p className="text-xs text-muted-foreground">
                potential recurring revenue to be unlocked in 6-12 months.
              </p>
            </CardContent>
          </Card>
        </div>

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
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Milestone className="h-5 w-5 text-primary" />
                6–12 Month Execution Roadmap
              </CardTitle>
              <CardDescription>
                A phased approach to launch, generate revenue, and scale.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-3">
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
        </div>
      </main>
    </div>
  );
}
