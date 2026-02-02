import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Bot, ClipboardCheck, GraduationCap } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Driven Threat Simulation",
    description: "Generate realistic cyber-attack scenarios using AI to test your team's response capabilities in a safe, controlled environment.",
  },
  {
    icon: ClipboardCheck,
    title: "Compliance & Governance Reporting",
    description: "Ensure your security protocols meet industry standards with automated compliance checks and detailed governance reports.",
  },
  {
    icon: GraduationCap,
    title: "Customizable Training Modules",
    description: "Create and deploy tailored cybersecurity training exercises for different teams and skill levels within your organization.",
  },
];

export default function SimuGuardPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="SimuGuard" />
      <main className="flex-1 p-4 md:p-8">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>SimuGuard: Enterprise Cybersecurity Simulation</CardTitle>
                  <CardDescription>
                    Simulate & govern cybersecurity risks in a compliant, AI-driven environment.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                SimuGuard offers an enterprise-grade platform for simulating complex cybersecurity threats and training your response teams. Our licensing model provides full access to our AI-driven simulation engine, priced annually based on your organization's needs.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Core Features</CardTitle>
              <CardDescription>
                Empowering organizations to build cyber-resilience.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col items-center text-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
