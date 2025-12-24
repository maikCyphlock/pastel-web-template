"use client";

import { ShoppingBag, Star } from "lucide-react";
import { Product } from "@/lib/db";
import { useState } from "react";

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [isHovered, setIsHovered] = useState(false);

    // Random pop color for badge background based on product name length
    const colors = ["bg-blue-400", "bg-green-400", "bg-purple-400", "bg-pink-400"];
    const badgeColor = colors[product.name.length % colors.length];

    return (
        <div
            className="group relative bg-white border-[3px] border-foreground rounded-[2.5rem] overflow-hidden hover:-translate-y-2 hover:shadow-hard transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => window.location.href = "#order"}
        >
            {/* Image Container */}
            <div className="aspect-[4/3] bg-[#F3F4F6] relative overflow-hidden border-b-[3px] border-foreground">
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-yellow-100">
                        <div className="text-8xl animate-bop group-hover:scale-110 transition-transform">🍪</div>
                    </div>
                )}

                {/* Pop Badges */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    <span className={`self-start ${badgeColor} text-foreground border-[2px] border-foreground px-3 py-1 rounded-full text-xs font-black uppercase shadow-sm`}>
                        {product.category}
                    </span>
                </div>

                <div className="absolute top-4 right-4 z-10">
                    <div className="bg-white text-foreground border-[2px] border-foreground px-3 py-1 rounded-xl text-lg font-black shadow-sm group-hover:rotate-6 transition-transform">
                        ${product.price.toFixed(2)}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-4">
                <div className="space-y-1">
                    <h3 className="text-2xl font-display text-foreground leading-none">
                        {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-bold leading-tight">
                        {product.description || "Freshly baked crunchy goodness made with love!"}
                    </p>
                </div>

                {/* Action Section */}
                <div className="flex items-center justify-between mt-2 pt-4 border-t-2 border-dashed border-foreground/20">
                    <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={16} className="fill-brand-yellow text-brand-yellow" strokeWidth={0} fill="#FACC15" />
                        ))}
                    </div>

                    <button
                        className="bg-primary text-foreground border-[2px] border-foreground p-3 rounded-full hover:bg-foreground hover:text-primary transition-colors shadow-sm active:translate-y-1"
                        aria-label="Add to cart"
                    >
                        <ShoppingBag size={20} strokeWidth={3} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
