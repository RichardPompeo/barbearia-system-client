export const formatters = {
  formatDate: (date: string): string => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  },

  formatTime: (date: string): string => {
    return new Date(date).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  },

  formatDateTime: (date: string): string => {
    const d = new Date(date);
    const dateStr = d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const timeStr = d.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${dateStr} às ${timeStr}`;
  },

  formatCurrency: (value: number): string => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  },

  formatPhone: (phone: string): string => {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 11) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
  },

  getStatusColor: (status: string): { bg: string; text: string } => {
    const colors: Record<string, { bg: string; text: string }> = {
      PENDING: { bg: "bg-yellow-100", text: "text-yellow-800" },
      CONFIRMED: { bg: "bg-blue-100", text: "text-blue-800" },
      COMPLETED: { bg: "bg-green-100", text: "text-green-800" },
      CANCELLED: { bg: "bg-red-100", text: "text-red-800" },
      PAID: { bg: "bg-green-100", text: "text-green-800" },
      FAILED: { bg: "bg-red-100", text: "text-red-800" },
    };
    return colors[status] || { bg: "bg-gray-100", text: "text-gray-800" };
  },

  getStatusLabel: (status: string): string => {
    const labels: Record<string, string> = {
      PENDING: "Pendente",
      CONFIRMED: "Confirmado",
      COMPLETED: "Concluído",
      CANCELLED: "Cancelado",
      PAID: "Pago",
      FAILED: "Falhou",
    };
    return labels[status] || status;
  },
};
