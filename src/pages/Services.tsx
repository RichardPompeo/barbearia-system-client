import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { servicesApi } from "../services/api";
import { Table } from "../components/Table";
import { Modal } from "../components/Modal";
import { Alert } from "../components/Alert";
import { formatters } from "../utils/formatters";

interface ServiceForm {
  name: string;
  description: string;
  duration: number;
  price: number;
}

export function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [form, setForm] = useState<ServiceForm>({
    name: "",
    description: "",
    duration: 30,
    price: 0,
  });

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = (await servicesApi.getAll()) as { data: any[] };
      setServices(response.data || []);
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao carregar serviços",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleOpenModal = (service?: any) => {
    if (service) {
      setForm({
        name: service.name,
        description: service.description || "",
        duration: service.duration,
        price: service.price,
      });
      setEditingId(service.id);
    } else {
      setForm({
        name: "",
        description: "",
        duration: 30,
        price: 0,
      });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({
      name: "",
      description: "",
      duration: 30,
      price: 0,
    });
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || form.duration <= 0 || form.price <= 0) {
      setAlert({
        type: "error",
        message:
          "Nome, duração e preço são obrigatórios e devem ser maiores que zero",
      });
      return;
    }

    try {
      if (editingId) {
        await servicesApi.update(editingId, form);
        setAlert({
          type: "success",
          message: "Serviço atualizado com sucesso",
        });
      } else {
        await servicesApi.create(form);
        setAlert({
          type: "success",
          message: "Serviço criado com sucesso",
        });
      }
      handleCloseModal();
      loadServices();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao salvar serviço",
      });
    }
  };

  const handleDelete = async (service: any) => {
    if (!window.confirm(`Tem certeza que deseja deletar ${service.name}?`)) {
      return;
    }

    try {
      await servicesApi.delete(service.id);
      setAlert({
        type: "success",
        message: "Serviço deletado com sucesso",
      });
      loadServices();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao deletar serviço",
      });
    }
  };

  const columns = [
    { key: "name", label: "Nome" },
    {
      key: "description",
      label: "Descrição",
      render: (value: string) => (value ? value.substring(0, 40) + "..." : "-"),
    },
    {
      key: "duration",
      label: "Duração",
      render: (value: number) => `${value} min`,
    },
    {
      key: "price",
      label: "Preço",
      render: (value: number) => formatters.formatCurrency(value),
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
          <h1 className="text-3xl font-bold text-gray-900">Serviços</h1>
          <p className="text-gray-600 mt-1">Gerenciar serviços oferecidos</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex hover:cursor-pointer items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          Novo Serviço
        </button>
      </div>

      <Table
        columns={columns}
        data={services}
        isLoading={loading}
        onEdit={handleOpenModal}
        onDelete={handleDelete}
        emptyMessage="Nenhum serviço encontrado"
      />

      <Modal
        isOpen={isModalOpen}
        title={editingId ? "Editar Serviço" : "Novo Serviço"}
        onClose={handleCloseModal}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Corte Clássico"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Descrição do serviço"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duração (minutos) *
              </label>
              <input
                type="number"
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: parseInt(e.target.value) || 0 })
                }
                placeholder="30"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preço (R$) *
              </label>
              <input
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: parseFloat(e.target.value) || 0 })
                }
                placeholder="50.00"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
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
