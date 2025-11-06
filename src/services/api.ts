const API_BASE_URL = import.meta.env.VITE_API_URL;

async function apiCall<T>(
  method: string,
  endpoint: string,
  data?: any
): Promise<T> {
  const options: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "API Error");
  }

  return response.json();
}

export const clientsApi = {
  create: (data: { name: string; phone: string; email?: string }) =>
    apiCall("POST", "/clients", data),
  getAll: () => apiCall("GET", "/clients"),
  getById: (id: string) => apiCall("GET", `/clients/${id}`),
  update: (
    id: string,
    data: Partial<{ name: string; phone: string; email?: string }>
  ) => apiCall("PUT", `/clients/${id}`, data),
  delete: (id: string) => apiCall("DELETE", `/clients/${id}`),
};

export const barbersApi = {
  create: (data: {
    name: string;
    email?: string;
    phone?: string;
    bio?: string;
  }) => apiCall("POST", "/barbers", data),
  getAll: () => apiCall("GET", "/barbers"),
  getById: (id: string) => apiCall("GET", `/barbers/${id}`),
  update: (
    id: string,
    data: Partial<{
      name: string;
      email?: string;
      phone?: string;
      bio?: string;
    }>
  ) => apiCall("PUT", `/barbers/${id}`, data),
  delete: (id: string) => apiCall("DELETE", `/barbers/${id}`),
};

export const servicesApi = {
  create: (data: {
    name: string;
    description?: string;
    duration: number;
    price: number;
  }) => apiCall("POST", "/services", data),
  getAll: () => apiCall("GET", "/services"),
  getById: (id: string) => apiCall("GET", `/services/${id}`),
  update: (
    id: string,
    data: Partial<{
      name: string;
      description?: string;
      duration: number;
      price: number;
    }>
  ) => apiCall("PUT", `/services/${id}`, data),
  delete: (id: string) => apiCall("DELETE", `/services/${id}`),
};

export const appointmentsApi = {
  create: (data: {
    date: string;
    clientId: string;
    barberId: string;
    serviceId: string;
  }) => apiCall("POST", "/appointments", data),
  getAll: () => apiCall("GET", "/appointments"),
  getById: (id: string) => apiCall("GET", `/appointments/${id}`),
  getByBarber: (barberId: string) =>
    apiCall("GET", `/appointments/barber/${barberId}`),
  getByClient: (clientId: string) =>
    apiCall("GET", `/appointments/client/${clientId}`),
  update: (
    id: string,
    data: Partial<{ date: string; barberId: string; serviceId: string }>
  ) => apiCall("PUT", `/appointments/${id}`, data),
  delete: (id: string) => apiCall("DELETE", `/appointments/${id}`),
};
