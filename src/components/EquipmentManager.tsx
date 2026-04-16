import React, { useContext, useState } from "react";
import DataContext, { type Equipment } from "../DataContext";

const EquipmentManager: React.FC = () => {
  const ctx = useContext(DataContext);
  if (!ctx) return null;

  const { equipment, addEquipment } = ctx;

  const [form, setForm] = useState<Equipment>({
    id: Date.now(),
    name: "",
    type: "",
    unit_number: 1,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.type) return;

    addEquipment({
      ...form,
      id: Date.now(),
      unit_number: Number(form.unit_number),
    });
    setForm({ id: Date.now(), name: "", type: "", unit_number: 1 });
  };

  return (
    <div className="bg-gray-800 p-4 rounded mt-6">
      <h2 className="text-xl font-bold mb-4">Equipment Management</h2>

      {/* Add Equipment Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          name="name"
          placeholder="Equipment Name"
          value={form.name}
          onChange={handleChange}
          className="p-2 mr-2"
        />
        <input
          type="text"
          name="type"
          placeholder="Type"
          value={form.type}
          onChange={handleChange}
          className="p-2 mr-2"
        />
        <input
          type="number"
          name="unit_number"
          placeholder="Units"
          value={form.unit_number}
          onChange={handleChange}
          className="p-2 mr-2 w-20"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
        >
          Add
        </button>
      </form>

      {/* Equipment List */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-700">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Type</th>
            <th className="p-2 text-left">Units</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((eq) => (
            <tr key={eq.id} className="border-b border-gray-700">
              <td className="p-2">{eq.name}</td>
              <td className="p-2">{eq.type}</td>
              <td className="p-2">{eq.unit_number ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EquipmentManager;
