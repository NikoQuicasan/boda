"use client";
import React, { useState } from "react";
import { PlusCircle } from "lucide-react";

interface Tarea {
  id: number;
  nombre: string;
  fecha: string;
  prioridad: string;
  estado: string;
  notas: string;
}

export default function CronogramaTab() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [tareaForm, setTareaForm] = useState<Tarea>({
    id: 0,
    nombre: "",
    fecha: "",
    prioridad: "Media",
    estado: "Pendiente",
    notas: "",
  });

  const agregarTarea = () => {
    if (!tareaForm.nombre || !tareaForm.fecha) return;
    setTareas([
      ...tareas,
      { ...tareaForm, id: Date.now() } // genera un id único
    ]);
    setTareaForm({
      id: 0,
      nombre: "",
      fecha: "",
      prioridad: "Media",
      estado: "Pendiente",
      notas: "",
    });
  };

  const cambiarEstadoTarea = (id: number, nuevoEstado: string) => {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, estado: nuevoEstado } : t
      )
    );
  };

  return (
    <div className="p-8">
      <div className="bg-amber-50 p-6 rounded-2xl mb-8 border border-amber-200">
        <h3 className="text-xl font-semibold text-amber-800 mb-4 flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          Agregar Tarea
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Nombre de la tarea"
            value={tareaForm.nombre}
            onChange={(e) => setTareaForm({ ...tareaForm, nombre: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <input
            type="date"
            value={tareaForm.fecha}
            onChange={(e) => setTareaForm({ ...tareaForm, fecha: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <select
            value={tareaForm.prioridad}
            onChange={(e) => setTareaForm({ ...tareaForm, prioridad: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          >
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
          </select>
          <select
            value={tareaForm.estado}
            onChange={(e) => setTareaForm({ ...tareaForm, estado: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          >
            <option value="Pendiente">Pendiente</option>
            <option value="En progreso">En progreso</option>
            <option value="Completada">Completada</option>
          </select>
        </div>
        <div className="mb-4">
          <textarea
            placeholder="Notas adicionales"
            value={tareaForm.notas}
            onChange={(e) => setTareaForm({ ...tareaForm, notas: e.target.value })}
            className="w-full p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all resize-none"
            rows={3}
          />
        </div>
        <button
          onClick={agregarTarea}
          className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-500 hover:to-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Agregar Tarea
        </button>
      </div>

      <div className="space-y-4">
        {tareas
          .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
          .map((tarea) => {
            const fechaObj = new Date(tarea.fecha);
            const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            });

            const prioridadColor =
              tarea.prioridad === "Alta"
                ? "from-red-200 to-pink-200 border-red-300"
                : tarea.prioridad === "Media"
                ? "from-yellow-200 to-orange-200 border-yellow-300"
                : "from-blue-200 to-indigo-200 border-blue-300";

            return (
              <div
                key={tarea.id}
                className={`bg-gradient-to-r ${prioridadColor} p-6 rounded-2xl shadow-lg border-l-4`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">
                      {tarea.nombre}
                    </h4>
                    <p className="text-gray-700 mb-1">
                      <span className="font-medium">Fecha:</span> {fechaFormateada}
                    </p>
                    <div className="flex items-center gap-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          tarea.prioridad === "Alta"
                            ? "bg-red-500 text-white"
                            : tarea.prioridad === "Media"
                            ? "bg-yellow-500 text-white"
                            : "bg-blue-500 text-white"
                        }`}
                      >
                        {tarea.prioridad}
                      </span>
                      <select
                        value={tarea.estado}
                        onChange={(e) => cambiarEstadoTarea(tarea.id, e.target.value)}
                        className="px-3 py-1 rounded-xl text-sm font-medium border-0 bg-white/70"
                      >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En progreso">En progreso</option>
                        <option value="Completada">Completada</option>
                      </select>
                    </div>
                  </div>
                </div>
                {tarea.notas && (
                  <p className="text-gray-600 text-sm">{tarea.notas}</p>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}
