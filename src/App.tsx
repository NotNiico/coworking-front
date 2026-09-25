import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Explore from "./pages/Explore";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Explore />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
