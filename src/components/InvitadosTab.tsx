"use client";

import React, { useState, useMemo } from "react";
import { PlusCircle, Trash2 } from "lucide-react";

interface Invitado {
  id: number;
  nombre: string;
  tipo: string;
  email: string;
  telefono: string;
  confirmacion: string;
}

const InvitadosTab = () => {
  const [invitados, setInvitados] = useState<Invitado[]>([
    { id: 1, nombre: "María García", tipo: "Familia novia", email: "maria@email.com", telefono: "555-1234", confirmacion: "Confirmado" },
    { id: 2, nombre: "Juan Pérez", tipo: "Amigos novio", email: "juan@email.com", telefono: "555-5678", confirmacion: "Pendiente" },
    { id: 3, nombre: "Ana López", tipo: "Familia novia", email: "ana@email.com", telefono: "555-9012", confirmacion: "Confirmado" }
  ]);

  const [invitadoForm, setInvitadoForm] = useState({
    nombre: "",
    tipo: "Familia novia",
    email: "",
    telefono: "",
    confirmacion: "Pendiente",
  });

  const totalInvitados = invitados.length;
  const invitadosConfirmados = useMemo(
    () => invitados.filter((i) => i.confirmacion === "Confirmado").length,
    [invitados]
  );
  const invitadosPendientes = useMemo(
    () => invitados.filter((i) => i.confirmacion === "Pendiente").length,
    [invitados]
  );

  const agregarInvitado = () => {
    if (!invitadoForm.nombre.trim()) return;
    const nuevo: Invitado = {
      id: Date.now(),
      ...invitadoForm,
    };
    setInvitados([...invitados, nuevo]);
    setInvitadoForm({
      nombre: "",
      tipo: "Familia novia",
      email: "",
      telefono: "",
      confirmacion: "Pendiente",
    });
  };

  const eliminarInvitado = (id: number) => {
    setInvitados(invitados.filter((i) => i.id !== id));
  };

  return (
    <div className="p-8">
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
            <option value="Familia novia">Familia novia</option>
            <option value="Familia novio">Familia novio</option>
            <option value="Amigos novia">Amigos novia</option>
            <option value="Amigos novio">Amigos novio</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Otros">Otros</option>
          </select>
          <input
            type="email"
            placeholder="Email"
            value={invitadoForm.email}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, email: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <input
            type="tel"
            placeholder="Teléfono"
            value={invitadoForm.telefono}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, telefono: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
          <select
            value={invitadoForm.confirmacion}
            onChange={(e) => setInvitadoForm({ ...invitadoForm, confirmacion: e.target.value })}
            className="p-3 border border-amber-300 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          >
            <option value="Pendiente">Pendiente</option>
            <option value="Confirmado">Confirmado</option>
            <option value="No asiste">No asiste</option>
          </select>
        </div>
        <button
          onClick={agregarInvitado}
          className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Agregar
        </button>
      </div>

      {/* Lista de invitados */}
      <div className="space-y-3">
        {invitados.map((inv) => (
          <div key={inv.id} className="flex justify-between items-center p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div>
              <p className="font-semibold">{inv.nombre}</p>
              <p className="text-sm text-gray-600">{inv.tipo} · {inv.email} · {inv.telefono}</p>
              <p className="text-sm text-gray-500">Estado: {inv.confirmacion}</p>
            </div>
            <button onClick={() => eliminarInvitado(inv.id)} className="text-red-500 hover:text-red-700">
              <Trash2 size={20}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvitadosTab;
