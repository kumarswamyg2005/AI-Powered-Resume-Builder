import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import HomePage from "./pages/HomePage";
import BuilderPage from "./pages/BuilderPage";
import TemplatesPage from "./pages/TemplatesPage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen relative z-10">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="bg-radial-gradient"></div>
          <div className="bg-noise"></div>
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              color: "#fff",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            },
          }}
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/builder/:templateId" element={<BuilderPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
