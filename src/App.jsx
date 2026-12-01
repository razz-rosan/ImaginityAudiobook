import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import MiniPlayer from './components/MiniPlayer';
import Home from './pages/Home';
import Chapters from './pages/Chapters';
import Player from './pages/Player';

export default function App() {
  return (
    <AudioPlayerProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chapters" element={<Chapters />} />
          <Route path="/player" element={<Player />} />
          <Route path="/player/:slug" element={<Player />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <MiniPlayer />
      </BrowserRouter>
    </AudioPlayerProvider>
  );
}
