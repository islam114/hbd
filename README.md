# For Shoruq — Simple Birthday Website

A minimal two-screen birthday surprise:
1. A closed envelope on the landing screen.
2. A birthday greeting after the envelope is clicked, with looping background music.

## Run locally
```bash
npm install
npm run dev
```

## Add the background music
Place your chosen MP3 file in the `public` folder and name it exactly:
`birthday-song.mp3`

The music starts after the envelope click because browsers generally require a user interaction before audio can play. It loops in the background and can be paused/resumed with the music control.

## Customize the greeting
Edit the message text in `src/main.jsx`.
