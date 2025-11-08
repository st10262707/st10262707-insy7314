'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from 'next/navigation'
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

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname();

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
                <Link href="/portal">
                    <SidebarMenuButton isActive={pathname === '/portal'}>
                        <LayoutDashboard />
                        Dashboard
                    </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/portal/send">
                    <SidebarMenuButton isActive={pathname === '/portal/send'}>
                        <ArrowUpRight />
                        Send Money
                    </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/portal/request">
                    <SidebarMenuButton isActive={pathname === '/portal/request'}>
                        <ArrowDownLeft />
                        Request Money
                    </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/portal/settings">
                    <SidebarMenuButton isActive={pathname === '/portal/settings'}>
                        <Settings />
                        Settings
                    </SidebarMenuButton>
                </Link>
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
                     <h1 className="text-2xl font-bold">
                        {pathname === '/portal' && 'Dashboard'}
                        {pathname === '/portal/send' && 'Send Money'}
                        {pathname === '/portal/request' && 'Request Money'}
                        {pathname === '/portal/settings' && 'Settings'}
                     </h1>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Avatar className="cursor-pointer">
                      <AvatarImage src="https://picsum.photos/seed/avatar/40/40" data-ai-hint="avatar person" />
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
                {children}
            </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
