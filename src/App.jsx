import "./App.css";
import CertiqasLogin from "./compounents/Login";
import AddProperty from "./Pages/AddProperty";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MintedPropertiy from "./Pages/MintedPropertiy";
import BrokerManagement from "./Pages/BrokerManagement";
import ProtectedRoute from "./compounents/ProtectedRoute";
import NotFound from "./Pages/NotFound";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CertiqasLogin />} />
          <Route path="/AddProperty" element={<ProtectedRoute>  <AddProperty /> </ProtectedRoute>} />
          <Route path="/MintedPropertiy" element={<ProtectedRoute> <MintedPropertiy /> </ProtectedRoute>} />
          <Route path="/BrokerManagement" element={<ProtectedRoute>  <BrokerManagement /> </ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
