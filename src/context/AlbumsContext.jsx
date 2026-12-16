import { createContext, useContext, useState } from "react";
import { albums as initialAlbums } from "../data/albums";

const AlbumsContext = createContext(null);

// holds the albums and the like toggle so any component can use them
export function AlbumsProvider({ children }) {
  const [albums, setAlbums] = useState(initialAlbums);

  function toggleLike(albumId) {
    setAlbums((currentAlbums) =>
      currentAlbums.map((album) =>
        album.id === albumId
          ? { ...album, liked: !album.liked }
          : album
      )
    );
  }

  return (
    <AlbumsContext.Provider value={{ albums, toggleLike }}>
      {children}
    </AlbumsContext.Provider>
  );
}

export function useAlbums() {
  const context = useContext(AlbumsContext);
  if (!context) {
    throw new Error("useAlbums must be used inside an AlbumsProvider");
  }
  return context;
}
