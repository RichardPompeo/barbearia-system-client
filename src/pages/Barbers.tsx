import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { barbersApi } from "../services/api";
import { Table } from "../components/Table";
import { Modal } from "../components/Modal";
import { Alert } from "../components/Alert";
import { formatters } from "../utils/formatters";

interface BarberForm {
  name: string;
  email: string;
  phone: string;
  bio: string;
}

export function Barbers() {
  const [barbers, setBarbers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [form, setForm] = useState<BarberForm>({
    name: "",
    email: "",
    phone: "",
    bio: "",
  });

  const loadBarbers = async () => {
    try {
      setLoading(true);
      const response = (await barbersApi.getAll()) as any;
      setBarbers(response.data || []);
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao carregar barbeiros",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBarbers();
  }, []);

  const handleOpenModal = (barber?: any) => {
    if (barber) {
      setForm({
        name: barber.name,
        email: barber.email || "",
        phone: barber.phone || "",
        bio: barber.bio || "",
      });
      setEditingId(barber.id);
    } else {
      setForm({ name: "", email: "", phone: "", bio: "" });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({ name: "", email: "", phone: "", bio: "" });
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      setAlert({
        type: "error",
        message: "Nome é obrigatório",
      });
      return;
    }

    try {
      if (editingId) {
        await barbersApi.update(editingId, form);
        setAlert({
          type: "success",
          message: "Barbeiro atualizado com sucesso",
        });
      } else {
        await barbersApi.create(form);
        setAlert({
          type: "success",
          message: "Barbeiro criado com sucesso",
        });
      }
      handleCloseModal();
      loadBarbers();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao salvar barbeiro",
      });
    }
  };

  const handleDelete = async (barber: any) => {
    if (!window.confirm(`Tem certeza que deseja deletar ${barber.name}?`)) {
      return;
    }

    try {
      await barbersApi.delete(barber.id);
      setAlert({
        type: "success",
        message: "Barbeiro deletado com sucesso",
      });
      loadBarbers();
    } catch (error) {
      setAlert({
        type: "error",
        message:
          error instanceof Error ? error.message : "Erro ao deletar barbeiro",
      });
    }
  };

  const columns = [
    { key: "name", label: "Nome" },
    { key: "email", label: "Email" },
    {
      key: "phone",
      label: "Telefone",
      render: (value: string) => (value ? formatters.formatPhone(value) : "-"),
    },
    {
      key: "bio",
      label: "Bio",
      render: (value: string) => (value ? value.substring(0, 50) + "..." : "-"),
    },
  ];

  return (
    <div className="space-y-6">
      {alert && (
        <Alert
          type={alert.type}
          title={alert.type === "success" ? "Sucesso" : "Erro"}
          message={alert.message}
          onClose={() => setAlert(null)}
          autoClose={4000}
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Barbeiros</h1>
          <p className="text-gray-600 mt-1">Gerenciar barbeiros da barbearia</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex hover:cursor-pointer items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          Novo Barbeiro
        </button>
      </div>

      <Table
        columns={columns}
        data={barbers}
        isLoading={loading}
        onEdit={handleOpenModal}
        onDelete={handleDelete}
        emptyMessage="Nenhum barbeiro encontrado"
      />

      <Modal
        isOpen={isModalOpen}
        title={editingId ? "Editar Barbeiro" : "Novo Barbeiro"}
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
              placeholder="Carlos Silva"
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
              placeholder="carlos@barbearia.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Telefone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="11988776655"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bio
            </label>
            <textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Barbeiro com 10 anos de experiência"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={handleCloseModal}
              className="flex-1 hover:cursor-pointer px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 hover:cursor-pointer px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {editingId ? "Atualizar" : "Criar"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
