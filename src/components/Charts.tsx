import React, { useContext } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import DataContext from "../DataContext";

const Charts: React.FC = () => {
  const ctx = useContext(DataContext);
  if (!ctx) return null;

  const { equipment, downtimeLogs } = ctx;
  const now = new Date();

  // Last 30 days logs
  const last30 = downtimeLogs.filter(
    (log) =>
      new Date(log.start) >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
  );

  // Bar chart: downtime by equipment
  const downtimeByEquipment = equipment.map((eq) => {
    const total = last30
      .filter((log) => log.equipmentId === eq.id)
      .reduce((sum, log) => sum + log.durationHours, 0);
    return { name: eq.name, hours: total };
  });

  // Pie chart: downtime by cause
  const causeMap: Record<string, number> = {};
  downtimeLogs.forEach((log) => {
    causeMap[log.cause] = (causeMap[log.cause] || 0) + log.durationHours;
  });
  const downtimeByCause = Object.entries(causeMap).map(([cause, hours]) => ({
    name: cause,
    value: hours,
  }));

  // Line chart: downtime trend (daily)
  const trendMap: Record<string, number> = {};
  last30.forEach((log) => {
    const day = new Date(log.start).toLocaleDateString();
    trendMap[day] = (trendMap[day] || 0) + log.durationHours;
  });
  const downtimeTrend = Object.entries(trendMap).map(([day, hours]) => ({
    day,
    hours,
  }));

  // Availability chart: uptime %
  const availabilityData = equipment.map((eq) => {
    const available = 24 * 30 * (eq.unit_number ?? 1);
    const downtime = last30
      .filter((log) => log.equipmentId === eq.id)
      .reduce((sum, log) => sum + log.durationHours, 0);
    const uptimePercent = ((available - downtime) / available) * 100;
    return { name: eq.name, uptime: uptimePercent };
  });

  return (
    <div className="bg-gray-800 p-6 rounded-lg mt-6">
      <h2 className="text-xl font-bold mb-4">Charts</h2>

      {/* Bar Chart */}
      <h3 className="mb-2">Downtime by Equipment (30 days)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={downtimeByEquipment}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="hours" fill="#ff4d4d" />
        </BarChart>
      </ResponsiveContainer>

      {/* Pie Chart */}
      <h3 className="mt-6 mb-2">Downtime by Cause (All Time)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={downtimeByCause}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#ffcc00"
            label
          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      {/* Line Chart */}
      <h3 className="mt-6 mb-2">Downtime Trend (Last 30 Days)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={downtimeTrend}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="hours" stroke="#00ffcc" />
        </LineChart>
      </ResponsiveContainer>

      {/* Availability Chart */}
      <h3 className="mt-6 mb-2">Equipment Availability % (Last 30 Days)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={availabilityData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" domain={[0, 100]} />
          <YAxis type="category" dataKey="name" />
          <Tooltip />
          <Legend />
          <Bar dataKey="uptime" fill="#00cc66" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Charts;
