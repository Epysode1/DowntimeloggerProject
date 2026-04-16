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

export const DataProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Sample equipment
  const [equipment, setEquipment] = useState<Equipment[]>([
    { id: 1, name: "Haul Truck 1", type: "Truck", unit_number: 1 },
    { id: 2, name: "Excavator 2", type: "Excavator", unit_number: 1 },
    { id: 3, name: "Conveyor System", type: "Conveyor", unit_number: 1 },
    { id: 4, name: "Crusher", type: "Crusher", unit_number: 1 },
    { id: 5, name: "Drill Rig", type: "Drill", unit_number: 1 },
  ]);

  // Sample downtime logs
  const [downtimeLogs, setDowntimeLogs] = useState<DowntimeLog[]>([
    {
      id: 101,
      equipmentId: 1,
      start: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date(
        Date.now() - 12 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000,
      ).toISOString(),
      durationHours: 2,
      cause: "Mechanical",
      severity: "Critical",
      notes: "Engine failure",
    },
    {
      id: 102,
      equipmentId: 2,
      start: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date(
        Date.now() - 5 * 24 * 60 * 60 * 1000 + 1.5 * 60 * 60 * 1000,
      ).toISOString(),
      durationHours: 1.5,
      cause: "Electrical",
      severity: "Major",
      notes: "Hydraulic system issue",
    },
    {
      id: 103,
      equipmentId: 3,
      start: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date(
        Date.now() - 2 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000,
      ).toISOString(),
      durationHours: 3,
      cause: "Maintenance scheduled",
      severity: "Minor",
      notes: "Routine belt inspection",
    },
  ]);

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
