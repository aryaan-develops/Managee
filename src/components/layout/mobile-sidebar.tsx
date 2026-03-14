"use client";

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    ShoppingCart,
    Receipt,
    FileText,
    Users,
    BarChart3,
    Settings
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

// Keep this in sync with sidebar.tsx or import it if exported
export const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Sales', href: '/sales', icon: ShoppingCart },
    { name: 'Expenditure', href: '/expenditure', icon: Receipt },
    { name: 'Invoices', href: '/invoices', icon: FileText },
    { name: 'Vendors', href: '/vendors', icon: Users },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
];

export function MobileSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Sidebar</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] flex flex-col p-0">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex h-14 items-center border-b px-6">
                    <span className="text-lg font-bold">Canteen Finance</span>
                </div>
                <div className="flex-1 overflow-auto py-4">
                    <nav className="grid gap-1 px-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground",
                                    pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="mt-auto border-t p-4 flex items-center justify-between">
                    <Link
                        href="/settings"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                    >
                        <Settings className="h-4 w-4" />
                        Settings
                    </Link>
                    <ThemeToggle />
                </div>
            </SheetContent>
        </Sheet>
    );
}
