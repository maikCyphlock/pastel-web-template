"use server";

import { login, logout } from "@/lib/auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { 
    createProduct, 
    updateProduct, 
    deleteProduct, 
    updateOrderStatus,
    Product 
} from "@/lib/db";

// Acciones de autenticación
export async function loginAction(formData: FormData) {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    if (!username || !password) {
        return { success: false, error: "Usuario y contraseña son requeridos" };
    }

    const result = await login(username, password);

    if (result.success) {
        redirect("/admin");
    }

    return result;
}

export async function logoutAction() {
    await logout();
    redirect("/admin/login");
}

// Acciones de productos
export async function createProductAction(formData: FormData) {
    const product: Omit<Product, "id"> = {
        name: formData.get("name") as string,
        description: formData.get("description") as string,
        price: parseFloat(formData.get("price") as string),
        category: formData.get("category") as string,
        imageUrl: formData.get("imageUrl") as string,
    };

    try {
        await createProduct(product);
        revalidatePath("/admin/products");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Error al crear el producto" };
    }
}

export async function updateProductAction(id: string, formData: FormData) {
    const updates: Partial<Product> = {};

    const name = formData.get("name");
    const description = formData.get("description");
    const price = formData.get("price");
    const category = formData.get("category");
    const imageUrl = formData.get("imageUrl");

    if (name) updates.name = name as string;
    if (description) updates.description = description as string;
    if (price) updates.price = parseFloat(price as string);
    if (category) updates.category = category as string;
    if (imageUrl) updates.imageUrl = imageUrl as string;

    try {
        await updateProduct(id, updates);
        revalidatePath("/admin/products");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Error al actualizar el producto" };
    }
}

export async function deleteProductAction(id: string) {
    try {
        await deleteProduct(id);
        revalidatePath("/admin/products");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Error al eliminar el producto" };
    }
}

// Acciones de pedidos
export async function updateOrderStatusAction(orderId: string, status: string) {
    try {
        await updateOrderStatus(orderId, status);
        revalidatePath("/admin/orders");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Error al actualizar el estado del pedido" };
    }
}

