import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PARTNERSHIP_ROADMAP } from "@/lib/constants";

export default function PartnershipsPage() {
  return (
    <div className="flex h-full min-h-screen flex-col">
      <Header title="Partnership Roadmap" />
      <main className="flex-1 p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Partnership Opportunities</CardTitle>
            <CardDescription>
              Building long-term relationships through strategic integrations and collaborations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">App</TableHead>
                  <TableHead>Potential Partners</TableHead>
                  <TableHead>Integration / Collaboration Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PARTNERSHIP_ROADMAP.map((item) => (
                  <TableRow key={item.app}>
                    <TableCell className="font-medium">{item.app}</TableCell>
                    <TableCell>{item.potentialPartners}</TableCell>
                    <TableCell>{item.collaborationType}</TableCell>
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
