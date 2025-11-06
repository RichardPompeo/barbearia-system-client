export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED";

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  createdAt: string;
  appointments?: Appointment[];
}

export interface Barber {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  bio?: string;
  createdAt: string;
  appointments?: Appointment[];
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  duration: number;
  price: number;
  createdAt: string;
  appointments?: Appointment[];
}

export interface Appointment {
  id: string;
  date: string;
  status: AppointmentStatus;
  clientId: string;
  barberId: string;
  serviceId: string;
  client: Client;
  barber: Barber;
  service: Service;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  total?: number;
  error?: string;
}
