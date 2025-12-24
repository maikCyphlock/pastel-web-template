import { getProducts } from "@/lib/db";
import ProductList from "./ProductList";

const ProductGrid = async () => {
    const products = await getProducts();

    return (
        <section id="menu" className="py-24 bg-[#FFF5ED] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                {/* Header - Retro Pop High Contrast */}
                <div className="text-center mb-16 space-y-4 relative">
                    {/* Decorative Bread on Header */}
                    <img
                        src="/bakery/bread-3.png"
                        alt="Decorative Bread"
                        className="hidden md:block absolute top--10 right-[15%] w-24 rotate-12 drop-shadow-md z-0 pointer-events-none opacity-90 hover:rotate-6 transition-transform"
                    />
                    <img
                        src="/bakery/bread.png"
                        alt="Decorative Bread"
                        className="hidden md:block absolute -bottom-4 left-[15%] w-20 -rotate-12 drop-shadow-md z-0 pointer-events-none opacity-90"
                    />

                    <div className="inline-block transform -rotate-2 relative z-10">
                        <span className="bg-[#F97316] text-white border-[3px] border-[#2A1810] px-6 py-2 rounded-full font-black text-sm tracking-wider shadow-[4px_4px_0px_#2A1810]">
                            WHAT WE BAKE
                        </span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-display text-[#2A1810] drop-shadow-sm relative z-10">
                        TASTY <span className="text-[#FFD60A] italic text-outline drop-shadow-md">MENU</span>
                    </h2>

                    <p className="text-xl font-bold text-[#5D4037] max-w-xl mx-auto leading-relaxed relative z-10">
                        Pick your favorites from our daily selection of crunchy, chewy, and sweet treats!
                    </p>
                </div>

                {/* Products Grid with Search */}
                {products.length === 0 ? (
                    <div className="text-center py-20 bg-white border-[3px] border-[#2A1810] rounded-[3rem] shadow-[6px_6px_0px_#2A1810]">
                        <div className="text-6xl mb-4">🥣</div>
                        <h3 className="text-3xl font-display text-[#2A1810]">OVEN IS WARMING UP!</h3>
                        <p className="text-xl font-bold text-[#5D4037]">Adding products shortly...</p>
                    </div>
                ) : (
                    <ProductList products={products} />
                )}
            </div>
        </section>
    );
};

export default ProductGrid;
