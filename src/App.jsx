import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Dashboard from "./page/Dashboard";
import Quotes from "./page/Quotes";
import TraderAccount from "./page/TraderAccount";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/quotes" element={<Quotes />} />
        <Route path="/trader/:id" element={<TraderAccount />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;