"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  Users,
  DollarSign,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import InvitadosTab from "./InvitadosTab";
import PresupuestoTab from "./PresupuestoTab";
import ProveedoresTab from "./ProveedoresTab";
import CronogramaTab from "./CronogramaTab";

// Interfaces
interface Gasto {
  id: number;
  categoria: string;
  descripcion: string;
  presupuestado: number;
  real: number;
}

interface Invitado {
  id: number;
  nombre: string;
  tipo: string;
  email: string;
  telefono: string;
  confirmacion: string;
}

interface Proveedor {
  id: number;
  nombre: string;
  servicio: string;
  telefono: string;
  email: string;
  costo: number;
  estado: string;
}

interface Tarea {
  id: number;
  nombre: string;
  fecha: string;
  prioridad: string;
  estado: string;
  notas: string;
}

const WeddingPlanner = () => {
  const [activeTab, setActiveTab] = useState("presupuesto");
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [invitados, setInvitados] = useState<Invitado[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [tareas, setTareas] = useState<Tarea[]>([]);

  // Inicializar datos de ejemplo
  useEffect(() => {
    const gastosEjemplo = [
      {
        id: 1,
        categoria: "Venue",
        descripcion: "Salón de recepciones",
        presupuestado: 150000,
        real: 140000,
      },
      {
        id: 2,
        categoria: "Catering",
        descripcion: "Cena para 100 personas",
        presupuestado: 80000,
        real: 85000,
      },
      {
        id: 3,
        categoria: "Fotografía",
        descripcion: "Fotógrafo profesional",
        presupuestado: 40000,
        real: 0,
      },
      {
        id: 4,
        categoria: "Flores",
        descripcion: "Decoración floral",
        presupuestado: 25000,
        real: 0,
      },
    ];

    const invitadosEjemplo = [
      {
        id: 1,
        nombre: "María García",
        tipo: "Familia novia",
        email: "maria@email.com",
        telefono: "555-1234",
        confirmacion: "Confirmado",
      },
      {
        id: 2,
        nombre: "Juan Pérez",
        tipo: "Amigos novio",
        email: "juan@email.com",
        telefono: "555-5678",
        confirmacion: "Pendiente",
      },
      {
        id: 3,
        nombre: "Ana López",
        tipo: "Familia novia",
        email: "ana@email.com",
        telefono: "555-9012",
        confirmacion: "Confirmado",
      },
    ];

    const proveedoresEjemplo = [
      {
        id: 1,
        nombre: "Jardín Real",
        servicio: "Venue/Lugar",
        telefono: "555-0001",
        email: "info@jardinreal.com",
        costo: 150000,
        estado: "Contratado",
      },
      {
        id: 2,
        nombre: "Catering Premium",
        servicio: "Catering",
        telefono: "555-0002",
        email: "ventas@cateringpremium.com",
        costo: 80000,
        estado: "Cotizando",
      },
    ];

    const hoy = new Date();
    const enUnMes = new Date(hoy.getTime() + 30 * 24 * 60 * 60 * 1000);
    const tareasEjemplo = [
      {
        id: 1,
        nombre: "Reservar venue",
        fecha: enUnMes.toISOString().split("T")[0],
        prioridad: "Alta",
        estado: "Completada",
        notas: "Ya confirmado el Jardín Real",
      },
      {
        id: 2,
        nombre: "Enviar invitaciones",
        fecha: enUnMes.toISOString().split("T")[0],
        prioridad: "Alta",
        estado: "En progreso",
        notas: "Faltan 50 invitaciones por enviar",
      },
    ];

    setGastos(gastosEjemplo);
    setInvitados(invitadosEjemplo);
    setProveedores(proveedoresEjemplo);
    setTareas(tareasEjemplo);
  }, []);

  // Cálculos
  const totalPresupuestado = gastos.reduce(
    (sum, g) => sum + g.presupuestado,
    0
  );

  const totalInvitados = invitados.length;
  const invitadosConfirmados = invitados.filter(
    (i) => i.confirmacion === "Confirmado"
  ).length;
  const invitadosPendientes = invitados.filter(
    (i) => i.confirmacion === "Pendiente"
  ).length;

  const tareasCompletadas = tareas.filter(
    (t) => t.estado === "Completada"
  ).length;
  const tareasPendientes = tareas.filter(
    (t) => t.estado !== "Completada"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-amber-800 mb-4">
            💍 Planificador de Bodas 💒
          </h1>
          <p className="text-xl text-amber-700 font-medium">
            Organiza el día más especial de tu vida
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 bg-white/70 backdrop-blur-sm rounded-2xl p-2">
          {[
            { id: "presupuesto", label: "💰 Presupuesto", icon: DollarSign },
            { id: "invitados", label: "👥 Invitados", icon: Users },
            { id: "proveedores", label: "🏪 Proveedores", icon: CheckCircle2 },
            { id: "cronograma", label: "📅 Cronograma", icon: Calendar },
            { id: "resumen", label: "📊 Resumen", icon: AlertCircle },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-amber-200 text-amber-900 shadow-lg transform scale-105"
                  : "text-amber-700 hover:bg-amber-100"
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
          {activeTab === "presupuesto" && <PresupuestoTab />}

          {activeTab === "invitados" && <InvitadosTab />}

          {activeTab === "proveedores" && <ProveedoresTab />}

          {activeTab === "cronograma" && <CronogramaTab />}

          {activeTab === "resumen" && (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-rose-200 to-pink-200 p-6 rounded-2xl text-center shadow-lg">
                  <h3 className="text-3xl font-bold text-rose-900 mb-2">
                    {totalInvitados}
                  </h3>
                  <p className="text-rose-800 font-medium">Invitados Totales</p>
                </div>
                <div className="bg-gradient-to-br from-amber-200 to-yellow-200 p-6 rounded-2xl text-center shadow-lg">
                  <h3 className="text-3xl font-bold text-amber-900 mb-2">
                    ${totalPresupuestado.toLocaleString()}
                  </h3>
                  <p className="text-amber-800 font-medium">
                    Presupuesto Total
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-200 to-indigo-200 p-6 rounded-2xl text-center shadow-lg">
                  <h3 className="text-3xl font-bold text-purple-900 mb-2">
                    {proveedores.length}
                  </h3>
                  <p className="text-purple-800 font-medium">Proveedores</p>
                </div>
                <div className="bg-gradient-to-br from-green-200 to-emerald-200 p-6 rounded-2xl text-center shadow-lg">
                  <h3 className="text-3xl font-bold text-green-900 mb-2">
                    {tareasPendientes}
                  </h3>
                  <p className="text-green-800 font-medium">
                    Tareas Pendientes
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                <h3 className="text-2xl font-semibold text-amber-800 mb-6 text-center">
                  🎯 Progreso General
                </h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-amber-800">
                        Planificación de Presupuesto
                      </span>
                      <span className="text-sm text-amber-700">
                        {Math.round(
                          (gastos.filter((g) => g.presupuestado > 0).length /
                            Math.max(gastos.length, 1)) *
                            100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-amber-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.round(
                            (gastos.filter((g) => g.presupuestado > 0).length /
                              Math.max(gastos.length, 1)) *
                              100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-amber-800">
                        Confirmación de Invitados
                      </span>
                      <span className="text-sm text-amber-700">
                        {Math.round(
                          (invitadosConfirmados / Math.max(totalInvitados, 1)) *
                            100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-indigo-500 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.round(
                            (invitadosConfirmados /
                              Math.max(totalInvitados, 1)) *
                              100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-amber-800">
                        Contratación de Proveedores
                      </span>
                      <span className="text-sm text-amber-700">
                        {Math.round(
                          (proveedores.filter(
                            (p) =>
                              p.estado === "Contratado" || p.estado === "Pagado"
                          ).length /
                            Math.max(proveedores.length, 1)) *
                            100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-400 to-pink-500 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.round(
                            (proveedores.filter(
                              (p) =>
                                p.estado === "Contratado" ||
                                p.estado === "Pagado"
                            ).length /
                              Math.max(proveedores.length, 1)) *
                              100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-amber-800">
                        Tareas Completadas
                      </span>
                      <span className="text-sm text-amber-700">
                        {Math.round(
                          (tareasCompletadas / Math.max(tareas.length, 1)) * 100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-green-400 to-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.round(
                            (tareasCompletadas / Math.max(tareas.length, 1)) *
                              100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-rose-100 to-pink-100 p-6 rounded-2xl border border-rose-200">
                <h3 className="text-xl font-semibold text-rose-800 mb-4 text-center">
                  💕 ¡Tu boda está tomando forma! 💕
                </h3>
                <p className="text-rose-700 text-center text-lg">
                  Cada detalle que planeas te acerca más a ese día tan especial.
                  ¡Sigue así!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeddingPlanner;
