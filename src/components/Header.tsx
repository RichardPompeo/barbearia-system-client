import { Menu, X, Scissors } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "@tanstack/react-router";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { id: "dashboard", label: "Dashboard", path: "/" },
    { id: "clients", label: "Clientes", path: "/clients" },
    { id: "barbers", label: "Barbeiros", path: "/barbers" },
    { id: "services", label: "Serviços", path: "/services" },
    { id: "appointments", label: "Agendamentos", path: "/appointments" },
  ];

  const handleNavigate = (path: string) => {
    navigate({ to: path });
    setIsOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-linear-to-r from-slate-900 to-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Scissors size={24} />
            <h1 className="text-2xl font-bold">Barbearia</h1>
          </div>
          <nav className="hidden md:flex gap-1">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => handleNavigate(page.path)}
                className={`px-4 py-2 hover:cursor-pointer rounded-lg transition-colors ${
                  isActive(page.path)
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-slate-700"
                }`}
              >
                {page.label}
              </button>
            ))}
          </nav>
          <button
            className="md:hidden  hover:cursor-pointer p-2 hover:bg-slate-700 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => handleNavigate(page.path)}
                className={`w-full hover:cursor-pointer text-left px-4 py-2 rounded-lg transition-colors ${
                  isActive(page.path)
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-slate-700"
                }`}
              >
                {page.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
