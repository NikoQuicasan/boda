"use client";
import React, { useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";

interface Proveedor {
  id: number;
  nombre: string;
  servicio: string;
  telefono: string;
  email: string;
  costo: number;
  estado: string;
}

export default function ProveedoresTab() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [proveedorForm, setProveedorForm] = useState({
    nombre: "",
    servicio: "Venue/Lugar",
    telefono: "",
    email: "",
    costo: "",
    estado: "Cotizando",
  });

  const agregarProveedor = () => {
    if (!proveedorForm.nombre.trim()) return;

    const nuevo: Proveedor = {
      id: Date.now(),
      nombre: proveedorForm.nombre,
      servicio: proveedorForm.servicio,
      telefono: proveedorForm.telefono,
      email: proveedorForm.email,
      costo: parseFloat(proveedorForm.costo) || 0,
      estado: proveedorForm.estado,
    };

    setProveedores([...proveedores, nuevo]);
    setProveedorForm({
      nombre: "",
      servicio: "Venue/Lugar",
      telefono: "",
      email: "",
      costo: "",
      estado: "Cotizando",
    });
  };

  const eliminarProveedor = (id: number) => {
    setProveedores(proveedores.filter((p) => p.id !== id));
  };

  return (
    <div className="p-8">
      <div className="bg-amber-50 p-6 rounded-2xl mb-8 border border-amber-200">
        <h3 className="text-xl font-semibold text-amber-800 mb-4 flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          Agregar Proveedor
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            placeholder="Nombre del proveedor"
            value={proveedorForm.nombre}
            onChange={(e) =>
              setProveedorForm({ ...proveedorForm, nombre: e.target.value })
            }
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <select
            value={proveedorForm.servicio}
            onChange={(e) =>
              setProveedorForm({ ...proveedorForm, servicio: e.target.value })
            }
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          >
            <option value="Venue/Lugar">Venue/Lugar</option>
            <option value="Catering">Catering</option>
            <option value="Fotografía">Fotografía</option>
            <option value="Videografía">Videografía</option>
            <option value="Música/DJ">Música/DJ</option>
            <option value="Flores">Flores</option>
            <option value="Decoración">Decoración</option>
            <option value="Transporte">Transporte</option>
            <option value="Vestido">Vestido</option>
            <option value="Traje">Traje</option>
            <option value="Otros">Otros</option>
          </select>
          <input
            type="tel"
            placeholder="Teléfono"
            value={proveedorForm.telefono}
            onChange={(e) =>
              setProveedorForm({ ...proveedorForm, telefono: e.target.value })
            }
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <input
            type="email"
            placeholder="Email"
            value={proveedorForm.email}
            onChange={(e) =>
              setProveedorForm({ ...proveedorForm, email: e.target.value })
            }
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <input
            type="number"
            placeholder="Costo"
            value={proveedorForm.costo}
            onChange={(e) =>
              setProveedorForm({ ...proveedorForm, costo: e.target.value })
            }
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <select
            value={proveedorForm.estado}
            onChange={(e) =>
              setProveedorForm({ ...proveedorForm, estado: e.target.value })
            }
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          >
            <option value="Cotizando">Cotizando</option>
            <option value="Contratado">Contratado</option>
            <option value="Pagado">Pagado</option>
            <option value="Descartado">Descartado</option>
          </select>
        </div>
        <button
          onClick={agregarProveedor}
          className="bg-gradient-to-r from-purple-400 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-500 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Agregar Proveedor
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-amber-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-purple-200 to-pink-200">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Nombre</th>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Servicio</th>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Teléfono</th>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Email</th>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Costo</th>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Estado</th>
                <th className="px-6 py-4 text-left font-semibold text-purple-900">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {proveedores.map((p, i) => (
                <tr
                  key={p.id}
                  className={`border-b border-amber-100 ${
                    i % 2 === 0 ? "bg-amber-25" : "bg-white"
                  } hover:bg-amber-50 transition-colors`}
                >
                  <td className="px-6 py-4">{p.nombre}</td>
                  <td className="px-6 py-4">{p.servicio}</td>
                  <td className="px-6 py-4">{p.telefono}</td>
                  <td className="px-6 py-4">{p.email}</td>
                  <td className="px-6 py-4">${p.costo.toLocaleString()}</td>
                  <td className="px-6 py-4">{p.estado}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => eliminarProveedor(p.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {proveedores.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-6 text-amber-500">
                    No hay proveedores agregados aún.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
