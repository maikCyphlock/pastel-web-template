"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import { LayoutDashboard, Package, ShoppingBag, LogOut, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminNavbar() {
    const pathname = usePathname();
    
    // No mostrar navbar en la página de login
    if (pathname === "/admin/login") {
        return null;
    }

    const navItems = [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/products", label: "Productos", icon: Package },
        { href: "/admin/orders", label: "Pedidos", icon: ShoppingBag },
    ];

    return (
        <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link href="/admin" className="text-xl font-bold font-serif">
                            Admin<span className="text-primary">.</span>
                        </Link>
                        <div className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors",
                                            isActive
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        )}
                                    >
                                        <Icon size={18} />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <Home size={18} />
                            <span className="hidden md:inline">Ver sitio</span>
                        </Link>
                        <form action={logoutAction}>
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                            >
                                <LogOut size={18} />
                                <span className="hidden md:inline">Salir</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </nav>
    );
}

