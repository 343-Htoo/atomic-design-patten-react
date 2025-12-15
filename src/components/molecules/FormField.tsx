// src/components/molecules/FormField.tsx
import { Input } from "../atoms/Input.tsx";

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  error?: string;
  type?: string;
}

export const FormField = ({ label, value, onChange, placeholder, error, type }: FormFieldProps) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-sm font-bold text-gray-700">{label}</label>
    <Input value={value} onChange={onChange} placeholder={placeholder} error={!!error} type={type} />
    {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
  </div>
);