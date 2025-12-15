// src/App.tsx
import "./index.css";
import { useState } from "react";
import { DashboardTemplate } from "./components/templates/DashboardTemplate.tsx";
import { UserForm } from "./components/organisms/UserForm.tsx";
import { UserCard } from "./components/molecules/UserCard.tsx";
export default function App() {
  const [users, setUsers] = useState<any[]>([]);

  const addUser = (user: any) => setUsers([...users, user]);
  const deleteUser = (id: number) => setUsers(users.filter((u) => u.id !== id));

  return (
    <DashboardTemplate
      sidebar={<UserForm onAddUser={addUser} />}
      content={
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Team Members ({users.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {users.map((u) => (
              <UserCard key={u.id} user={u} onDelete={deleteUser} />
            ))}
            {users.length === 0 && (
              <p className="text-gray-400">No members registered yet.</p>
            )}
          </div>
        </div>
      }
    />
  );
}
