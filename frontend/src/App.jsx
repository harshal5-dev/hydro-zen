import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "@/components/layout/layout"
import Dashboard from "@/pages/Dashboard"
import Farms from "@/pages/Farms"
import FarmDetail from "@/pages/FarmDetail"
import Fields from "@/pages/Fields"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="farms" element={<Farms />} />
          <Route path="farms/:farmId" element={<FarmDetail />} />
          <Route path="fields" element={<Fields />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
