import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Upload from './pages/Upload.jsx';
import Gallery from './pages/Gallery.jsx';

export default function App() {
  return (
    <div className="shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Upload />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
      <footer className="foot">
        <span>Darkroom — a photo journal</span>
        <span>Every print, pinned.</span>
      </footer>
    </div>
  );
}
