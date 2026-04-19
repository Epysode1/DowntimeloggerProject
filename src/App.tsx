import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DowntimeForm from "./components/DowntimeForm";
import Dashboard from "./components/Dashboard";
import Charts from "./components/Charts";
import EquipmentManager from "./components/EquipmentManager";
import HistoryTable from "./components/HistoryTable";
import "./App.css";
import AdminReport from "./components/admin-report";

function App() {
  return (
    <Router>
      <div className="bg-gray-900 text-white min-h-screen p-6">
        <h1 className="text-3xl font-bold mb-6">Downtime Logger</h1>

        <Routes>
          {/* Main dashboard route */}
          <Route
            path="/"
            element={
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <HistoryTable />
                  <DowntimeForm />
                  <EquipmentManager />
                  <Dashboard />
                </div>
                <Charts />
              </>
            }
          />

          {/* Admin report route */}
          <Route path="/admin-report" element={<AdminReport />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
