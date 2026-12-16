import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/navigation/Navbar";
import Footer from "./components/layout/Footer";
import ResumeModal from "./components/interactive/ResumeModal";
import HomePage from "./pages/HomePage";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/pages.css";

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = () => setResumeOpen(true);

  return (
    <BrowserRouter>
      <Navbar onOpenResume={openResume} />

      <Routes>
        <Route
          path="/experience"
          element={
            <HomePage
              onOpenResume={openResume}
              initialSection="experience"
            />
          }
        />
        <Route
          path="/projects"
          element={
            <HomePage
              onOpenResume={openResume}
              initialSection="projects"
            />
          }
        />
        <Route
          path="/about"
          element={
            <HomePage
              onOpenResume={openResume}
              initialSection="about"
            />
          }
        />
        <Route
          path="*"
          element={<HomePage onOpenResume={openResume} />}
        />
      </Routes>

      <Footer onOpenResume={openResume} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </BrowserRouter>
  );
}
