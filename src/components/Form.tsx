import type { ReactNode } from "react";

export interface FormField {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  value: string | number;
  onChange: (value: string | number) => void;
  required?: boolean;
  error?: string;
  options?: { label: string; value: string }[];
}

interface FormProps {
  fields: FormField[];
  onSubmit: (e: React.FormEvent) => void;
  submitLabel?: string;
  isLoading?: boolean;
  children?: ReactNode;
}

export function Form({
  fields,
  onSubmit,
  submitLabel = "Salvar",
  isLoading = false,
  children,
}: FormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {field.label}
            {field.required && <span className="text-red-500">*</span>}
          </label>

          {field.type === "select" ? (
            <select
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                field.error ? "border-red-500" : "border-gray-300"
              }`}
              required={field.required}
            >
              <option value="">Selecione {field.label.toLowerCase()}</option>
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : field.type === "textarea" ? (
            <textarea
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              placeholder={field.placeholder}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none ${
                field.error ? "border-red-500" : "border-gray-300"
              }`}
              rows={4}
              required={field.required}
            />
          ) : (
            <input
              type={field.type || "text"}
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              placeholder={field.placeholder}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                field.error ? "border-red-500" : "border-gray-300"
              }`}
              required={field.required}
            />
          )}

          {field.error && (
            <p className="text-red-500 text-sm mt-1">{field.error}</p>
          )}
        </div>
      ))}

      {children}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full hover:cursor-pointer bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Processando..." : submitLabel}
      </button>
    </form>
  );
}
