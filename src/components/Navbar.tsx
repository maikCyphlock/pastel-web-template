"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "CAKE", href: "#menu" },
        { name: "BAKERY", href: "#bakery" },
        { name: "COOKIES", href: "#cookies" },
        { name: "CONTACT", href: "#contact" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? " backdrop-blur-sm border-b-2 border-foreground py-2"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo - Retro Pop */}
                <Link href="/" className="text-4xl font-display tracking-tight text-[#2A1810] hover:scale-105 transition-transform drop-shadow-sm">
                    ROLLIN<span className="text-[#F97316]">.</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="px-5 py-2 rounded-full font-black text-sm text-[#2A1810] hover:bg-[#2A1810] hover:text-[#FFF5ED] transition-colors tracking-wide"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#order"
                        className="ml-4 bg-[#FFD60A] text-[#2A1810] border-[3px] border-[#2A1810] px-6 py-2 rounded-full font-black text-sm hover:shadow-[4px_4px_0px_#2A1810] hover:-translate-y-1 transition-all flex items-center gap-2"
                    >
                        START BAKING
                        <ShoppingBag size={18} strokeWidth={3} />
                    </Link>
                </div>

                {/* Mobile Icons */}
                <div className="md:hidden flex items-center gap-4">
                    <Link
                        href="#order"
                        className="w-10 h-10 flex items-center justify-center bg-white border-2 border-foreground rounded-full shadow-[2px_2px_0px_currentColor] active:translate-y-0.5 active:shadow-none transition-all"
                    >
                        <ShoppingBag size={20} strokeWidth={2.5} />
                    </Link>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-foreground focus:outline-none"
                    >
                        {isOpen ? <X size={32} strokeWidth={3} /> : <Menu size={32} strokeWidth={3} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-background border-b-[3px] border-foreground shadow-2xl md:hidden"
                    >
                        <div className="flex flex-col p-6 gap-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-2xl font-display text-foreground hover:text-secondary transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="h-0.5 bg-foreground/10 my-2" />
                            <Link
                                href="#order"
                                onClick={() => setIsOpen(false)}
                                className="bg-primary text-foreground border-[3px] border-foreground px-5 py-4 rounded-2xl font-black text-center shadow-hard active:shadow-none active:translate-y-1 transition-all"
                            >
                                ORDER NOW
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
