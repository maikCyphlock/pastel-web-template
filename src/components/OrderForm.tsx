"use client";

import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
// createOrder se llama desde la server action en src/app/actions.ts

// Since we can't import server functions directly into client components easily without "use server" actions,
// I'll create a separate server action file or just stub it for now and make the form use a server action.
// For simplicity in this step, I'll make this a client form that calls an API route or server action.

// Let's implement the Server Action pattern in a separate file later or inline if possible, 
// but for now let's build the UI.

export default function OrderForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name") as string,
            contact: formData.get("contact") as string,
            details: formData.get("details") as string,
        };

        // Simulate API call
        console.log("Submitting order:", data);

        // In a real implementation:
        // await submitOrderMap(data);

        // For now, let's just simulate delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setLoading(false);
        setSuccess(true);
    }

    const whatsappNumber = "584120000000"; // Placeholder
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hola,%20quisiera%20hacer%20un%20pedido`;

    return (
        <section id="order" className="py-20 md:py-32 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-primary/5 to-accent/5 pointer-events-none" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-3xl relative z-10">
                {/* Header mejorado */}
                <div className="text-center mb-12 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
                        <Send size={16} className="text-primary" />
                        <span className="text-sm font-semibold text-primary">Haz tu Pedido</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        ¡Ordena ahora!
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Déjanos tus datos y qué deseas ordenar, o escríbenos directamente por WhatsApp.
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-border/50">

                    {success ? (
                        <div className="text-center py-12 space-y-6">
                            <div className="relative inline-block">
                                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce">
                                    <Send size={36} className="text-white" />
                                </div>
                                <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-50 animate-ping" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-3xl font-bold text-foreground mb-2 font-serif">¡Pedido Enviado!</h3>
                                <p className="text-lg text-muted-foreground">
                                    Te contactaremos pronto para confirmar tu pedido.
                                </p>
                            </div>
                            <button
                                onClick={() => setSuccess(false)}
                                className="mt-6 px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary font-semibold rounded-xl transition-colors"
                            >
                                Enviar otro pedido
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="block text-sm font-semibold text-foreground">
                                        Nombre Completo
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        placeholder="Ej. María Pérez"
                                        className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50 font-medium"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="contact" className="block text-sm font-semibold text-foreground">
                                        Contacto
                                    </label>
                                    <input
                                        type="text"
                                        id="contact"
                                        name="contact"
                                        required
                                        placeholder="Ej. 0412-1234567"
                                        className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50 font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="details" className="block text-sm font-semibold text-foreground">
                                    Detalles del Pedido
                                </label>
                                <textarea
                                    id="details"
                                    name="details"
                                    rows={5}
                                    required
                                    placeholder="Ej. 2 cajas de tequeños, 1 torta de chocolate..."
                                    className="w-full px-4 py-3.5 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50 resize-none font-medium"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-foreground to-foreground/90 text-background py-4 rounded-xl font-bold text-lg hover:from-primary hover:to-secondary hover:text-foreground active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                                        <span>Enviando...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Enviar Pedido</span>
                                        <Send size={20} />
                                    </>
                                )}
                            </button>

                            <div className="relative flex items-center gap-4 py-4">
                                <div className="h-px bg-gradient-to-r from-transparent via-border to-border flex-1" />
                                <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">O prefiere</span>
                                <div className="h-px bg-gradient-to-l from-transparent via-border to-border flex-1" />
                            </div>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#20BA5A] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                            >
                                <MessageCircle size={22} />
                                Chat en WhatsApp
                            </a>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
