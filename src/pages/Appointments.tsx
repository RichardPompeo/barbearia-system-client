import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import {
  appointmentsApi,
  clientsApi,
  barbersApi,
  servicesApi,
} from "../services/api";
import { Table } from "../components/Table";
import { Modal } from "../components/Modal";
import { Alert } from "../components/Alert";
import { formatters } from "../utils/formatters";

interface AppointmentForm {
  date: string;
  clientId: string;
  barberId: string;
  serviceId: string;
}

interface SelectOption {
  id: string;
  name: string;
}

export function Appointments() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [clients, setClients] = useState<SelectOption[]>([]);
  const [barbers, setBarbers] = useState<SelectOption[]>([]);
  const [services, setServices] = useState<SelectOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [form, setForm] = useState<AppointmentForm>({
    date: "",
    clientId: "",
    barberId: "",
    serviceId: "",
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [appointmentsRes, clientsRes, barbersRes, servicesRes] =
        (await Promise.all([
          appointmentsApi.getAll(),
          clientsApi.getAll(),
          barbersApi.getAll(),
          servicesApi.getAll(),
        ])) as any[];

      setAppointments(appointmentsRes.data || []);
      setClients(
        (clientsRes.data || []).map((c: any) => ({ id: c.id, name: c.name })),
      );
      setBarbers(
        (barbersRes.data || []).map((b: any) => ({ id: b.id, name: b.name })),
      );
      setServices(
        (servicesRes.data || []).map((s: any) => ({ id: s.id, name: s.name })),
      );
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao carregar dados",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (appointment?: any) => {
    if (appointment) {
      setForm({
        date: appointment.date,
        clientId: appointment.clientId,
        barberId: appointment.barberId,
        serviceId: appointment.serviceId,
      });
      setEditingId(appointment.id);
    } else {
      setForm({
        date: "",
        clientId: "",
        barberId: "",
        serviceId: "",
      });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({
      date: "",
      clientId: "",
      barberId: "",
      serviceId: "",
    });
  };

  const handleSubmit = async () => {
    if (!form.date || !form.clientId || !form.barberId || !form.serviceId) {
      setAlert({
        type: "error",
        message: "Preencha todos os campos obrigatoriamente",
      });
      return;
    }

    try {
      if (editingId) {
        await appointmentsApi.update(editingId, form);
        setAlert({
          type: "success",
          message: "Agendamento atualizado com sucesso",
        });
      } else {
        await appointmentsApi.create(form);
        setAlert({
          type: "success",
          message: "Agendamento criado com sucesso",
        });
      }
      handleCloseModal();
      loadData();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao salvar agendamento",
      });
    }
  };

  const handleDelete = async (appointment: any) => {
    if (!window.confirm(`Tem certeza que deseja deletar este agendamento?`))
      return;

    try {
      await appointmentsApi.delete(appointment.id);
      setAlert({
        type: "success",
        message: "Agendamento deletado com sucesso",
      });
      loadData();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Erro ao deletar agendamento",
      });
    }
  };

  const columns = [
    {
      key: "date",
      label: "Data",
      render: (value: string) => formatters.formatDate(value),
    },
    {
      key: "time",
      label: "Hora",
      render: (_: any, row: any) => formatters.formatTime(row.date),
    },
    {
      key: "client",
      label: "Cliente",
      render: (_: any, row: any) => row.client?.name || "-",
    },
    {
      key: "barber",
      label: "Barbeiro",
      render: (_: any, row: any) => row.barber?.name || "-",
    },
    {
      key: "service",
      label: "Serviço",
      render: (_: any, row: any) => row.service?.name || "-",
    },
  ];

  return (
    <div className="space-y-6">
      {alert && (
        <Alert
          type={alert.type}
          title={alert.message}
          onClose={() => setAlert(null)}
          autoClose={4000}
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agendamentos</h1>
          <p className="text-gray-600 mt-1">
            Gerenciar agendamentos de clientes
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex hover:cursor-pointer items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          Novo Agendamento
        </button>
      </div>

      <Table
        columns={columns}
        data={appointments}
        isLoading={loading}
        onEdit={handleOpenModal}
        onDelete={handleDelete}
        emptyMessage="Nenhum agendamento encontrado"
      />

      <Modal
        isOpen={isModalOpen}
        title={editingId ? "Editar Agendamento" : "Novo Agendamento"}
        onClose={handleCloseModal}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data e Hora *
            </label>
            <input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cliente *
            </label>
            <select
              value={form.clientId}
              onChange={(e) => setForm({ ...form, clientId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Selecione um cliente</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Barbeiro *
            </label>
            <select
              value={form.barberId}
              onChange={(e) => setForm({ ...form, barberId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Selecione um barbeiro</option>
              {barbers.map((barber) => (
                <option key={barber.id} value={barber.id}>
                  {barber.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Serviço *
            </label>
            <select
              value={form.serviceId}
              onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Selecione um serviço</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSubmit}
              className="flex-1 hover:cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {editingId ? "Atualizar" : "Criar"}
            </button>
            <button
              onClick={handleCloseModal}
              className="flex-1 hover:cursor-pointer border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancelar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
