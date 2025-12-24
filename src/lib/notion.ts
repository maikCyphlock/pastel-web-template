// Este archivo ha sido reemplazado por src/lib/db.ts que usa Turso
// Mantenemos las exportaciones para compatibilidad durante la migración
export type { Product, OrderItem, CreateOrderParams } from "./db";
export { getProducts, createOrder } from "./db";
