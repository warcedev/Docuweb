import React, { useState } from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Link, usePage, router } from "@inertiajs/react";

export default function Principal() {
    const { documentos, auth } = usePage().props; // ✅ auth contiene el usuario logueado
    const [busqueda, setBusqueda] = useState("");

    const documentosFiltrados = documentos.filter(
        (doc) =>
            doc.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
            (doc.contenido &&
                doc.contenido.toLowerCase().includes(busqueda.toLowerCase()))
    );

    // 🔒 función eliminar documento
    const eliminarDocumento = (id) => {
        if (confirm("¿Seguro que deseas eliminar este documento?")) {
            router.delete(route("documentacion.destroy", id));
        }
    };

    return (
        <AppLayout>
            <div className="min-h-screen bg-gray-100">
                {/* 🔹 Header superior fijo */}
                <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                            <span className="text-orange-600 text-3xl">📂</span>
                            Documentación IDESA
                        </h1>

                        <Link
                            href={route("documentacion.create")}
                            className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg font-medium transition w-full sm:w-auto text-center"
                        >
                            + Nuevo Documento
                        </Link>
                    </div>
                </div>

                {/* 🔸 Contenido principal */}
                <div className="max-w-7xl mx-auto px-6 py-10">
                    {/* 🔍 Buscador */}
                    <div className="mb-10 flex justify-center">
                        <div className="relative w-full sm:w-2/3 lg:w-1/2">
                            <input
                                type="text"
                                placeholder="Buscar documentación..."
                                className="border border-gray-300 rounded-full px-5 py-3 w-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />
                            {busqueda && (
                                <button
                                    onClick={() => setBusqueda("")}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-800 text-xl"
                                >
                                    ✖
                                </button>
                            )}
                        </div>
                    </div>

                    {/* 🧩 Grid de tarjetas */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {documentosFiltrados.length > 0 ? (
                            documentosFiltrados.map((doc) => (
                                <div
                                    key={doc.id}
                                    className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg hover:border-orange-400 transition overflow-hidden"
                                >
                                    {/* Imagen de portada */}
                                    {doc.portada && (
                                        <img
                                            src={`/storage/${doc.portada}`}
                                            alt="Portada"
                                            className="w-full h-44 object-cover"
                                        />
                                    )}

                                    <div className="p-4">
                                        {/* 👤 Autor con foto de perfil */}
                                        {doc.user && (
                                            <div className="flex items-center mb-3">
                                                <img
                                                    src={
                                                        doc.user.profile_photo_url
                                                            ? `${doc.user.profile_photo_url}?t=${new Date().getTime()}`
                                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                                                  doc.user.name ||
                                                                      "Usuario"
                                                              )}`
                                                    }
                                                    alt={doc.user.name}
                                                    className="w-9 h-9 rounded-full mr-2 object-cover border"
                                                />
                                                <div className="flex flex-col">
                                                    <span className="text-sm text-gray-800 font-semibold leading-tight">
                                                        {doc.user.name.split(
                                                            " "
                                                        )[0]}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {doc.created_at
                                                            ? new Date(
                                                                  doc.created_at
                                                              ).toLocaleDateString()
                                                            : ""}
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Título */}
                                        <h2 className="text-lg font-semibold mb-2 text-gray-900 leading-tight line-clamp-2">
                                            {doc.titulo}
                                        </h2>

                                        {/* Enlace */}
                                        <Link
                                            href={route(
                                                "documentacion.show",
                                                doc.id
                                            )}
                                            className="text-orange-600 hover:text-orange-700 text-sm font-medium underline"
                                        >
                                            Ver documento completo →
                                        </Link>

                                        {/* 🔒 Botones solo para Gerente o Administrador */}
                                        {["Gerente", "Administrador"].includes(
                                            auth.user.rol
                                        ) && (
                                            <div className="flex gap-3 mt-4">
                                                <Link
                                                    href={route(
                                                        "documentacion.edit",
                                                        doc.id
                                                    )}
                                                    className="flex-1 text-center bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg text-sm font-medium transition"
                                                >
                                                    ✏️ Editar
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        eliminarDocumento(doc.id)
                                                    }
                                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-medium transition"
                                                >
                                                    🗑 Eliminar
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-600 text-center w-full col-span-full">
                                No se encontraron documentos.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

