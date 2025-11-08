import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="py-4 bg-card border-b">
        <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">Customer Portal</h1>
            <Button variant="outline" asChild>
                <Link href="/login">Logout</Link>
            </Button>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Welcome!</CardTitle>
          </CardHeader>
          <CardContent>
            <p>This is your customer portal. More features will be added soon.</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
