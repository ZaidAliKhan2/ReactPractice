import MainPage from "./Pages/MainPage";
import LandingPage from "./Pages/LandingPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/game" element={<MainPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
