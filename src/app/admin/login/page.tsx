"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "../actions";
import { Lock, User, ArrowRight, Sparkles } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const result = await loginAction(formData);

        if (!result.success) {
            setError(result.error || "Error al iniciar sesión");
            setLoading(false);
        }
        // Si tiene éxito, loginAction hace redirect automático
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,180,184,0.1),transparent_50%)] pointer-events-none" />
            
            <div className="w-full max-w-md relative z-10">
                <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-border/50 p-8 md:p-10">
                    {/* Header */}
                    <div className="text-center mb-8 space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                            <Lock className="text-primary" size={32} />
                        </div>
                        <h1 className="text-3xl font-bold font-serif">Panel de Administración</h1>
                        <p className="text-muted-foreground">Inicia sesión para continuar</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label htmlFor="username" className="block text-sm font-semibold text-foreground">
                                Usuario
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    required
                                    placeholder="admin"
                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50 font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="block text-sm font-semibold text-foreground">
                                Contraseña
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50 font-medium"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-foreground to-foreground/90 text-background py-4 rounded-xl font-bold text-lg hover:from-primary hover:to-secondary hover:text-foreground active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                                    <span>Iniciando sesión...</span>
                                </>
                            ) : (
                                <>
                                    <span>Iniciar Sesión</span>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Info */}
                    <div className="mt-6 pt-6 border-t border-border text-center">
                        <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
                            <Sparkles size={12} />
                            Credenciales por defecto: admin / admin123
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

