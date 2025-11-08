import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:py-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-4 text-primary">
            Welcome
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Navigate to the customer portal.
          </p>
        </header>
        <div className="flex justify-center">
            <Button asChild>
                <Link href="/login">Go to Login</Link>
            </Button>
        </div>
      </main>
    </div>
  );
}
