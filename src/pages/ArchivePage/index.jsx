import AlbumList from "../../components/AlbumList";
import { useAlbums } from "../../context/AlbumsContext";

function ArchivePage({ title = "All Albums" }) {
  const { albums } = useAlbums();
  return (
    <section className="content archive-page">
      <br />
      <p className="eyebrow">Music archive</p>
      <h1>The Archives</h1>
      <AlbumList albums={albums} title={title}/>
    </section>
  );
}

export default ArchivePage;
