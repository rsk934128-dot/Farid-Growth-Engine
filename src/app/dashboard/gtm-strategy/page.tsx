import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GTM_STRATEGIES } from "@/lib/constants";

export default function GtmStrategyPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="Go-To-Market Strategy" />
      <main className="flex-1 p-4 md:p-8">
        <Tabs defaultValue={GTM_STRATEGIES[0].app} className="space-y-4">
          <TabsList>
            {GTM_STRATEGIES.map((strategy) => (
              <TabsTrigger key={strategy.app} value={strategy.app}>
                {strategy.app}
              </TabsTrigger>
            ))}
          </TabsList>
          {GTM_STRATEGIES.map((strategy) => (
            <TabsContent key={strategy.app} value={strategy.app}>
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <strategy.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>{strategy.app}</CardTitle>
                      <CardDescription>
                        Target Market: {strategy.targetMarket}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold">GTM Approach</h3>
                    <p className="text-sm text-muted-foreground">{strategy.gtmApproach}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Key Messaging / Pitch</h3>
                    <p className="text-sm text-muted-foreground">{strategy.keyMessaging}</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
