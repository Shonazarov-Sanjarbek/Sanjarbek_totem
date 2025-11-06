import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
// import Footer from "./components/Footer";
import Home from "./pages/home/Home";
import NotFound from "./pages/NotFound/NotFound";
import Nav from "./components/nav/Nav";
import Schot from "./pages/schot/Schot";
import Katalog from "./pages/katalog/Katalog";
import Advantages from "./pages/advantages/Advantages";
import WorkingProcedure from "./pages/WorkingProcedure/WorkingProcedure";
import Blog from "./pages/blog/Blog";
import About from "./pages/about/About";

function App() {
  return (
    <Router>
      <Navbar />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Расчет стоимости" element={<Schot />} />
        <Route path="/Каталог" element={<Katalog />} />
        <Route path="/Преимущества" element={<Advantages />} />
        <Route path="/Алгоритм работы" element={<WorkingProcedure />} />
        <Route path="/Блог" element={<Blog />} />
        <Route path="/Онас" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* <Footer /> */}
    </Router>
  );
}

export default App;
