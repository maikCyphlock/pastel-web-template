"use client";

import { useState } from "react";
import { Product } from "@/lib/db";
import ProductCard from "./ProductCard";

interface ProductListProps {
    products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-12">
            {/* Search Bar - Retro Style */}
            <div className="max-w-xl mx-auto relative group">
                <div className="absolute inset-0 bg-[#2A1810] rounded-full translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform" />
                <div className="relative flex items-center bg-white border-[3px] border-[#2A1810] rounded-full px-6 py-3">
                    <span className="text-2xl mr-3">🔍</span>
                    <input
                        type="text"
                        placeholder="Search for treats..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-transparent border-none outline-none font-bold text-[#5D4037] placeholder-[#9D8077] text-lg"
                    />
                </div>
            </div>

            {/* Results */}
            {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-white border-[3px] border-[#2A1810] rounded-[3rem] shadow-[6px_6px_0px_#2A1810]">
                    <div className="text-6xl mb-4">🍪</div>
                    <h3 className="text-3xl font-display text-[#2A1810]">NO TREATS FOUND</h3>
                    <p className="text-xl font-bold text-[#5D4037]">Try searching for something else!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            style={{ animationDelay: `${index * 50}ms` }}
                            className="animate-fade-in"
                        >
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
