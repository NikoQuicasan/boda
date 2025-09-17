"use client";

import React, { useState, useEffect, useMemo } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

interface Invitado {
  id: number;
  nombre: string;
  tipo: string;
  email: string;
  telefono: string;
  confirmacion: string;
}

const InvitadosTab = () => {
  const [invitados, setInvitados] = useState<Invitado[]>([]);
  const [loading, setLoading] = useState(false);
  const [invitadoForm, setInvitadoForm] = useState({
    nombre: "",
    tipo: "Familia novia",
    email: "",
    telefono: "",
    confirmacion: "Pendiente",
  });

  // 📥 Obtener invitados al cargar
  useEffect(() => {
    const fetchInvitados = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("invitados").select("*");

      if (error) {
        console.error("Error al cargar invitados:", error.message);
      } else if (data) {
        setInvitados(data as Invitado[]);
      }
      setLoading(false);
    };

    fetchInvitados();
  }, []);

  // ➕ Agregar invitado
  const agregarInvitado = async () => {
    if (!invitadoForm.nombre.trim()) return;

    const { data, error } = await supabase
      .from("invitados")
      .insert([invitadoForm])
      .select();

    if (error) {
      console.error("Error al agregar invitado:", error.message);
      return;
    }

    if (data && data.length > 0) {
      setInvitados([...invitados, data[0] as Invitado]);
      setInvitadoForm({
        nombre: "",
        tipo: "Familia novia",
        email: "",
        telefono: "",
        confirmacion: "Pendiente",
      });
    }
  };

  // 🗑 Eliminar invitado
  const eliminarInvitado = async (id: number) => {
    const { error } = await supabase.from("invitados").delete().eq("id", id);

    if (error) {
      console.error("Error al eliminar invitado:", error.message);
      return;
    }

    setInvitados(invitados.filter((i) => i.id !== id));
  };

  // 📊 Stats
  const totalInvitados = invitados.length;
  const invitadosConfirmados = useMemo(
    () => invitados.filter((i) => i.confirmacion === "Confirmado").length,
    [invitados]
  );
  const invitadosPendientes = useMemo(
    () => invitados.filter((i) => i.confirmacion === "Pendiente").length,
    [invitados]
  );

  return (
    <div className="p-8">
      {/* Estado de carga */}
      {loading && <p className="mb-4 text-gray-500">Cargando invitados...</p>}

      {/* Tarjetas resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-200 to-indigo-200 p-6 rounded-2xl text-center shadow-lg">
          <h3 className="text-3xl font-bold text-blue-900 mb-2">{totalInvitados}</h3>
          <p className="text-blue-800 font-medium">Total Invitados</p>
        </div>
        <div className="bg-gradient-to-br from-green-200 to-emerald-200 p-6 rounded-2xl text-center shadow-lg">
          <h3 className="text-3xl font-bold text-green-900 mb-2">{invitadosConfirmados}</h3>
          <p className="text-green-800 font-medium">Confirmados</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-200 to-orange-200 p-6 rounded-2xl text-center shadow-lg">
          <h3 className="text-3xl font-bold text-orange-900 mb-2">{invitadosPendientes}</h3>
          <p className="text-orange-800 font-medium">Pendientes</p>
        </div>
      </div>

      {/* Formulario */}
      <div className="bg-amber-50 p-6 rounded-2xl mb-8 border border-amber-200">
        <h3 className="text-xl font-semibold text-amber-800 mb-4 flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          Agregar Invitado
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <input
            type="text"
            placeholder="Nombre completo"
            value={invitadoForm.nombre}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, nombre: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <select
            value={invitadoForm.tipo}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, tipo: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          >
            <option>Familia novia</option>
            <option>Familia novio</option>
            <option>Amigos novia</option>
            <option>Amigos novios</option>
          </select>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={invitadoForm.email}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, email: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <input
            type="text"
            placeholder="Teléfono"
            value={invitadoForm.telefono}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, telefono: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
        </div>
        <button
          onClick={agregarInvitado}
          className="px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-all"
        >
          Agregar
        </button>
      </div>

      {/* Lista de invitados */}
      <div className="space-y-4">
        {invitados.map((i) => (
          <div
            key={i.id}
            className="flex items-center justify-between bg-white p-4 rounded-xl border shadow"
          >
            <div>
              <p className="font-semibold">{i.nombre}</p>
              <p className="text-sm text-gray-500">{i.tipo} - {i.confirmacion}</p>
            </div>
            <button
              onClick={() => eliminarInvitado(i.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvitadosTab;
