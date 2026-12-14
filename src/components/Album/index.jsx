import TrackList from "../TrackList";

function Album({ album, onToggleLike }) {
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
          onClick={() => onToggleLike(album.id)}
        >{album.liked ? '♥ Liked' : '♡ Like'}</button>
      </div>
    </section>
    
    <TrackList album={album}/>
    </>
  )
}

export default Album;