import { Link } from "react-router-dom";
import { useAlbums } from "./context/AlbumsContext";

function Nav() {
  const { albums } = useAlbums();
  const likedCount = albums.filter((album) => album.liked).length;

  return (
    <nav className="topbar">
      <div className="wordmark">
        <Link to="/">SIDE A</Link>
        <Link to="/archive"><span> / MUSIC ARCHIVE</span></Link>
        <Link to="/archive/liked"><span> / LIKED ({likedCount})</span></Link>
      </div>

      <span className="topbar-note">A collection in progress</span>
    </nav>
  );
}

export default Nav;
