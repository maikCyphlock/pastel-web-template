"use client";

import { useState } from "react";
import { Order } from "@/lib/db";
import { updateOrderStatusAction } from "@/app/admin/actions";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, XCircle, Package } from "lucide-react";

interface OrdersTableProps {
    orders: Order[];
}

const statusConfig = {
    Pending: { label: "Pendiente", color: "bg-yellow-100 text-yellow-800", icon: Clock },
    Confirmed: { label: "Confirmado", color: "bg-blue-100 text-blue-800", icon: Package },
    Completed: { label: "Completado", color: "bg-green-100 text-green-800", icon: CheckCircle2 },
    Cancelled: { label: "Cancelado", color: "bg-red-100 text-red-800", icon: XCircle },
};

export default function OrdersTable({ orders: initialOrders }: OrdersTableProps) {
    const router = useRouter();
    const [orders] = useState(initialOrders);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    async function handleStatusChange(orderId: string, newStatus: string) {
        setUpdatingId(orderId);
        const result = await updateOrderStatusAction(orderId, newStatus);
        if (result.success) {
            router.refresh();
        }
        setUpdatingId(null);
    }

    function parseItems(itemsJson: string) {
        try {
            return JSON.parse(itemsJson);
        } catch {
            return [];
        }
    }

    function formatDate(dateString: string) {
        try {
            return new Date(dateString).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            });
        } catch {
            return dateString;
        }
    }

    return (
        <div className="bg-white border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Cliente</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Contacto</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Items</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Total</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Estado</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Fecha</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                                    No hay pedidos aún
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => {
                                const items = parseItems(order.items);
                                const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || Clock;
                                const statusInfo = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.Pending;

                                return (
                                    <tr key={order.id} className="hover:bg-muted/50">
                                        <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                                            {order.id.slice(0, 8)}...
                                        </td>
                                        <td className="px-6 py-4 font-medium">{order.customerName}</td>
                                        <td className="px-6 py-4 text-muted-foreground">{order.contact}</td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm">
                                                {items.length > 0 ? (
                                                    <span>{items.length} item(s)</span>
                                                ) : (
                                                    <span className="text-muted-foreground">-</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-semibold">${order.total.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                                                <StatusIcon size={14} />
                                                {statusInfo.label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground">
                                            {formatDate(order.createdAt)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                disabled={updatingId === order.id}
                                                className="px-3 py-1.5 text-sm border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                                            >
                                                <option value="Pending">Pendiente</option>
                                                <option value="Confirmed">Confirmado</option>
                                                <option value="Completed">Completado</option>
                                                <option value="Cancelled">Cancelado</option>
                                            </select>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

