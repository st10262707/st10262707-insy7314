'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SendMoneyPage() {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Send Money</CardTitle>
                <CardDescription>Transfer funds to another account securely.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount">You Send</Label>
                            <Input id="amount" placeholder="1,000" type="number" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="send-currency">Currency</Label>
                            <Select>
                                <SelectTrigger id="send-currency">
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

                    <div className="p-4 rounded-md border border-dashed flex items-center justify-center text-sm text-muted-foreground">
                        <p>Exchange Rate: 1 USD = 18.50 ZAR (example)</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label htmlFor="recipient-amount">Recipient Gets</Label>
                            <Input id="recipient-amount" placeholder="18,500" type="number" disabled />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="recipient-currency">Currency</Label>
                             <Select defaultValue="zar">
                                <SelectTrigger id="recipient-currency">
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
                        <Label htmlFor="recipient-email">Recipient's Email</Label>
                        <Input id="recipient-email" placeholder="recipient@example.com" type="email" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="reference">Reference</Label>
                        <Input id="reference" placeholder="Invoice #123" />
                    </div>
                    <Button type="submit" className="w-full">
                        Review and Send
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
