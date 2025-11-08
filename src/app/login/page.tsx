'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mountain } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // This is where Firebase login logic would go.
        // For now, we'll just simulate a successful login.
        if (email && password) {
            toast({
                title: "Login Successful",
                description: "Redirecting to the portal...",
            });
            router.push('/portal');
        } else {
            toast({
                variant: "destructive",
                title: "Login Failed",
                description: "Please enter your email and password.",
            });
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <div className="w-full max-w-md mx-4 space-y-4">
                 <div className="flex flex-col items-center">
                    <Link href="/" className="flex items-center gap-2 mb-4">
                        <Mountain className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold">Acme Payments</span>
                    </Link>
                </div>
                <Card className="shadow-lg">
                    <CardHeader className="text-center">
                        <CardTitle>Payments Portal Login</CardTitle>
                        <CardDescription>Enter your credentials to access your account.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Password</Label>
                                    <Link href="#" className="text-sm text-primary hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full">
                                Login
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="text-sm text-center flex-col">
                        <p>No account? This is by design.</p>
                        <p className="text-muted-foreground">Please contact support for access.</p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
