//rfce, rfc, rafce, rafc
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./screen/Home";
import About from "./screen/About";
import Contact from "./screen/Contact";
import Gallery from "./screen/Gallery";
import Register from "./screen/register";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sau/iot/gallery" element={<Gallery />} />
          <Route path="/user/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
