// src/components/organisms/UserForm.tsx
import { useState } from "react";
import { FormField } from "../molecules/FormField.tsx";
import { Button } from "../atoms/Button.tsx";

export const UserForm = ({ onAddUser }: { onAddUser: (user: any) => void }) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", status: "active" });
  const [errors, setErrors] = useState<any>({});

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let errs: any = {};
    if (!formData.name) errs.name = "Name required";
    if (!formData.email.includes("@")) errs.email = "Invalid email";
    if (formData.phone.length < 8) errs.phone = "Invalid phone";
    
    if (Object.keys(errs).length > 0) return setErrors(errs);

    onAddUser({ ...formData, id: Date.now() });
    setFormData({ name: "", email: "", phone: "", status: "active" });
    setErrors({});
  };

  return (
    <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl shadow-xl border border-gray-50 space-y-4">
      <h2 className="text-xl font-black text-gray-800 mb-4">Add New Member</h2>
      <FormField label="Full Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} placeholder="John Doe" error={errors.name} />
      <FormField label="Email Address" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} placeholder="john@example.com" error={errors.email} />
      <FormField label="Phone Number" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} placeholder="0912345678" error={errors.phone} />
      
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-bold text-gray-700">Status</label>
        <select 
          className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value})}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <Button label="Register Member" type="submit" />
    </form>
  );
};