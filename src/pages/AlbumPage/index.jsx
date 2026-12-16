import { useParams, Link } from 'react-router-dom';
import Album from '../../components/Album';
import { useAlbums } from '../../context/AlbumsContext';

function AlbumPage() {
  const { albums } = useAlbums()

  // useParams gives us the :id from the URL, always as a string
  const { id } = useParams()
  
  // album ids are numbers, so convert before comparing
  const album = albums.find((a) => a.id === Number(id))

  if (!album) {
    return (
      <section className='content'>
        <p>Album not found.</p>
        <Link className="back-button" to="/archive">← Back to the archive</Link>
      </section>
    )
  }

  return (
    <section className='content'>
      <Link className="back-button" to="/archive">← Back to the archive</Link>
      <Album album={album} />
    </section>
  )
}

export default AlbumPage;