import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import DataContext from "../DataContext";

const Dashboard: React.FC = () => {
  const ctx = useContext(DataContext);
  if (!ctx) return null;

  const { equipment, downtimeLogs } = ctx;
  const navigate = useNavigate();
  const now = new Date();

  // Filter logs for last 7 and 30 days
  const last7 = downtimeLogs.filter(
    (log) =>
      new Date(log.start) >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
  );
  const last30 = downtimeLogs.filter(
    (log) =>
      new Date(log.start) >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
  );

  const total7 = last7.reduce((sum, log) => sum + log.durationHours, 0);
  const total30 = last30.reduce((sum, log) => sum + log.durationHours, 0);

  // Top 3 problematic equipment
  const equipmentDowntime: Record<number, number> = {};
  downtimeLogs.forEach((log) => {
    equipmentDowntime[log.equipmentId] =
      (equipmentDowntime[log.equipmentId] || 0) + log.durationHours;
  });
  const topEquipment = Object.entries(equipmentDowntime)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // Most common cause
  const causeCount: Record<string, number> = {};
  downtimeLogs.forEach((log) => {
    causeCount[log.cause] = (causeCount[log.cause] || 0) + 1;
  });
  const mostCommonCause =
    Object.entries(causeCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  // Days since last critical downtime
  const criticalLogs = downtimeLogs.filter(
    (log) => log.severity === "Critical",
  );
  const lastCritical = criticalLogs.length
    ? Math.floor(
        (now.getTime() -
          new Date(criticalLogs[criticalLogs.length - 1].start).getTime()) /
          (1000 * 60 * 60 * 24),
      )
    : "No critical events";

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Downtime Dashboard</h2>

      <p className="mb-2">
        <strong>Total Downtime</strong>
      </p>
      <p>
        Last 7 Days:{" "}
        <span className="text-red-400">{total7.toFixed(1)} hrs</span>
      </p>
      <p>
        Last 30 Days:{" "}
        <span className="text-red-400">{total30.toFixed(1)} hrs</span>
      </p>

      <p className="mt-4">
        Days Since Last Critical Event:{" "}
        <span className="text-orange-400">{lastCritical}</span>
      </p>

      <h3 className="mt-4 font-semibold">Top Problematic Equipment</h3>
      <ul className="list-disc ml-6">
        {topEquipment.map(([eqId, hours], index) => (
          <li key={eqId}>
            #{index + 1} {equipment.find((eq) => eq.id === Number(eqId))?.name}:{" "}
            {hours.toFixed(1)} hrs
          </li>
        ))}
      </ul>

      <p className="mt-4">
        Most Common Cause:{" "}
        <span className="text-yellow-400">{mostCommonCause}</span>
      </p>

      {/* Admin Report Button */}
      <button
        onClick={() => navigate("/admin-report")}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Admin Report
      </button>
    </div>
  );
};

export default Dashboard;
