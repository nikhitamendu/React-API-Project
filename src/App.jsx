import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Categories from "./components/Categories";
import Brands from "./components/Brands";
import Cosmetics from "./components/Cosmetics";
import Final from "./components/Final";
function App() {
  return (
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/cosmetics" element={<Cosmetics />} />
          <Route path="/final" element={<Final />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
