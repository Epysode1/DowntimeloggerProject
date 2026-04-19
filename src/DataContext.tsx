import React, { createContext, useState, type ReactNode } from "react";

export interface Equipment {
  id: number;
  name: string;
  type: string;
  unit_number?: number;
}

export interface DowntimeLog {
  id: number;
  equipmentId: number;
  start: string;
  end: string;
  durationHours: number;
  cause: string;
  severity: "Minor" | "Major" | "Critical";
  notes?: string;
}

interface DataContextType {
  equipment: Equipment[];
  downtimeLogs: DowntimeLog[];
  addEquipment: (eq: Equipment) => void;
  addDowntime: (log: DowntimeLog) => void;
}

const DataContext = createContext<DataContextType | null>(null);

// Randomized notes by severity
const notesBySeverity: Record<DowntimeLog["severity"], string[]> = {
  Minor: [
    "Routine check",
    "Short delay",
    "Minor adjustment",
    "Inspection required",
  ],
  Major: [
    "System malfunction",
    "Operator error",
    "Extended repair needed",
    "Component replacement",
  ],
  Critical: [
    "Critical failure",
    "Emergency shutdown",
    "Severe breakdown",
    "Urgent intervention",
  ],
};

// Generate random downtime logs with randomized notes
function generateRandomLogs(equipment: Equipment[]): DowntimeLog[] {
  const causes = [
    "Mechanical",
    "Electrical",
    "Operator error",
    "Maintenance scheduled",
    "Fueling",
    "Other",
  ];
  const severities: DowntimeLog["severity"][] = ["Minor", "Major", "Critical"];

  return Array.from({ length: 8 }).map((_, i) => {
    const eq = equipment[Math.floor(Math.random() * equipment.length)];
    const start = new Date(
      Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000, // within last 15 days
    );
    const duration = (2 + Math.random() * 10) * 60 * 60 * 1000; // 2–12 hours
    const end = new Date(start.getTime() + duration);

    const severity = severities[Math.floor(Math.random() * severities.length)];
    const randomNotes =
      notesBySeverity[severity][
        Math.floor(Math.random() * notesBySeverity[severity].length)
      ];

    return {
      id: 300 + i,
      equipmentId: eq.id,
      start: start.toISOString(),
      end: end.toISOString(),
      durationHours: duration / (1000 * 60 * 60),
      cause: causes[Math.floor(Math.random() * causes.length)],
      severity,
      notes: randomNotes,
    };
  });
}

export const DataProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [equipment, setEquipment] = useState<Equipment[]>([
    { id: 1, name: "Haul Truck 1", type: "Truck", unit_number: 1 },
    { id: 2, name: "Excavator 2", type: "Excavator", unit_number: 1 },
    { id: 3, name: "Conveyor System", type: "Conveyor", unit_number: 1 },
    { id: 4, name: "Crusher", type: "Crusher", unit_number: 1 },
    { id: 5, name: "Drill Rig", type: "Drill", unit_number: 1 },
  ]);

  // Generate random downtime logs each time
  const [downtimeLogs, setDowntimeLogs] = useState<DowntimeLog[]>(
    generateRandomLogs(equipment),
  );

  const addEquipment = (eq: Equipment) => {
    setEquipment((prev) => [...prev, eq]);
  };

  const addDowntime = (log: DowntimeLog) => {
    setDowntimeLogs((prev) => [...prev, log]);
  };

  return (
    <DataContext.Provider
      value={{ equipment, downtimeLogs, addEquipment, addDowntime }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;
