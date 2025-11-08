'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Mountain, LayoutDashboard, Settings, LogOut, ArrowUpRight, ArrowDownLeft, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const transactions = [
  {
    id: "txn_001",
    date: "2024-07-15",
    description: "Stripe Payout",
    amount: 1250.75,
    currency: "USD",
    type: "incoming",
    status: "Completed"
  },
  {
    id: "txn_002",
    date: "2024-07-14",
    description: "Transfer to Wise",
    amount: -500.00,
    currency: "USD",
    type: "outgoing",
    status: "Completed"
  },
  {
    id: "txn_003",
    date: "2024-07-13",
    description: "Payment from Acme Ltd.",
    amount: 3450.00,
    currency: "EUR",
    type: "incoming",
    status: "Completed"
  },
  {
    id: "txn_004",
    date: "2024-07-12",
    description: "Office Supplies",
    amount: -75.50,
    currency: "USD",
    type: "outgoing",
    status: "Pending"
  },
  {
    id: "txn_005",
    date: "2024-07-11",
    description: "Shopify Sales",
    amount: 2100.25,
    currency: "CAD",
    type: "incoming",
    status: "Completed"
  }
];


export default function PortalPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background text-foreground">
        <Sidebar>
          <SidebarHeader>
             <div className="flex items-center gap-2">
                <Mountain className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Acme Payments</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <LayoutDashboard />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ArrowUpRight />
                  Send Money
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ArrowDownLeft />
                  Request Money
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings />
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <Link href="/login" className="w-full">
                <Button variant="ghost" className="w-full justify-start gap-2">
                    <LogOut />
                    Logout
                </Button>
            </Link>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
            <header className="p-4 flex justify-between items-center border-b">
                <div className="flex items-center gap-4">
                     <SidebarTrigger className="md:hidden" />
                     <h1 className="text-2xl font-bold">Dashboard</h1>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Avatar className="cursor-pointer">
                      <AvatarImage src="https://picsum.photos/seed/avatar/40/40" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Billing</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuSeparator />
                     <DropdownMenuItem asChild>
                        <Link href="/login">Logout</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </header>
            <main className="p-4 sm:p-6 grid gap-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">USD Balance</CardTitle>
                            <span className="text-sm font-medium">🇺🇸</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">$12,450.62</div>
                            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">EUR Balance</CardTitle>
                            <span className="text-sm font-medium">🇪🇺</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">€8,120.99</div>
                            <p className="text-xs text-muted-foreground">+5.7% from last month</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">CAD Balance</CardTitle>
                             <span className="text-sm font-medium">🇨🇦</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">$4,500.00</div>
                            <p className="text-xs text-muted-foreground">-0.5% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">ZAR Balance</CardTitle>
                             <span className="text-sm font-medium">🇿🇦</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">R75,000.00</div>
                            <p className="text-xs text-muted-foreground">+1.2% from last month</p>
                        </CardContent>
                    </Card>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Transaction History</CardTitle>
                        <CardDescription>A list of your recent transactions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="hidden sm:table-cell">Type</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="hidden sm:table-cell">Status</TableHead>
                                     <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.map((txn) => (
                                <TableRow key={txn.id}>
                                    <TableCell className="hidden sm:table-cell">
                                        {txn.type === 'incoming' ? 
                                            <ArrowDownLeft className="h-5 w-5 text-green-500" /> : 
                                            <ArrowUpRight className="h-5 w-5 text-red-500" />
                                        }
                                    </TableCell>
                                    <TableCell>
                                        <div className="font-medium">{txn.description}</div>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{txn.date}</TableCell>
                                    <TableCell className={`text-right font-semibold ${txn.type === 'incoming' ? 'text-green-600' : 'text-foreground'}`}>
                                        {txn.amount.toLocaleString('en-US', { style: 'currency', currency: txn.currency })}
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge variant={txn.status === 'Completed' ? 'default' : 'secondary'} className={txn.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>{txn.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                         <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                                <DropdownMenuItem>Download Receipt</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
