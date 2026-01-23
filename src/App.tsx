import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Approach from "./pages/Approach";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/approach" element={<Approach />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;

