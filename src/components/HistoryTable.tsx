import React, { useContext, useState } from "react";
import DataContext from "../DataContext";

const HistoryTable: React.FC = () => {
  const ctx = useContext(DataContext);
  if (!ctx) return null;

  const { equipment, downtimeLogs } = ctx;

  const [filters, setFilters] = useState({
    equipmentId: "",
    cause: "",
    severity: "",
    startDate: "",
    endDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredLogs = downtimeLogs.filter((log) => {
    const matchesEquipment = filters.equipmentId
      ? log.equipmentId === Number(filters.equipmentId)
      : true;
    const matchesCause = filters.cause ? log.cause === filters.cause : true;
    const matchesSeverity = filters.severity
      ? log.severity === filters.severity
      : true;
    const matchesDate =
      (!filters.startDate ||
        new Date(log.start) >= new Date(filters.startDate)) &&
      (!filters.endDate || new Date(log.end) <= new Date(filters.endDate));

    return matchesEquipment && matchesCause && matchesSeverity && matchesDate;
  });

  return (
    <div className="bg-gray-800 p-4 rounded">
      <h2 className="text-xl font-bold mb-4">Downtime History</h2>

      {/* Filters */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <select
          name="equipmentId"
          value={filters.equipmentId}
          onChange={handleChange}
          className="p-2"
        >
          <option value="">All Equipment</option>
          {equipment.map((eq) => (
            <option key={eq.id} value={eq.id}>
              {eq.name}
            </option>
          ))}
        </select>

        <select
          name="cause"
          value={filters.cause}
          onChange={handleChange}
          className="p-2"
        >
          <option value="">All Causes</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Electrical">Electrical</option>
          <option value="Operator error">Operator error</option>
          <option value="Maintenance scheduled">Maintenance scheduled</option>
          <option value="Tire change">Tire change</option>
          <option value="Fueling">Fueling</option>
          <option value="Other">Other</option>
        </select>

        {/* Severity filter */}
        <select
          name="severity"
          value={filters.severity}
          onChange={handleChange}
          className="p-2"
        >
          <option value="">All Severity</option>
          <option value="Minor">Minor</option>
          <option value="Major">Major</option>
          <option value="Critical">Critical</option>
        </select>

        <input
          type="date"
          name="startDate"
          value={filters.startDate}
          onChange={handleChange}
          className="p-2"
        />
        <input
          type="date"
          name="endDate"
          value={filters.endDate}
          onChange={handleChange}
          className="p-2"
        />
      </div>

      {/* Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-700">
            <th className="p-2 text-left">Equipment</th>
            <th className="p-2 text-left">Start</th>
            <th className="p-2 text-left">End</th>
            <th className="p-2 text-left">Duration (hrs)</th>
            <th className="p-2 text-left">Cause</th>
            <th className="p-2 text-left">Severity</th>
            <th className="p-2 text-left">Notes</th>
          </tr>
        </thead>
        <tbody>
          {filteredLogs
            .sort(
              (a, b) =>
                new Date(b.start).getTime() - new Date(a.start).getTime(),
            )
            .map((log) => {
              // Conditional severity styling
              let severityClass = "";
              if (log.severity === "Minor")
                severityClass = "bg-green-200 text-green-900";
              if (log.severity === "Major")
                severityClass = "bg-orange-200 text-orange-900";
              if (log.severity === "Critical")
                severityClass = "bg-red-200 text-red-900";

              // Clean notes
              const cleanNotes = log.notes
                ? log.notes.includes("Auto-generated")
                  ? "Test log"
                  : log.notes.charAt(0).toUpperCase() + log.notes.slice(1)
                : "-";

              return (
                <tr key={log.id} className="border-b border-gray-700">
                  <td className="p-2">
                    {equipment.find((eq) => eq.id === log.equipmentId)?.name}
                  </td>
                  <td className="p-2">
                    {new Date(log.start).toLocaleString()}
                  </td>
                  <td className="p-2">{new Date(log.end).toLocaleString()}</td>
                  <td className="p-2">{log.durationHours.toFixed(1)}</td>
                  <td className="p-2">{log.cause}</td>
                  <td className={`p-2 font-bold ${severityClass}`}>
                    {log.severity}
                  </td>
                  <td className="p-2">{cleanNotes}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default HistoryTable;
