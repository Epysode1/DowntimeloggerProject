import React, { useContext } from "react";
import DataContext from "../DataContext";

const AdminReport: React.FC = () => {
  const ctx = useContext(DataContext);
  if (!ctx) return null;

  const { equipment, downtimeLogs } = ctx;
  const now = new Date();

  // Last 30 days logs
  const last30 = downtimeLogs.filter(
    (log) =>
      new Date(log.start) >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
  );

  const availabilityData = equipment.map((eq) => {
    const available = 12 * 30 * (eq.unit_number ?? 1); // 12-hour/day baseline
    const downtime = last30
      .filter((log) => log.equipmentId === eq.id)
      .reduce((sum, log) => sum + log.durationHours, 0);
    const uptimePercent = ((available - downtime) / available) * 100;
    return { name: eq.name, uptime: Number(uptimePercent.toFixed(1)) };
  });

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Admin Report</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-700">
            <th className="p-2 text-left">Device</th>
            <th className="p-2 text-left">Availability %</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Notes</th>
          </tr>
        </thead>
        <tbody>
          {availabilityData.map((eq) => {
            // Clean notes: show "-" since AdminReport is about stats, not logs
            const cleanNotes = "-";

            return (
              <tr key={eq.name} className="border-b border-gray-700">
                <td className="p-2">{eq.name}</td>
                <td className="p-2">{eq.uptime.toFixed(1)}%</td>
                <td
                  className={`p-2 font-bold ${
                    eq.uptime >= 95
                      ? "text-green-500"
                      : eq.uptime >= 80
                        ? "text-orange-500"
                        : "text-red-500"
                  }`}
                >
                  {eq.uptime >= 95
                    ? "Available"
                    : eq.uptime >= 80
                      ? "Partially Available"
                      : "Unavailable"}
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

export default AdminReport;
