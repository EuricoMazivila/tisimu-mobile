# Tisimu – Digital Christian Hymnal

React Native app (Expo SDK 58, TypeScript, Expo Router, Redux Toolkit, SQLite) with three hymnals, kept separate but searchable together:

- **Tisimu ta Ivangeli** – 210 hymns, with Tonic Sol-fa scores (original images, available offline).
- **Rindzelani (Tisimu Tiswa)** – 52 hymns plus **Milayo ya Khume** (running text, not a hymn).
- **Mhalamala (Mhalamhala ya Evangeli)** – 233 hymns and choruses in Tsonga, Portuguese and English (lyrics only).

The source code, identifiers, comments and file names are in English. The text shown to users is in Portuguese.

## Run
```
npm install
npx expo start        # Expo Go (SDK 58) or an emulator
npm run typecheck
```

## Build an APK
```
npm i -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview      # APK
eas build -p android --profile production   # AAB for the Play Store
```

## Structure
- `app/` – routes (Expo Router)
  - `(tabs)/` – `index` (home), `hymnals/` (list + `[book]`), `favorites`, `settings`
  - `hymn/[book]/[id]`, `score/[book]/[id]`, `search`, `about`, `help`
- `src/domain` – types.
- `src/data` – source JSON (`hymns.json` = Tisimu ta Ivangeli, `rindzelane.json` = Rindzelani, `mhalamhala.json` = Mhalamala), book metadata (`books.ts`), seed and repositories (`repository.ts` = SQLite, `repository.web.ts` = in-memory fallback for the web preview).
- `src/services` – business logic (pagination, search, favourites, settings, sharing).
- `src/store` – Redux Toolkit store and slices:
  - `appSlice` – bootstrap status (database init, loading persisted state)
  - `settingsSlice` – theme mode and lyric font size
  - `favoritesSlice` – favourite keys (optimistic toggle with rollback) and the Favourites screen list
  - `hymnListSlice` – filter, page and data of a hymnal list
  - `searchSlice` – scope, results and status of the global search
  - `hymnDetailSlice` – the open hymn and its previous/next ids
- `src/hooks/useTheme.ts` – colour palette derived from the stored theme mode.
- `src/ui` – reusable components (AppHeader, HymnalCard, HymnListItem, HymnSearchBar, HymnLyrics, SheetMusicViewer, FavoriteButton, BottomNavigation, SettingsItem, ...).
- `assets/scores` – the original score images (never regenerated).

## Adding or updating a hymnal
1. Put the JSON in `src/data/` (format: `RawHymn` in `src/domain/types.ts`; items are verses `{k:'v', n, l}` or choruses `{k:'c', l}`).
2. Add the key to `BookKey`/`BOOK_KEYS` (`src/domain/types.ts`), its name and description to `src/data/books.ts`, and the source to `SOURCES` in `src/data/seed.ts`.
3. Add a search scope in `app/search.tsx`.
4. Bump `DATA_VERSION` in `src/data/seed.ts` so installed apps rebuild the database.

Layers: UI (`app/`, `src/ui`) → Redux (`src/store`) → services → repository (SQLite). UI never touches the database directly.

Everything works offline: hymns live in a local SQLite database (seeded on first launch), scores ship inside the app, and favourites and preferences are stored locally.

## Known limitations
- No audio player: there are no audio files in the sources.
- Interface language: Portuguese only for now.
- The lyrics were transcribed from scans and can contain OCR errors. The Mhalamala lyrics keep the book's spelling (including its typos) and its repeat marks (`:I: … :I:`, `(bis)`). Rindzelani hymns 2, 13 and 29 and Milayo ya Khume 4 deserve a check against the original book.
