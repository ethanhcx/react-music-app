import TrackList from "../TrackList";
import { useAlbums } from "../../context/AlbumsContext";

function Album({ album }) {
  const { toggleLike } = useAlbums();

  const searchTerm = encodeURIComponent(`Drake ${album.title}`)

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
        <p className="release__date">Released: {album.releaseDate}</p>
        <button 
          className={`like-button${album.liked ? ' is-liked' : ''}`}
          type="button"
          onClick={() => toggleLike(album.id)}
        >{album.liked ? '♥ Liked' : '♡ Like'}</button>
        <div className="listen-links">
          <a
            className="listen-button listen-button--spotify"
            href={`https://open.spotify.com/search/${searchTerm}`}
            target="_blank" 
            rel="noopener noreferrer"
          >Spotify ↗</a>
          <a
            className="listen-button listen-button--apple"
            href={`https://music.apple.com/search?term=${searchTerm}`}
            target="_blank" 
            rel="noopener noreferrer"
          >Apple Music ↗</a>
        </div>
      </div>
    </section>
    
    <TrackList album={album}/>
    </>
  )
}

export default Album;