# Khushi Premium Experience

This project has been upgraded into a premium, animated celebration experience for Khushi while preserving the existing MERN structure.

## What changed
- Reworked the React experience into a polished, premium single-page experience with glassmorphism, animated sections, heart interactions, flowers, a music player, and a richer auth UX.
- Added a Three.js immersive background and lazy-loaded rendering for performance.
- Upgraded the backend into a more structured Express app with MVC-style folders, JWT auth, bcrypt password handling, validation, error handling, and MongoDB-friendly models.
- Added PWA support, SEO metadata, and a service worker.

## Run locally
### Client
```bash
cd client
npm install
npm run dev
```

### Server
```bash
cd server
npm install
cp .env.example .env
npm run dev
```

## Notes
- Replace the music file at client/public/music/song.mp3 to customize the soundtrack.
- Ensure MongoDB is running or update MONGO_URI in the server environment file.
