import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getAllProducts, getAllOrders } from "@/lib/db";
import { Package, ShoppingBag, DollarSign, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
    const authenticated = await isAuthenticated();
    if (!authenticated) {
        redirect("/admin/login");
    }

    const [products, orders] = await Promise.all([
        getAllProducts(),
        getAllOrders(),
    ]);

    const stats = {
        totalProducts: products.length,
        activeProducts: products.filter((p) => p.status === "Active").length,
        totalOrders: orders.length,
        pendingOrders: orders.filter((o) => o.status === "Pending").length,
        totalRevenue: orders
            .filter((o) => o.status === "Completed")
            .reduce((sum, o) => sum + o.total, 0),
    };

    return (
        <div className="container mx-auto px-6 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-serif mb-2">Dashboard</h1>
                <p className="text-muted-foreground">Bienvenido al panel de administración</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Productos"
                    value={stats.totalProducts}
                    icon={Package}
                    color="text-blue-600"
                    bgColor="bg-blue-50"
                />
                <StatCard
                    title="Productos Activos"
                    value={stats.activeProducts}
                    icon={Package}
                    color="text-green-600"
                    bgColor="bg-green-50"
                />
                <StatCard
                    title="Total Pedidos"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    color="text-purple-600"
                    bgColor="bg-purple-50"
                />
                <StatCard
                    title="Pedidos Pendientes"
                    value={stats.pendingOrders}
                    icon={TrendingUp}
                    color="text-orange-600"
                    bgColor="bg-orange-50"
                />
            </div>

            {/* Revenue Card */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 mb-8 border border-primary/20">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-muted-foreground text-sm mb-1">Ingresos Totales</p>
                        <p className="text-3xl font-bold text-foreground">${stats.totalRevenue.toFixed(2)}</p>
                    </div>
                    <div className="p-4 bg-primary/20 rounded-full">
                        <DollarSign className="text-primary" size={32} />
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                    href="/admin/products"
                    className="bg-white border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold font-serif">Gestionar Productos</h3>
                        <Package className="text-primary" size={24} />
                    </div>
                    <p className="text-muted-foreground">
                        Agrega, edita o elimina productos de tu catálogo
                    </p>
                </Link>

                <Link
                    href="/admin/orders"
                    className="bg-white border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold font-serif">Gestionar Pedidos</h3>
                        <ShoppingBag className="text-primary" size={24} />
                    </div>
                    <p className="text-muted-foreground">
                        Revisa y actualiza el estado de los pedidos
                    </p>
                </Link>
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    icon: Icon,
    color,
    bgColor,
}: {
    title: string;
    value: number;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    color: string;
    bgColor: string;
}) {
    return (
        <div className="bg-white border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${bgColor} rounded-xl`}>
                    <Icon className={color} size={24} />
                </div>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
            <p className="text-sm text-muted-foreground">{title}</p>
        </div>
    );
}

