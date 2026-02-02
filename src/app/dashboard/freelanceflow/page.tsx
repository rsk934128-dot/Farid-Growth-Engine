import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, CheckCircle2, Users, FileText } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "AI-Powered Talent Matching",
    description: "Our intelligent algorithms connect you with the perfect freelance talent for your projects, saving you time and effort in the hiring process.",
  },
  {
    icon: FileText,
    title: "Streamlined Project Management",
    description: "Manage projects, milestones, and deliverables all in one place. Keep track of progress and ensure timely completion.",
  },
  {
    icon: CheckCircle2,
    title: "Secure Escrow & Payments",
    description: "A built-in escrow system ensures that payments are secure and released only when milestones are met, building trust between clients and freelancers.",
  },
];

export default function FreelanceFlowPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="FreelanceFlow" />
      <main className="flex-1 p-4 md:p-8">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>FreelanceFlow: B2B SaaS Platform</CardTitle>
                  <CardDescription>
                    The complete solution for businesses to build and manage their own trusted freelance hiring ecosystem.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                FreelanceFlow provides a white-label platform for businesses to create a private talent marketplace. Our SaaS model is priced at a flat monthly rate, allowing you to scale your freelance workforce without worrying about commissions or hidden fees.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Core Features</CardTitle>
              <CardDescription>
                Everything you need to run an efficient freelance marketplace.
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
