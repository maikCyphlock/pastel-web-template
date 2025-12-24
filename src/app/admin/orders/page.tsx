import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getAllOrders } from "@/lib/db";
import OrdersTable from "@/components/admin/OrdersTable";

export default async function OrdersPage() {
    const authenticated = await isAuthenticated();
    if (!authenticated) {
        redirect("/admin/login");
    }

    const orders = await getAllOrders();

    return (
        <div className="container mx-auto px-6 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-serif mb-2">Pedidos</h1>
                <p className="text-muted-foreground">Gestiona los pedidos de tus clientes</p>
            </div>

            <OrdersTable orders={orders} />
        </div>
    );
}

