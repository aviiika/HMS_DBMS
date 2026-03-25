import { Routes, Route } from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Patients from "./pages/Patients"
import Doctors from "./pages/Doctors"
import Appointments from "./pages/Appointments"
import Pharmacy from "./pages/Pharmacy"
import Billing from "./pages/Billing"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/patients" element={<Patients />} />
      <Route path="/doctors" element={<Doctors />} />
      <Route path="/appointments" element={<Appointments />} />
      <Route path="/pharmacy" element={<Pharmacy />} />
      <Route path="/billing" element={<Billing />} />
    </Routes>
  )
}

export default App