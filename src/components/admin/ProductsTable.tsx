"use client";

import { useState } from "react";
import { Product } from "@/lib/db";
import { Plus, Edit, Trash2, Image as ImageIcon } from "lucide-react";
import { createProductAction, updateProductAction, deleteProductAction } from "@/app/admin/actions";
import { useRouter } from "next/navigation";

interface ProductsTableProps {
    products: Product[];
}

export default function ProductsTable({ products: initialProducts }: ProductsTableProps) {
    const router = useRouter();
    const [products, setProducts] = useState(initialProducts);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [formLoading, setFormLoading] = useState(false);

    async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormLoading(true);
        const formData = new FormData(e.currentTarget);
        const result = await createProductAction(formData);
        
        if (result.success) {
            setShowForm(false);
            router.refresh();
        }
        setFormLoading(false);
    }

    async function handleUpdate(id: string, e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormLoading(true);
        const formData = new FormData(e.currentTarget);
        const result = await updateProductAction(id, formData);
        
        if (result.success) {
            setEditingId(null);
            router.refresh();
        }
        setFormLoading(false);
    }

    async function handleDelete(id: string) {
        if (!confirm("¿Estás seguro de eliminar este producto?")) return;
        
        const result = await deleteProductAction(id);
        if (result.success) {
            router.refresh();
        }
    }

    const editingProduct = editingId ? products.find((p) => p.id === editingId) : null;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-end">
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus size={20} />
                    Nuevo Producto
                </button>
            </div>

            {/* Create Form */}
            {showForm && (
                <div className="bg-white border border-border rounded-2xl p-6">
                    <h2 className="text-xl font-bold mb-4">Nuevo Producto</h2>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nombre</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Categoría</label>
                                <input
                                    type="text"
                                    name="category"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Precio</label>
                                <input
                                    type="number"
                                    name="price"
                                    step="0.01"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">URL de Imagen</label>
                                <input
                                    type="url"
                                    name="imageUrl"
                                    className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Descripción</label>
                            <textarea
                                name="description"
                                rows={3}
                                className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={formLoading}
                                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
                            >
                                {formLoading ? "Guardando..." : "Guardar"}
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 bg-muted text-foreground rounded-lg font-medium hover:bg-muted/80"
                            >
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Products Table */}
            <div className="bg-white border border-border rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Imagen</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Nombre</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Categoría</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Precio</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-muted/50">
                                    {editingId === product.id ? (
                                        <td colSpan={5} className="p-6">
                                            <form onSubmit={(e) => handleUpdate(product.id, e)} className="space-y-4">
                                                <div className="grid md:grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">Nombre</label>
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            defaultValue={product.name}
                                                            required
                                                            className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">Categoría</label>
                                                        <input
                                                            type="text"
                                                            name="category"
                                                            defaultValue={product.category}
                                                            required
                                                            className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">Precio</label>
                                                        <input
                                                            type="number"
                                                            name="price"
                                                            step="0.01"
                                                            defaultValue={product.price}
                                                            required
                                                            className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-1">URL de Imagen</label>
                                                        <input
                                                            type="url"
                                                            name="imageUrl"
                                                            defaultValue={product.imageUrl}
                                                            className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium mb-1">Descripción</label>
                                                    <textarea
                                                        name="description"
                                                        rows={3}
                                                        defaultValue={product.description}
                                                        className="w-full px-4 py-2 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                                                    />
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        type="submit"
                                                        disabled={formLoading}
                                                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
                                                    >
                                                        {formLoading ? "Guardando..." : "Guardar"}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingId(null)}
                                                        className="px-4 py-2 bg-muted text-foreground rounded-lg font-medium hover:bg-muted/80"
                                                    >
                                                        Cancelar
                                                    </button>
                                                </div>
                                            </form>
                                        </td>
                                    ) : (
                                        <>
                                            <td className="px-6 py-4">
                                                {product.imageUrl ? (
                                                    <img
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                        className="w-16 h-16 object-cover rounded-lg"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                                                        <ImageIcon className="text-muted-foreground" size={24} />
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 font-medium">{product.name}</td>
                                            <td className="px-6 py-4 text-muted-foreground">{product.category}</td>
                                            <td className="px-6 py-4 font-semibold">${product.price.toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => setEditingId(product.id)}
                                                        className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(product.id)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

