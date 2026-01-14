import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import Login from './pages/Login';
import Inventory from './pages/Inventory';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Inventory />
            </ProtectedRoute>
          }
        />
      </Routes>
            <ToastContainer position="top-right" theme="light" />
    </BrowserRouter>
  );
}

export default App;