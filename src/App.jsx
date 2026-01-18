import { Routes, Route } from 'react-router-dom';
import EpicJackpotLanding from './pages/EpicJackpotLanding';
import CarouselPage from './pages/CarouselPage';
import './App.css';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<EpicJackpotLanding />} />
        <Route path="/carousel" element={<CarouselPage />} />
      </Routes>
    </div>
  );
}

export default App;
