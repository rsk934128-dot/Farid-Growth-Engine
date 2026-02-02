import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BUNDLE_STRATEGIES } from "@/lib/constants";
import { Layers } from "lucide-react";

export default function BundleStrategyPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="Bundle & Cross-Sell Strategy" />
      <main className="flex-1 p-4 md:p-8">
        <div className="space-y-8">
          <Card>
            <CardHeader>
                <CardTitle>Our Bundling Approach</CardTitle>
                <CardDescription>
                  We increase value and retention by offering strategic bundles. These packages encourage users to integrate more of our tools into their workflow, creating a stickier ecosystem.
                </CardDescription>
            </CardHeader>
          </Card>
          
          <div className="grid gap-6 md:grid-cols-2">
            {BUNDLE_STRATEGIES.map((strategy) => (
              <Card key={strategy.title}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Layers className="h-6 w-6" />
                    </div>
                    <div className="flex-grow">
                       <CardTitle className="text-xl leading-tight">{strategy.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {strategy.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
