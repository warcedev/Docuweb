import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Link, usePage } from "@inertiajs/react";

export default function Show() {
  const { documento } = usePage().props;

  // 🔹 Convertir texto escapado (&lt;p&gt; → <p>)
  const decodeHTML = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };

  return (
    <AppLayout>
      <div className="container mx-auto p-6 max-w-3xl">
        {/* Botón de volver */}
        <Link
          href={route("principal")}
          className="text-orange-600 hover:underline mb-4 inline-block"
        >
          ← Volver a la lista
        </Link>

        {/* Portada */}
        {documento.portada && (
          <img
            src={`/storage/${documento.portada}`}
            alt="Portada del documento"
            className="w-full h-64 object-cover rounded-lg shadow mb-6"
          />
        )}

        {/* Título */}
        <h1 className="text-3xl font-bold mb-4 text-gray-900">
          {documento.titulo}
        </h1>

        {/* Contenido renderizado correctamente */}
        <div
          className="prose prose-orange lg:prose-xl max-w-none"
          dangerouslySetInnerHTML={{
            __html: decodeHTML(documento.contenido),
          }}
        />

        {/* Archivo adjunto */}
        {documento.archivo && (
          <a
            href={`/storage/${documento.archivo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-6 text-orange-600 hover:underline"
          >
            📎 Ver archivo adjunto
          </a>
        )}
      </div>
    </AppLayout>
  );
}
