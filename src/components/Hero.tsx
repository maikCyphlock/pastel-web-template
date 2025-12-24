import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#FFF5ED]">
            {/* Background Blobs (Retro Style) */}
            <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-yellow-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-orange-100 rounded-full blur-3xl opacity-60 pointer-events-none" />

            {/* Decorative Floating Breads */}
            <img
                src="/bakery/bread-1.png"
                alt="Floating Bread"
                className="absolute top-20 left-10 w-24 md:w-32 animate-bounce-slow rotate-12 drop-shadow-lg z-20 pointer-events-none"
            />
            <img
                src="/bakery/bread-2.png"
                alt="Floating Bread"
                className="absolute bottom-10 right-10 md:right-1/4 w-28 md:w-40 animate-pulse-slow -rotate-12 drop-shadow-md z-0 pointer-events-none opacity-80"
            />


            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="flex-1 text-center lg:text-left space-y-8">

                        {/* Fun Badge */}
                        <div className="animate-bop inline-flex items-center gap-2 py-2 px-4 bg-white border-[3px] border-foreground rounded-full shadow-hard mx-auto lg:mx-0">
                            <span className="text-2xl">⚡️</span>
                            <span className="font-bold text-sm tracking-wide">FRESH FROM THE OVEN</span>
                        </div>

                        {/* Massive Headline */}
                        <div className="space-y-4 relative z-10">
                            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.85] text-[#2A1810]">
                                <span className="block drop-shadow-sm">BAKE THE</span>
                                <span className="text-[#FFD60A] relative inline-block transform -rotate-2 mt-2 text-outline drop-shadow-md">
                                    COOKIES
                                    {/* Sticker highlight */}
                                    <span className="absolute -top-6 -right-8 bg-green-400 text-[#2A1810] text-sm font-black tracking-wide px-3 py-1 rounded-full border-[3px] border-[#2A1810] rotate-12 shadow-[3px_3px_0px_#2A1810] hidden md:block">
                                        CRUNCHY!
                                    </span>
                                </span>
                            </h1>
                        </div>

                        <p className="text-xl md:text-2xl font-bold text-[#5D4037] max-w-lg mx-auto lg:mx-0 leading-relaxed font-body">
                            Premium bread and cookies made from scratch. We're literally obsessed with giving more of what you love!
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                            <Link
                                href="#order"
                                className="bg-primary text-foreground border-[3px] border-foreground px-8 py-4 rounded-full font-black text-lg shadow-hard hover:-translate-y-1 hover:shadow-[6px_6px_0px_#3E2723] transition-all flex items-center justify-center gap-2"
                            >
                                ORDER NOW
                            </Link>

                            <Link
                                href="#menu"
                                className="bg-white text-foreground border-[3px] border-foreground px-8 py-4 rounded-full font-bold text-lg shadow-hard hover:-translate-y-1 hover:bg-gray-50 transition-all flex items-center justify-center gap-2 group"
                            >
                                COOKING BLOG
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
                            </Link>
                        </div>
                    </div>

                    {/* Fun Image/Card Section */}
                    <div className="flex-1 relative w-full max-w-md aspect-square lg:aspect-[4/3]">
                        {/* Main Sticker Card */}
                        <div className="absolute inset-0 bg-yellow-400 rounded-[3rem] border-[4px] border-foreground shadow-[8px_8px_0px_#3E2723] overflow-hidden rotate-2 transform hover:rotate-0 transition-transform duration-500">
                            {/* Decorative Pattern */}
                            <div className="absolute inset-0 opacity-10"
                                style={{ backgroundImage: 'radial-gradient(#3E2723 2px, transparent 2px)', backgroundSize: '20px 20px' }}>
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-9xl animate-float-sticker filter drop-shadow-md">🍪</span>
                            </div>

                            {/* Floating Labels */}
                            <div className="absolute top-6 left-6 bg-white border-[3px] border-foreground px-4 py-1 rounded-full font-bold shadow-sm -rotate-6">
                                YUMMY!
                            </div>
                            <div className="absolute bottom-8 right-8 bg-orange-400 text-white border-[3px] border-foreground px-5 py-2 rounded-xl font-black shadow-sm rotate-3">
                                $12.99
                            </div>
                        </div>

                        {/* Background Decorative Blob */}
                        <div className="absolute -z-10 -bottom-10 -left-10 w-full h-full bg-secondary rounded-[3rem] border-[4px] border-foreground -rotate-3" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
