import ArtistProfile from "../../components/ArtistProfile"
import AlbumList from "../../components/AlbumList"
import { useAlbums } from "../../context/AlbumsContext"

function HomePage() {
  const { albums } = useAlbums()
  return (
    <div id="top" className="content">
      <ArtistProfile />
      <AlbumList albums={albums.slice(0, 5)} />
    </div>
  )
}

export default HomePage;
