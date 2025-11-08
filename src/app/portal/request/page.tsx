'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function RequestMoneyPage() {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Request Money</CardTitle>
                <CardDescription>Generate a payment link to request funds.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount">Amount to Request</Label>
                            <Input id="amount" placeholder="500" type="number" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="request-currency">Currency</Label>
                            <Select>
                                <SelectTrigger id="request-currency">
                                    <SelectValue placeholder="Select currency" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="usd">USD 🇺🇸</SelectItem>
                                    <SelectItem value="eur">EUR 🇪🇺</SelectItem>
                                    <SelectItem value="cad">CAD 🇨🇦</SelectItem>
                                    <SelectItem value="zar">ZAR 🇿🇦</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="payer-email">Payer's Email (Optional)</Label>
                        <Input id="payer-email" placeholder="payer@example.com" type="email" />
                        <p className="text-xs text-muted-foreground">We'll send the payment link to this email.</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="For services rendered" />
                    </div>

                    <Button type="submit" className="w-full">
                        Generate Payment Link
                    </Button>

                    <div className="pt-4 space-y-2 hidden">
                        <Label htmlFor="payment-link">Your Payment Link</Label>
                        <div className="flex gap-2">
                            <Input id="payment-link" value="https://acme.payments/pay/xyz123abc" readOnly />
                            <Button variant="outline">Copy</Button>
                        </div>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
