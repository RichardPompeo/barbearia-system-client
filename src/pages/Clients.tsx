import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { clientsApi } from "../services/api";
import { Table } from "../components/Table";
import { Modal } from "../components/Modal";
import { Alert, type AlertType } from "../components/Alert";
import { formatters } from "../utils/formatters";

interface ClientForm {
  name: string;
  phone: string;
  email: string;
}

export function Clients() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{
    type: AlertType;
    message: string;
  } | null>(null);
  const [form, setForm] = useState<ClientForm>({
    name: "",
    phone: "",
    email: "",
  });

  const loadClients = async () => {
    try {
      setLoading(true);
      const response = (await clientsApi.getAll()) as { data: any[] };
      setClients(response.data || []);
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao carregar clientes",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleOpenModal = (client?: any) => {
    if (client) {
      setForm({
        name: client.name,
        phone: client.phone,
        email: client.email || "",
      });
      setEditingId(client.id);
    } else {
      setForm({ name: "", phone: "", email: "" });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({ name: "", phone: "", email: "" });
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.phone.trim()) {
      setAlert({
        type: "error",
        message: "Nome e telefone são obrigatórios",
      });
      return;
    }

    try {
      if (editingId) {
        await clientsApi.update(editingId, form);
        setAlert({
          type: "success",
          message: "Cliente atualizado com sucesso",
        });
      } else {
        await clientsApi.create(form);
        setAlert({
          type: "success",
          message: "Cliente criado com sucesso",
        });
      }
      handleCloseModal();
      loadClients();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao salvar cliente",
      });
    }
  };

  const handleDelete = async (client: any) => {
    if (!window.confirm(`Tem certeza que deseja deletar ${client.name}?`)) {
      return;
    }

    try {
      await clientsApi.delete(client.id);
      setAlert({
        type: "success",
        message: "Cliente deletado com sucesso",
      });
      loadClients();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao deletar cliente",
      });
    }
  };

  const columns = [
    { key: "name", label: "Nome" },
    {
      key: "phone",
      label: "Telefone",
      render: (value: string) => formatters.formatPhone(value),
    },
    { key: "email", label: "Email" },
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
          <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
          <p className="text-gray-600 mt-1">Gerenciar clientes da barbearia</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex hover:cursor-pointer items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          Novo Cliente
        </button>
      </div>

      <Table
        columns={columns}
        data={clients}
        isLoading={loading}
        onEdit={handleOpenModal}
        onDelete={handleDelete}
        emptyMessage="Nenhum cliente encontrado"
      />

      <Modal
        isOpen={isModalOpen}
        title={editingId ? "Editar Cliente" : "Novo Cliente"}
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
              placeholder="João Silva"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Telefone *
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="11987654321"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="joao@email.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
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
