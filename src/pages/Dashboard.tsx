import { BarChart3, Users, Scissors, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import {
  clientsApi,
  barbersApi,
  servicesApi,
  appointmentsApi,
} from "../services/api";

interface DashboardStats {
  totalClients: number;
  totalBarbers: number;
  totalServices: number;
  totalAppointments: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalClients: 0,
    totalBarbers: 0,
    totalServices: 0,
    totalAppointments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clients, barbers, services, appointments] = (await Promise.all([
          clientsApi.getAll(),
          barbersApi.getAll(),
          servicesApi.getAll(),
          appointmentsApi.getAll(),
        ])) as any[];

        setStats({
          totalClients:
            (clients as any).total || (clients as any).data?.length || 0,
          totalBarbers:
            (barbers as any).total || (barbers as any).data?.length || 0,
          totalServices:
            (services as any).total || (services as any).data?.length || 0,
          totalAppointments:
            (appointments as any).total ||
            (appointments as any).data?.length ||
            0,
        });
      } catch (error) {
        console.error("Erro ao carregar estatísticas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Clientes",
      value: stats.totalClients,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Barbeiros",
      value: stats.totalBarbers,
      icon: Scissors,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Serviços",
      value: stats.totalServices,
      icon: BarChart3,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Agendamentos",
      value: stats.totalAppointments,
      icon: Calendar,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500 text-lg">Carregando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Bem-vindo ao painel de controle da barbearia
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 text-sm font-medium">
                  {card.label}
                </h3>
                <div className={`p-2 rounded-lg ${card.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{card.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-linear-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">
          Sistema de Gerenciamento de Barbearia
        </h2>
        <p className="text-blue-100 mb-4">
          Organize seus clientes, barbeiros, serviços e agendamentos de forma
          eficiente.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 text-sm">
          <div>
            <p className="opacity-75">Clientes Ativos</p>
            <p className="text-2xl font-bold">{stats.totalClients}</p>
          </div>
          <div>
            <p className="opacity-75">Barbeiros</p>
            <p className="text-2xl font-bold">{stats.totalBarbers}</p>
          </div>
          <div>
            <p className="opacity-75">Agendamentos</p>
            <p className="text-2xl font-bold">{stats.totalAppointments}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
