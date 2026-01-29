import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PRICING_ARCHITECTURE } from "@/lib/constants";

export default function PricingPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="Pricing Architecture" />
      <main className="flex-1 p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Pricing Models</CardTitle>
            <CardDescription>
              All pricing assumes a transparent communication and trust-first policy. Annual discounts are available.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">App</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Price / License</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRICING_ARCHITECTURE.map((item) => (
                  <TableRow key={item.app}>
                    <TableCell className="font-medium">{item.app}</TableCell>
                    <TableCell>{item.model}</TableCell>
                    <TableCell>{item.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
