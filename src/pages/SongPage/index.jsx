import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

// for songs that have (with Lil Baby). just want to trim to the name
function cleanTitle(title) {
  return title.replace(/\s*[([].*?[)\]]/g, "").trim();
}

// trim to the main artist only, i.e. Drake only
function mainArtist(artist) {
  return artist.split(/,|&/)[0].trim();
}

function SongPage({ albums, onToggleLike }) {
  const { id, songId } = useParams();
  const [song, setSong] = useState(null);
  const [lyrics, setLyrics] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lyricsError, setLyricsError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchSongAndLyrics() {
      setLoading(true);
      setLyrics("");
      setLyricsError(null);
      setError(null);

      try {
        // Get song details from iTunes
        const songResponse = await fetch(
          `https://itunes.apple.com/lookup?id=${songId}`,
        );
        if (!songResponse.ok) {
          throw new Error(`Song lookup failed (${songRes.status})`);
        }

        const songData = await songResponse.json();

        if (songData.results.length === 0) {
          throw new Error("Song not found");
        }

        const foundSong = songData.results[0];

        if (!ignore) setSong(foundSong);

        // get the lyrics for foundSong
        const artist = encodeURIComponent(mainArtist(foundSong.artistName))
        const title = encodeURIComponent(cleanTitle(foundSong.trackName))
        try {
          const lyricResponse = await fetch(
            `https://api.lyrics.ovh/v1/${artist}/${title}`,
          );
          if (!lyricResponse.ok) {
            throw new Error("No lyrics found for this song");
          }
          const lyricsData = await lyricResponse.json();
          if (!ignore) setLyrics(lyricsData.lyrics);
        } catch (err) {
          // a lyrics failure shouldn't hide the song details
          if (!ignore) setLyricsError(err.message);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchSongAndLyrics();
    return () => {
      ignore = true;
    };
  }, [songId]);

  return (
    <section className="content">
      <Link className="back-button" to={`/archive/album/${id}`}>
        ← Back to track list
      </Link>

      {loading && <p className="tracklist__status">Loading song...</p>}
      {error && (
        <p className="tracklist__status">Couldn't load song: {error}</p>
      )}

      {!loading && song && (
        <div className="song-page">
          <p className="eyebrow">{song.collectionName}</p>
          <h1>{song.trackName}</h1>
          <p className="artist__name">By {song.artistName}</p>

          {song.previewUrl && <audio controls src={song.previewUrl} />}

          <h2>Lyrics</h2>
          {lyricsError ? (
            <p className="tracklist__status">{lyricsError}</p>
          ) : (
            <p className="lyrics">{lyrics}</p>
          )}
        </div>
      )}
    </section>
  );
}

export default SongPage;
