import Link from "next/link";
import { Instagram, Facebook, Heart } from "lucide-react";

const Footer = () => {
    return (
        <footer id="contact" className="bg-foreground text-background pt-20 pb-10 border-t-[4px] border-foreground">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">

                    {/* Brand */}
                    <div className="space-y-6 max-w-sm">
                        <h4 className="text-5xl font-display tracking-tight text-primary">
                            ROLLIN<span className="text-white">.</span>
                        </h4>
                        <p className="text-xl font-bold text-background/80 leading-relaxed">
                            Baking happiness one cookie at a time. Don't forget to lick the spoon!
                        </p>
                        <div className="flex gap-4">
                            <Link
                                href="#"
                                className="w-12 h-12 flex items-center justify-center bg-white text-foreground border-[3px] border-transparent rounded-full hover:scale-110 hover:bg-primary transition-all"
                            >
                                <Instagram size={24} strokeWidth={2.5} />
                            </Link>
                            <Link
                                href="#"
                                className="w-12 h-12 flex items-center justify-center bg-white text-foreground border-[3px] border-transparent rounded-full hover:scale-110 hover:bg-primary transition-all"
                            >
                                <Facebook size={24} strokeWidth={2.5} />
                            </Link>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 gap-12">
                        <div className="space-y-4">
                            <h5 className="text-xl font-black text-secondary uppercase">Menu</h5>
                            <ul className="space-y-2 font-bold text-lg">
                                <li><Link href="#" className="hover:text-primary transition-colors">Cookies</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Cakes</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Pastries</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Custom</Link></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h5 className="text-xl font-black text-secondary uppercase">Company</h5>
                            <ul className="space-y-2 font-bold text-lg">
                                <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                                <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t-2 border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-bold opacity-60">
                    <p>© {new Date().getFullYear()} Rollin' Pastry Shop.</p>
                    <p className="flex items-center gap-2">
                        Made with <Heart className="fill-red-500 text-red-500 animate-bop" size={20} /> and lots of sugar w/ Next.js
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
