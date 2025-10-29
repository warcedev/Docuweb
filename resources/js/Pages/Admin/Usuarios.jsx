import React from "react";
import { useForm, Link } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";

export default function Usuarios({ usuarios }) {
  const { patch, processing } = useForm();

  const actualizarRol = (id, nuevoRol) => {
    patch(route("admin.usuarios.rol", id), { rol: nuevoRol });
  };

  const toggleActivo = (id) => {
    patch(route("admin.usuarios.toggle", id));
  };

  const roles = ["Administrador", "Gerente", "Usuario"];

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-lg border border-gray-200">
          {/* 🔹 Título + botón de volver */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              👥 Administración de Usuarios
            </h1>

            <Link
              href={route("principal")}
              className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              ← Volver al principal
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-orange-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">Nombre</th>
                  <th className="py-3 px-4 text-left">Correo</th>
                  <th className="py-3 px-4 text-left">Departamento</th>
                  <th className="py-3 px-4 text-left">Cargo</th>
                  <th className="py-3 px-4 text-center">Rol</th>
                  <th className="py-3 px-4 text-center">Estado</th>
                  <th className="py-3 px-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr
                    key={u.id}
                    className={`border-t ${
                      u.activo ? "bg-white" : "bg-gray-100 text-gray-500"
                    } hover:bg-gray-50 transition`}
                  >
                    <td className="py-3 px-4">{u.name} {u.apellido}</td>
                    <td className="py-3 px-4">{u.email}</td>
                    <td className="py-3 px-4">{u.departamento}</td>
                    <td className="py-3 px-4">{u.cargo}</td>

                    <td className="py-3 px-4 text-center">
                      <select
                        value={u.rol}
                        onChange={(e) => actualizarRol(u.id, e.target.value)}
                        disabled={processing}
                        className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:ring-orange-500 focus:border-orange-500"
                      >
                        {roles.map((rol) => (
                          <option key={rol} value={rol}>{rol}</option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          u.activo
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleActivo(u.id)}
                        disabled={processing}
                        className={`px-4 py-1 rounded-lg text-sm font-medium ${
                          u.activo
                            ? "bg-red-500 hover:bg-red-600 text-white"
                            : "bg-green-500 hover:bg-green-600 text-white"
                        } transition`}
                      >
                        {u.activo ? "Inactivar" : "Reactivar"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
