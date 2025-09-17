"use client";

import React, { useState, useMemo } from "react";
import { PlusCircle, Trash2 } from "lucide-react";

interface Gasto {
  id: number;
  categoria: string;
  descripcion: string;
  presupuestado: number;
  real: number;
}

const PresupuestoTab = () => {
  const [gastos, setGastos] = useState<Gasto[]>([
    { id: 1, categoria: "Venue", descripcion: "Salón de recepciones", presupuestado: 150000, real: 140000 },
    { id: 2, categoria: "Catering", descripcion: "Cena para 100 personas", presupuestado: 80000, real: 85000 },
    { id: 3, categoria: "Fotografía", descripcion: "Fotógrafo profesional", presupuestado: 40000, real: 0 },
    { id: 4, categoria: "Flores", descripcion: "Decoración floral", presupuestado: 25000, real: 0 },
  ]);

  const [gastoForm, setGastoForm] = useState({
    categoria: "",
    descripcion: "",
    presupuestado: "",
    real: "",
  });

  const totalPresupuestado = useMemo(
    () => gastos.reduce((acc, g) => acc + g.presupuestado, 0),
    [gastos]
  );

  const totalGastado = useMemo(
    () => gastos.reduce((acc, g) => acc + g.real, 0),
    [gastos]
  );

  const presupuestoRestante = totalPresupuestado - totalGastado;

  const agregarGasto = () => {
    if (!gastoForm.categoria.trim() || !gastoForm.presupuestado) return;
    const nuevo: Gasto = {
      id: Date.now(),
      categoria: gastoForm.categoria,
      descripcion: gastoForm.descripcion,
      presupuestado: Number(gastoForm.presupuestado),
      real: Number(gastoForm.real) || 0,
    };
    setGastos([...gastos, nuevo]);
    setGastoForm({ categoria: "", descripcion: "", presupuestado: "", real: "" });
  };

  const eliminarGasto = (id: number) => {
    setGastos(gastos.filter((g) => g.id !== id));
  };

  return (
    <div className="p-12 space-y-10">
      {/* Hero Stats - Estilo The Brown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-gradient-to-br from-amber-50 via-orange-25 to-amber-50 p-10 rounded-3xl shadow-2xl border border-amber-200/30 backdrop-blur-sm transform transition-all duration-500 hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-white">$</span>
              </div>
              <h3 className="text-5xl font-bold text-amber-900 mb-3" style={{fontFamily: 'serif'}}>
                ${totalPresupuestado.toLocaleString()}
              </h3>
              <p className="text-amber-800 font-semibold uppercase tracking-wider text-sm">Presupuesto Total</p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-rose-400 to-pink-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-gradient-to-br from-rose-50 via-pink-25 to-rose-50 p-10 rounded-3xl shadow-2xl border border-rose-200/30 backdrop-blur-sm transform transition-all duration-500 hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-white">₿</span>
              </div>
              <h3 className="text-5xl font-bold text-rose-900 mb-3" style={{fontFamily: 'serif'}}>
                ${totalGastado.toLocaleString()}
              </h3>
              <p className="text-rose-800 font-semibold uppercase tracking-wider text-sm">Gastado</p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-green-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-gradient-to-br from-emerald-50 via-green-25 to-emerald-50 p-10 rounded-3xl shadow-2xl border border-emerald-200/30 backdrop-blur-sm transform transition-all duration-500 hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold text-white">♦</span>
              </div>
              <h3 className="text-5xl font-bold text-emerald-900 mb-3" style={{fontFamily: 'serif'}}>
                ${presupuestoRestante.toLocaleString()}
              </h3>
              <p className="text-emerald-800 font-semibold uppercase tracking-wider text-sm">Disponible</p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario Premium */}
      <div className="relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-gray-400 to-gray-600 rounded-3xl blur opacity-20"></div>
        <div className="relative bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <PlusCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800" style={{fontFamily: 'serif'}}>
              Agregar Nuevo Gasto
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider block">
                Categoría
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Venue, Catering, Fotografía..."
                  value={gastoForm.categoria}
                  onChange={(e) => setGastoForm({ ...gastoForm, categoria: e.target.value })}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 placeholder-gray-400 text-gray-800 font-medium shadow-inner"
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider block">
                Descripción
              </label>
              <input
                type="text"
                placeholder="Detalle del servicio..."
                value={gastoForm.descripcion}
                onChange={(e) => setGastoForm({ ...gastoForm, descripcion: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 placeholder-gray-400 text-gray-800 font-medium shadow-inner"
              />
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider block">
                Presupuestado
              </label>
              <input
                type="number"
                placeholder="0"
                value={gastoForm.presupuestado}
                onChange={(e) => setGastoForm({ ...gastoForm, presupuestado: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 placeholder-gray-400 text-gray-800 font-medium shadow-inner"
              />
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider block">
                Gasto Real
              </label>
              <input
                type="number"
                placeholder="0"
                value={gastoForm.real}
                onChange={(e) => setGastoForm({ ...gastoForm, real: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 placeholder-gray-400 text-gray-800 font-medium shadow-inner"
              />
            </div>
          </div>
          
          <button
            onClick={agregarGasto}
            className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-10 py-4 rounded-2xl font-bold hover:from-amber-700 hover:to-orange-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 uppercase tracking-wider text-sm"
          >
            Agregar Gasto
          </button>
        </div>
      </div>

      {/* Tabla Elegante */}
      <div className="relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-3xl blur opacity-30"></div>
        <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          
          {/* Header de la tabla */}
          <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 px-10 py-8 border-b border-gray-200/50">
            <h3 className="text-3xl font-bold text-gray-800 text-center" style={{fontFamily: 'serif'}}>
              Resumen Detallado de Gastos
            </h3>
            <p className="text-gray-600 text-center mt-2 font-medium">
              Gestión profesional de tu presupuesto nupcial
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 border-b-2 border-amber-200">
                <tr>
                  <th className="px-8 py-6 text-left font-bold text-gray-800 uppercase tracking-wider text-sm">
                    Categoría
                  </th>
                  <th className="px-8 py-6 text-left font-bold text-gray-800 uppercase tracking-wider text-sm">
                    Descripción
                  </th>
                  <th className="px-8 py-6 text-left font-bold text-gray-800 uppercase tracking-wider text-sm">
                    Presupuestado
                  </th>
                  <th className="px-8 py-6 text-left font-bold text-gray-800 uppercase tracking-wider text-sm">
                    Real
                  </th>
                  <th className="px-8 py-6 text-left font-bold text-gray-800 uppercase tracking-wider text-sm">
                    Diferencia
                  </th>
                  <th className="px-8 py-6 text-center font-bold text-gray-800 uppercase tracking-wider text-sm">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {gastos.map((gasto, index) => {
                  const diferencia = gasto.presupuestado - gasto.real;
                  return (
                    <tr
                      key={gasto.id}
                      className={`transition-all duration-200 hover:bg-amber-50/50 ${
                        index % 2 === 0 ? "bg-white/70" : "bg-gray-50/50"
                      }`}
                    >
                      <td className="px-8 py-6">
                        <span className="font-bold text-gray-900 text-lg">
                          {gasto.categoria}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-gray-700 font-medium">
                          {gasto.descripcion}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="font-mono font-bold text-gray-800 text-lg">
                          ${gasto.presupuestado.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="font-mono font-bold text-gray-800 text-lg">
                          ${gasto.real.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`font-mono font-bold text-lg ${
                          diferencia >= 0 ? 'text-emerald-700' : 'text-red-700'
                        }`}>
                          ${Math.abs(diferencia).toLocaleString()}
                          {diferencia < 0 && (
                            <span className="text-xs block text-red-600 font-medium uppercase tracking-wide">
                              Exceso
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <button
                          onClick={() => eliminarGasto(gasto.id)}
                          className="text-red-500 hover:text-red-700 transition-all duration-200 p-3 rounded-full hover:bg-red-50 transform hover:scale-110"
                        >
                          <Trash2 className="w-6 h-6" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {gastos.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-16">
                      <div className="text-gray-500 text-lg font-medium">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                          <PlusCircle className="w-8 h-8 text-gray-400" />
                        </div>
                        No hay gastos registrados aún
                        <p className="text-sm text-gray-400 mt-2">
                          Comienza agregando tu primer gasto usando el formulario superior
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresupuestoTab;