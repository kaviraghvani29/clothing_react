import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./Component/Pages/Navbar";
import Navbar2 from "./Component/Pages/Navbar2";
import Home from "./Component/Pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Navbar2 />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
