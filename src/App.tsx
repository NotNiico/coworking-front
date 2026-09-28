import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Explore from "./pages/Explore";
import NotFound from "./pages/NotFound";
import SpaceDetail from "./pages/SpaceDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Explore />} />
          <Route path="/spaces/:id" element={<SpaceDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
