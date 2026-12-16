import TrackList from "../TrackList";
import { useAlbums } from "../../context/AlbumsContext";

function Album({ album }) {
  const { toggleLike } = useAlbums();

  return (
    <>
    <section className="album-single">
      <img className="album-single__cover"
      src={album.coverUrl}  
      alt={`${album.title} album cover`}
      />

      <div className="album-single__details">
        <p className="eyebrow">Album</p>
        <h1>{album.title}</h1>
        <p>Released: {album.releaseDate}</p>
        <button 
          className={`like-button${album.liked ? ' is-liked' : ''}`}
          type="button"
          onClick={() => toggleLike(album.id)}
        >{album.liked ? '♥ Liked' : '♡ Like'}</button>
      </div>
    </section>
    
    <TrackList album={album}/>
    </>
  )
}

export default Album;