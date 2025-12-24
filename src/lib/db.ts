import { createClient } from "@libsql/client";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

/**
 * Configuración de Turso Database
 * 
 * Variables de entorno necesarias:
 * - TURSO_DATABASE_URL: URL de tu base de datos Turso (obténla desde https://turso.tech)
 * - TURSO_AUTH_TOKEN: Token de autenticación de Turso (opcional para desarrollo local)
 * 
 * Para obtener las credenciales:
 * 1. Crea una cuenta en https://turso.tech
 * 2. Crea una base de datos
 * 3. Copia la URL y el token de autenticación desde el dashboard
 * 
 * Para desarrollo local puedes usar:
 * - TURSO_DATABASE_URL=file:./local.db
 * - TURSO_AUTH_TOKEN= (no requerido)
 */

// Interfaces (mantenemos las mismas para no romper el código)
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    status?: string; // Para uso en admin
}

export interface OrderItem {
    productId: string;
    quantity: number;
}

export interface CreateOrderParams {
    customerName: string;
    contact: string;
    items: OrderItem[];
    total: number;
    status?: "Pending" | "Confirmed" | "Completed";
}

export interface Order {
    id: string;
    customerName: string;
    contact: string;
    items: string; // JSON string
    total: number;
    status: string;
    createdAt: string;
}

export interface AdminUser {
    id: string;
    username: string;
    password: string;
}

// Obtener cliente de Turso
function getTursoClient() {
    const url = process.env.TURSO_DATABASE_URL;
    const authToken = process.env.TURSO_AUTH_TOKEN;

    if (!url) {
        throw new Error("TURSO_DATABASE_URL is not defined");
    }

    // Si hay authToken, usarlo (producción), si no, asumir que es local
    return createClient({
        url,
        authToken,
    });
}

// Inicializar esquema de base de datos
async function initializeDatabase() {
    const client = getTursoClient();

    // Crear tabla de usuarios admin si no existe
    await client.execute(`
        CREATE TABLE IF NOT EXISTS admin_users (
            id TEXT PRIMARY KEY,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            createdAt TEXT DEFAULT (datetime('now'))
        )
    `);

    // Crear tabla de productos si no existe
    await client.execute(`
        CREATE TABLE IF NOT EXISTS products (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            category TEXT,
            imageUrl TEXT,
            status TEXT DEFAULT 'Active',
            createdAt TEXT DEFAULT (datetime('now'))
        )
    `);

    // Migración: Agregar createdAt si no existe (para tablas existentes)
    try {
        await client.execute(`
            ALTER TABLE products ADD COLUMN createdAt TEXT DEFAULT (datetime('now'))
        `);
    } catch (error: any) {
        // La columna ya existe, ignorar error
        // SQLite lanza error si la columna ya existe
    }

    // Crear tabla de órdenes si no existe
    await client.execute(`
        CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            customerName TEXT NOT NULL,
            contact TEXT NOT NULL,
            items TEXT NOT NULL,
            total REAL NOT NULL,
            status TEXT DEFAULT 'Pending',
            createdAt TEXT DEFAULT (datetime('now'))
        )
    `);

    // Crear usuario admin por defecto si no existe
    const existingUsers = await client.execute({
        sql: "SELECT COUNT(*) as count FROM admin_users",
    });

    if ((existingUsers.rows[0].count as number) === 0) {
        const defaultPassword = await bcrypt.hash("admin123", 10);
        await client.execute({
            sql: "INSERT INTO admin_users (id, username, password) VALUES (?, ?, ?)",
            args: [randomUUID(), "admin", defaultPassword],
        });
        console.log("Usuario admin creado - Username: admin, Password: admin123");
    }
}

// Inicializar la base de datos (se ejecuta una vez)
let dbInitialized = false;
async function ensureDatabaseInitialized() {
    if (!dbInitialized) {
        await initializeDatabase();
        dbInitialized = true;
    }
}

// Obtener todos los productos activos
export const getProducts = async (): Promise<Product[]> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        const result = await client.execute({
            sql: "SELECT * FROM products WHERE status = ?",
            args: ["Active"],
        });

        return result.rows.map((row) => ({
            id: row.id as string,
            name: row.name as string,
            description: (row.description as string) || "",
            price: (row.price as number) || 0,
            category: (row.category as string) || "Uncategorized",
            imageUrl: (row.imageUrl as string) || "",
        }));
    } catch (error: any) {
        console.error("Error fetching products from Turso:", error);
        
        if (error.message) {
            console.error("Error message:", error.message);
        }

        // Retornar array vacío para permitir que la página se renderice
        return [];
    }
};

// Crear una orden
export const createOrder = async (order: CreateOrderParams) => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        // Generar ID único para la orden
        const orderId = randomUUID();
        
        // Convertir items a JSON string
        const itemsJson = JSON.stringify(order.items);

        await client.execute({
            sql: `
                INSERT INTO orders (id, customerName, contact, items, total, status)
                VALUES (?, ?, ?, ?, ?, ?)
            `,
            args: [
                orderId,
                order.customerName,
                order.contact,
                itemsJson,
                order.total,
                order.status || "Pending",
            ],
        });

        return { id: orderId, ...order };
    } catch (error: any) {
        console.error("Error creating order in Turso:", error);

        if (error.message) {
            console.error("Error message:", error.message);
        }

        throw error;
    }
};

// ========== FUNCIONES DE AUTENTICACIÓN ==========

// Verificar credenciales de admin
export const verifyAdminCredentials = async (username: string, password: string): Promise<{ success: boolean; userId?: string }> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        const result = await client.execute({
            sql: "SELECT * FROM admin_users WHERE username = ?",
            args: [username],
        });

        if (result.rows.length === 0) {
            return { success: false };
        }

        const user = result.rows[0];
        const isValidPassword = await bcrypt.compare(password, user.password as string);

        if (isValidPassword) {
            return { success: true, userId: user.id as string };
        }

        return { success: false };
    } catch (error: any) {
        console.error("Error verifying admin credentials:", error);
        return { success: false };
    }
};

// ========== FUNCIONES CRUD DE PRODUCTOS ==========

// Obtener todos los productos (incluyendo inactivos para admin)
export const getAllProducts = async (): Promise<Product[]> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        const result = await client.execute({
            sql: "SELECT * FROM products ORDER BY id DESC",
        });

        return result.rows.map((row) => ({
            id: row.id as string,
            name: row.name as string,
            description: (row.description as string) || "",
            price: (row.price as number) || 0,
            category: (row.category as string) || "Uncategorized",
            imageUrl: (row.imageUrl as string) || "",
            status: (row.status as string) || "Active",
        }));
    } catch (error: any) {
        console.error("Error fetching all products:", error);
        return [];
    }
};

// Crear producto
export const createProduct = async (product: Omit<Product, "id">): Promise<Product> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        const productId = randomUUID();

        await client.execute({
            sql: `
                INSERT INTO products (id, name, description, price, category, imageUrl, status)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `,
            args: [
                productId,
                product.name,
                product.description || "",
                product.price,
                product.category || "Uncategorized",
                product.imageUrl || "",
                "Active",
            ],
        });

        return { id: productId, ...product };
    } catch (error: any) {
        console.error("Error creating product:", error);
        throw error;
    }
};

// Actualizar producto
export const updateProduct = async (id: string, updates: Partial<Product>): Promise<void> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        const fields: string[] = [];
        const values: any[] = [];

        if (updates.name !== undefined) {
            fields.push("name = ?");
            values.push(updates.name);
        }
        if (updates.description !== undefined) {
            fields.push("description = ?");
            values.push(updates.description);
        }
        if (updates.price !== undefined) {
            fields.push("price = ?");
            values.push(updates.price);
        }
        if (updates.category !== undefined) {
            fields.push("category = ?");
            values.push(updates.category);
        }
        if (updates.imageUrl !== undefined) {
            fields.push("imageUrl = ?");
            values.push(updates.imageUrl);
        }

        if (fields.length === 0) {
            return;
        }

        values.push(id);

        await client.execute({
            sql: `UPDATE products SET ${fields.join(", ")} WHERE id = ?`,
            args: values,
        });
    } catch (error: any) {
        console.error("Error updating product:", error);
        throw error;
    }
};

// Eliminar producto (marcar como inactivo)
export const deleteProduct = async (id: string): Promise<void> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        await client.execute({
            sql: "UPDATE products SET status = 'Inactive' WHERE id = ?",
            args: [id],
        });
    } catch (error: any) {
        console.error("Error deleting product:", error);
        throw error;
    }
};

// ========== FUNCIONES DE GESTIÓN DE PEDIDOS ==========

// Obtener todas las órdenes
export const getAllOrders = async (): Promise<Order[]> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        const result = await client.execute({
            sql: "SELECT * FROM orders ORDER BY createdAt DESC",
        });

        return result.rows.map((row) => ({
            id: row.id as string,
            customerName: row.customerName as string,
            contact: row.contact as string,
            items: row.items as string,
            total: row.total as number,
            status: row.status as string,
            createdAt: row.createdAt as string,
        }));
    } catch (error: any) {
        console.error("Error fetching orders:", error);
        return [];
    }
};

// Actualizar estado de orden
export const updateOrderStatus = async (id: string, status: string): Promise<void> => {
    try {
        await ensureDatabaseInitialized();
        const client = getTursoClient();

        await client.execute({
            sql: "UPDATE orders SET status = ? WHERE id = ?",
            args: [status, id],
        });
    } catch (error: any) {
        console.error("Error updating order status:", error);
        throw error;
    }
};

