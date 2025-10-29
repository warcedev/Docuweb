import React, { useState, useEffect, useRef } from "react";
import { Link, usePage, router } from "@inertiajs/react";

export default function AppLayout({ children }) {
    const { auth, url } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const logout = (e) => {
        e.preventDefault();
        router.post(route("logout"));
    };

    // 🔒 Cierra el menú al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    // 🧩 Evita que el navegador use cache de la imagen (tras subir una nueva)
    const profilePhoto =
        auth.user?.profile_photo_url
            ? `${auth.user.profile_photo_url}?t=${new Date().getTime()}`
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(auth.user?.name || "Usuario")}`;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* 🔹 Navbar superior */}
            <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                    {/* 🔸 Lado izquierdo */}
                    <div className="flex items-center space-x-6">
                        <h1 className="text-xl font-bold text-orange-600">
                            Inmobiliaria del Este
                        </h1>

                        {/* Solo visible si es Administrador */}
                        {auth.user?.rol === "Administrador" && (
                            <Link
                                href={route("admin.usuarios")}
                                className="text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
                            >
                                ⚙️ Administrar Usuarios
                            </Link>
                        )}

                        {/* 🔙 Botón volver al inicio (si no estás en /principal) */}
                        {url !== "/principal" && (
                            <Link
                                href={route("principal")}
                                className="text-sm text-gray-700 font-medium hover:text-orange-600 transition"
                            >
                                ← Volver al inicio
                            </Link>
                        )}
                    </div>

                    {/* 🔸 Menú de usuario */}
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="flex items-center space-x-2 focus:outline-none"
                        >
                            <img
                                src={profilePhoto}
                                alt="Foto de perfil"
                                className="w-8 h-8 rounded-full border object-cover"
                            />
                            <span className="font-medium text-gray-800">
                                {auth.user?.name}
                            </span>
                            <svg
                                className={`w-4 h-4 ml-1 transition-transform ${
                                    menuOpen ? "rotate-180" : ""
                                }`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>

                        {menuOpen && (
                            <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg z-50">
                                <Link
                                    href={route("profile.edit")}
                                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                >
                                    🧍 Editar perfil
                                </Link>
                                <form onSubmit={logout}>
                                    <button
                                        type="submit"
                                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                                    >
                                        🔒 Cerrar sesión
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* 🔸 Contenido principal */}
            <main>{children}</main>
        </div>
    );
}
