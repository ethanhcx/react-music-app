# Side A — Music Archive

A React music app built from the Intro to React exercise. It showcases Drake's albums. You can browse the full archive, open an album to see its tracklist, open a song to see its lyrics and play a 30-second preview, and like albums to collect them on their own page.

**Live site:** [allondrake.onrender.com](https://allondrake.onrender.com)

## Run locally

```sh
npm install
npm run dev
```

## Features

- **Home**: the artist profile and the top five albums.
- **Archive**: every album, each with a like button.
- **Album page**: the album's details and its full tracklist, with song lengths, fetched from the iTunes API.
- **Song page**: the song's details, a 30-second audio preview and its lyrics, split into verses.
- **Liked albums**: every album you've liked. The nav link shows how many you've liked.

## Pages and routes

| Route | Page | Shows |
| --- | --- | --- |
| `/` | `HomePage` | The artist profile and top albums |
| `/archive` | `ArchivePage` | All albums |
| `/archive/liked` | `LikedPage` | Liked albums, or a message if there are none yet |
| `/archive/album/:id` | `AlbumPage` | One album and its tracklist |
| `/archive/album/:id/song/:songId` | `SongPage` | One song's preview and lyrics |

## Data and APIs

- **Albums** are hard-coded in `src/data/albums.js` (title, release year, cover image and liked status).
- **Tracklists** come from the [iTunes Search API](https://performance-partners.apple.com/search-api), which needs no API key. The app searches for the album by title, then looks up its songs. You can add an optional `itunesId` to an album in `albums.js` to skip the search and make sure the right edition is used.
- **Song details and previews** also come from the iTunes API, looked up by the song's `trackId`.
- **Lyrics** come from [Lyrics.ovh](https://lyrics.ovh), which also needs no key. Before searching, the app removes featured artists, such as "(with Lil Baby)", from song titles. Lyrics.ovh doesn't have every song, so some songs show "No lyrics found".

## State

The album list and the like toggle live in a React context (`src/context/AlbumsContext.jsx`), so `Nav`, the pages and the album cards can all use them without passing props down. Components read it with the `useAlbums()` hook.

Likes are only stored in memory, so refreshing the page clears them.

## Project structure

```
src/
├── main.jsx                 Mounts the app inside BrowserRouter and AlbumsProvider
├── App.jsx                  Nav, routes and footer
├── Nav.jsx                  Top navigation with the liked count
├── App.css                  All app styles
├── context/
│   └── AlbumsContext.jsx    Album state, toggleLike and the useAlbums hook
├── data/
│   └── albums.js            Hard-coded album data
├── components/              One folder per component, each with an index.jsx
│   ├── Album/               Album details and like button
│   ├── AlbumCard/           Album tile linking to its album page
│   ├── AlbumList/           Grid of album cards
│   ├── ArtistProfile/       Artist intro on the home page
│   ├── TrackList/           Fetches and lists an album's songs
│   └── index.jsx            Barrel file for exports
└── pages/
    ├── HomePage/
    ├── ArchivePage/
    ├── AlbumPage/
    ├── SongPage/
    └── LikedPage/
```

## Built with

React, React Router and Vite.
