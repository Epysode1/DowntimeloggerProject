import DowntimeForm from "./components/DowntimeForm";
import Dashboard from "./components/Dashboard";
import Charts from "./components/Charts";
import EquipmentManager from "./components/EquipmentManager";
import HistoryTable from "./components/HistoryTable";
import "./App.css";

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">Downtime Logger</h1>

      {/* Layout: Form on left, Dashboard + Charts on right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DowntimeForm />
        <Dashboard />
      </div>

      <Charts />
      <EquipmentManager />
      <HistoryTable />
    </div>
  );
}

export default App;
