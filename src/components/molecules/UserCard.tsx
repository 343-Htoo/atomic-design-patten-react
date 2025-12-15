// src/components/molecules/UserCard.tsx
import { StatusBadge } from "../atoms/StatusBadge.tsx";

export const UserCard = ({ user, onDelete }: { user: any; onDelete: (id: number) => void }) => (
  <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm flex justify-between items-center hover:shadow-md transition-shadow">
    <div className="space-y-1">
      <h4 className="font-bold text-gray-900">{user.name}</h4>
      <p className="text-xs text-gray-500">{user.email} | {user.phone}</p>
      <StatusBadge status={user.status} />
    </div>
    <button onClick={() => onDelete(user.id)} className="text-red-400 hover:text-red-600 text-sm font-semibold p-2">
      Delete
    </button>
  </div>
);