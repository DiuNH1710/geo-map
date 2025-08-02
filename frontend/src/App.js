// src/App.js
import { BrowserRouter, Route, Routes } from "react-router-dom";
import BubbleMap from "./scenes/BubbleMap";
import Mapver2 from "./scenes/Mapver2";

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/bubbles" element={<BubbleMap />} />
          <Route path="/dotsmap" element={<Mapver2 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
