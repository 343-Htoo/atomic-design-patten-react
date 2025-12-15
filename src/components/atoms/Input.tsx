// src/components/atoms/Input.tsx
interface InputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  type?: string;
  error?: boolean;
}

export const Input = ({ value, onChange, placeholder, type = "text", error }: InputProps) => (
  <input
    type={type}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    className={`w-full px-4 py-2 border rounded-lg outline-none transition-all ${
      error ? "border-red-500 ring-1 ring-red-500" : "border-gray-300 focus:ring-2 focus:ring-indigo-500"
    }`}
  />
);