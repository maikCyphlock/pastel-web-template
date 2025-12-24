import { cookies } from "next/headers";
import { verifyAdminCredentials } from "./db";

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 días

// Verificar si el usuario está autenticado
export async function isAuthenticated(): Promise<boolean> {
    const cookieStore = await cookies();
    const session = cookieStore.get(SESSION_COOKIE_NAME);
    return !!session?.value;
}

// Iniciar sesión
export async function login(username: string, password: string): Promise<{ success: boolean; error?: string }> {
    const result = await verifyAdminCredentials(username, password);

    if (result.success) {
        const cookieStore = await cookies();
        cookieStore.set(SESSION_COOKIE_NAME, result.userId || "authenticated", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: SESSION_MAX_AGE,
            path: "/",
        });
        return { success: true };
    }

    return { success: false, error: "Credenciales inválidas" };
}

// Cerrar sesión
export async function logout(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
}

// Requerir autenticación (para usar en páginas)
export async function requireAuth(): Promise<void> {
    const authenticated = await isAuthenticated();
    if (!authenticated) {
        throw new Error("No autenticado");
    }
}

