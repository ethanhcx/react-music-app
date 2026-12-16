import Nav from "./Nav"
import ArchivePage  from "./pages/ArchivePage"
import HomePage from "./pages/HomePage";
import AlbumPage from "./pages/AlbumPage"
import SongPage from "./pages/SongPage";
import LikedPage from "./pages/LikedPage";
import './App.css';
import { Routes, Route } from "react-router-dom"



function App() {
  return (
    <main className="app-shell">
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/archive/liked" element={<LikedPage />}/>
        <Route path="/archive/album/:id" element={<AlbumPage />} />
        <Route path="/archive/album/:id/song/:songId" element={<SongPage />} />
      </Routes>
      <footer className="footer">
        <span>SIDE A — ARTIST ARCHIVE</span>
        <span>Built one component at a time.</span>
      </footer>
    </main>
  );
}

export default App;
