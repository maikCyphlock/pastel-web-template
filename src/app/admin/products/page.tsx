import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getAllProducts } from "@/lib/db";
import ProductsTable from "@/components/admin/ProductsTable";

export default async function ProductsPage() {
    const authenticated = await isAuthenticated();
    if (!authenticated) {
        redirect("/admin/login");
    }

    const products = await getAllProducts();

    return (
        <div className="container mx-auto px-6 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-serif mb-2">Productos</h1>
                    <p className="text-muted-foreground">Gestiona tu catálogo de productos</p>
                </div>
            </div>

            <ProductsTable products={products} />
        </div>
    );
}

