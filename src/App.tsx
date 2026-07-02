import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CancelSubscription from "./pages/CancelSubscription";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/cancelar-inscricao"
          element={<CancelSubscription />}
        />
      </Routes>
    </BrowserRouter>
  );
}