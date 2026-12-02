import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import MyPlants from "./pages/MyPlants";
import PlantCheck from "./pages/PlantCheck";
import PeopleManagement from "./pages/PeopleManagement";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/my-plants" element={<MyPlants />} />

          <Route path="/plant-check" element={<PlantCheck />} />

          <Route path="/people" element={<PeopleManagement />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;