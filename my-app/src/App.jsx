import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/JobList";
import About from "./components/About";
import Contact from "./components/Contact";
import Jobs from "./components/Jobs";
import JobList from "./components/JobList";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/job" element={<Jobs />} />
        <Route path="/" element={<JobList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
