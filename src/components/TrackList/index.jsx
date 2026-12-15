import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


// function formats time from milliseconds into minutes for the track time
function formatTime(ms) {
    const totalSeconds = Math.round(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)

    // padStart gives the song time two digits for the seconds, e.g. 3:05 instead of 3:5
    // String the number since padStart only works with strings
    const seconds = String(totalSeconds % 60).padStart(2, '0')
    return `${minutes}:${seconds}`
}

function TrackList({ album }) {
    const [songs, setSongs] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        // stops updating state if the user leaves the page mid-fetch
        let ignore = false

        async function fetchSongs() {
            setLoading(true)
            setError(null)

            try {
                // Step 1: get the albums iTunes id
                // use the one saved in albums.js if it is there, otherwise search for it
                let collectionId = album.itunesId
                
                if (!collectionId) {
                    const term = encodeURIComponent(`Drake ${album.title}`) // stops the string from being read as part of the URL structure
                    const searchResponse = await fetch(
                        `https://itunes.apple.com/search?term=${term}&entity=album&limit=1`)
                    if (!searchResponse.ok) throw new Error(`Search failed (${searchResponse.status})`)
                    const searchData = await searchResponse.json()

                    if (searchData.results.length === 0) {
                        throw new Error("Album not found on iTunes")
                    }
                    collectionId = searchData.results[0].collectionId
                }

                // Step 2: look up that album's songs
                const response = await fetch(
                    `https://itunes.apple.com/lookup?id=${collectionId}&entity=song`)

                if (!response.ok) throw new Error(`Lookup failed (${response.status})`)
                const data = await response.json()
                const tracks = data.results.filter((e) => e.wrapperType === 'track')

                if (!ignore) {
                    setSongs(tracks)
                }
            } catch (err) {
                if (!ignore) {
                    setError(err instanceof Error ? err.message : String(err))
                }
            } finally {
                if (!ignore) setLoading(false)
            }
        }

        fetchSongs()

        return () => {
            ignore = true
        }
    }, [album.id, album.title, album.itunesId])

    if (loading) return <p className="tracklist__status">Loading Songs...</p>
    if (error) return <p className="tracklist__status">Couldn't load songs: {error}</p>

    if (songs.length === 0) return <p className="tracklist__status">No songs found for this album.</p>

    return (
        <section className="tracklist">
            <h2>Tracklist: {songs.length} songs</h2>
            <ol className="tracklist__list">
                {songs.map((song) => (
                    <li key={song.trackId} className="tracklist__item">
                        <Link className="song-name" to={`/archive/album/${album.id}/song/${song.trackId}`}>
                            <span className="tracklist__name">{song.trackName}</span>
                        </Link>
                        <span className="tracklist__time">{formatTime(song.trackTimeMillis)}</span>
                    </li>
                ))}
            </ol>
        </section>
    )
}

export default TrackList