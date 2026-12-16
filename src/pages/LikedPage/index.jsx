import { Link } from "react-router-dom";
import AlbumList from "../../components/AlbumList";
import { useAlbums } from "../../context/AlbumsContext";

function LikedPage() {
    const { albums } = useAlbums()

    // keep the albums the user has liked
    const likedAlbums = albums.filter((album) => album.liked)

    return (
        <section className="content liked-page">
            <br />
            <p className="eyebrow">Your Collection</p>
            <h1>Liked Albums</h1>
            
            {likedAlbums.length === 0 ? (
                <div className="empty-state">
                    <p>You haven't liked any albums yet.</p>
                    <Link className="back-button" to="/archive">Browse the archive</Link>
                </div>
            ) : (
                <AlbumList 
                    albums={likedAlbums}
                    title={`${likedAlbums.length} liked`}
                />
            )}
        </section>
    )
}

export default LikedPage