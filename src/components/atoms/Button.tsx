// src/components/atoms/Button.tsx
interface ButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "danger";
}

export const Button = ({ label, onClick, type = "button", variant = "primary" }: ButtonProps) => {
  const bgClass = variant === "primary" ? "bg-indigo-600 hover:bg-indigo-700" : "bg-red-500 hover:bg-red-600";
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full px-4 py-2 ${bgClass} text-white font-semibold rounded-lg transition-all active:scale-95 shadow-md`}
    >
      {label}
    </button>
  );
};