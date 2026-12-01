import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home/Home.jsx";
import { Gallery } from "./pages/Gallery/Gallery.jsx";
import { Admin } from "./pages/Admin/Admin.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
