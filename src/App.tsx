import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { AuthProvider } from "./context/AuthProvider";
import Explore from "./pages/Explore";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import SpaceDetail from "./pages/SpaceDetail";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Explore />} />
            <Route path="/spaces/:id" element={<SpaceDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
