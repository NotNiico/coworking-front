import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { AuthProvider } from "./context/AuthProvider";
import Checkout from "./pages/Checkout";
import ConfirmEmail from "./pages/ConfirmEmail";
import Explore from "./pages/Explore";
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import MyReservations from "./pages/MyReservations";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Reservation from "./pages/Reservation";
import ResetPassword from "./pages/ResetPassword";
import SpaceCatalog from "./pages/SpaceCatalog";
import SpaceDetail from "./pages/SpaceDetail";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Explore />} />
            <Route path="/espacios" element={<SpaceCatalog />} />
            <Route path="/spaces/:id" element={<SpaceDetail />} />
            <Route path="/mis-reservas" element={<MyReservations />} />
            <Route path="/perfil" element={<Profile />} />
            <Route path="/reservas/:id" element={<Reservation />} />
            <Route path="/reservas/:id/pago" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/olvide-mi-contrasena" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/confirm-email" element={<ConfirmEmail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
