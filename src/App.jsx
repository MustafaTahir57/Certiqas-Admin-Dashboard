import "./App.css";
import CertiqasLogin from "./compounents/Login";
import AddProperty from "./Pages/AddProperty";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MintedPropertiy from "./Pages/MintedPropertiy";
import PendingProperties from "./Pages/PendingProperties";
import BrokerManagement from "./Pages/BrokerManagement";
import ProtectedRoute from "./compounents/ProtectedRoute";
import NotFound from "./Pages/NotFound";
import { Toaster } from "react-hot-toast";
import AdminManagement from "./Pages/AdminManagement";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#191919',
            color: '#fff',
            border: '1px solid #2f2f2f',
            borderRadius: '8px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: '#05C168',
              secondary: '#191919',
            },
          },
          error: {
            iconTheme: {
              primary: '#AA2B2B',
              secondary: '#191919',
            },
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CertiqasLogin />} />
          <Route path="/AddProperty" element={<ProtectedRoute>  <AddProperty /> </ProtectedRoute>} />
          <Route path="/PendingVerification" element={<ProtectedRoute> <PendingProperties /> </ProtectedRoute>} />
          <Route path="/MintedPropertiy" element={<ProtectedRoute> <MintedPropertiy /> </ProtectedRoute>} />
          <Route path="/BrokerManagement" element={<ProtectedRoute>  <BrokerManagement /> </ProtectedRoute>} />
          <Route path="/AdminManagement" element={<ProtectedRoute>  <AdminManagement /> </ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
