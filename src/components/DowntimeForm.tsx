import React, { useState, useContext } from "react";
import DataContext from "../DataContext";

const DowntimeForm: React.FC = () => {
  const ctx = useContext(DataContext);
  if (!ctx) return null;

  const { equipment, addDowntime } = ctx;

  const [form, setForm] = useState({
    equipmentId: equipment[0]?.id || 0,
    start: "",
    end: "",
    cause: "",
    severity: "Minor",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const startDate = new Date(form.start);
    const endDate = new Date(form.end);
    const durationHours =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60);

    addDowntime({
      id: Date.now(),
      equipmentId: Number(form.equipmentId),
      start: form.start,
      end: form.end,
      durationHours,
      cause: form.cause,
      severity: form.severity as "Minor" | "Major" | "Critical",
      notes: form.notes,
    });

    setForm({ ...form, start: "", end: "", cause: "", notes: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 p-6 rounded-lg shadow-lg text-white max-w-md mx-auto space-y-4"
    >
      <h2 className="text-2xl font-bold">Downtime Logging Form</h2>

      {/* Equipment */}
      <div>
        <label className="block mb-1 font-medium">Equipment</label>
        <select
          name="equipmentId"
          value={form.equipmentId}
          onChange={handleChange}
          className="w-full p-2 rounded text-black"
        >
          {equipment.map((eq) => (
            <option key={eq.id} value={eq.id}>
              {eq.name}
            </option>
          ))}
        </select>
      </div>

      {/* Start & End Time */}
      <div>
        <label className="block mb-1 font-medium">Start Time</label>
        <input
          type="datetime-local"
          name="start"
          value={form.start}
          onChange={handleChange}
          className="w-full p-2 rounded text-black"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">End Time</label>
        <input
          type="datetime-local"
          name="end"
          value={form.end}
          onChange={handleChange}
          className="w-full p-2 rounded text-black"
        />
      </div>

      {/* Duration */}
      {form.start && form.end && (
        <p className="text-sm text-gray-300">
          Duration:{" "}
          {(
            (new Date(form.end).getTime() - new Date(form.start).getTime()) /
            (1000 * 60 * 60)
          ).toFixed(2)}{" "}
          Hours
        </p>
      )}

      {/* Cause */}
      <div>
        <label className="block mb-1 font-medium">Cause</label>
        <select
          name="cause"
          value={form.cause}
          onChange={handleChange}
          className="w-full p-2 rounded text-black"
        >
          <option value="">Select Cause</option>
          <option>Mechanical</option>
          <option>Electrical</option>
          <option>Operator error</option>
          <option>Maintenance scheduled</option>
          <option>Tire change</option>
          <option>Fueling</option>
          <option>Other</option>
        </select>
      </div>

      {/* Severity */}
      <div>
        <label className="block mb-1 font-medium">Severity</label>
        <div className="space-y-2">
          {["Minor", "Major", "Critical"].map((level) => (
            <label key={level} className="flex items-center gap-2">
              <input
                type="radio"
                name="severity"
                value={level}
                checked={form.severity === level}
                onChange={handleChange}
              />
              {level}
            </label>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block mb-1 font-medium">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          className="w-full p-2 rounded text-black"
          placeholder="Description / Notes..."
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold"
      >
        SUBMIT
      </button>
    </form>
  );
};

export default DowntimeForm;
