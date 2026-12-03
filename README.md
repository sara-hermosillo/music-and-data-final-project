# Music and Data Academy

A visual-novel game for the Music 128 final project. The player writes a song the way one of three centuries' music machines did, then watches it turn into data.

**▶ Play it live:** https://sara-hermosillo.github.io/music-and-data-final-project/

| Century | Machine | What the player does |
|---|---|---|
| 18th | Musical dice game | Rolls two dice for each of 16 bars of a minuet |
| 20th | Player piano | Punches holes in a paper piano roll |
| 21st | AI song | Trains a Markov chain on melodies and sets its order |

After each choice, the Guide explains its history, popularity and math, using material from the Music 128 lectures. The Data professor sets the tempo, tuning (415 / 430 / 440 Hz), instrument and visualization (histogram, waveform or spectrogram), and the final page plays the finished song.

## How to run

The game is a static web page with no build step, server or API key.

- **Online:** open the [live site](https://sara-hermosillo.github.io/music-and-data-final-project/), hosted on GitHub Pages from the `main` branch.
- **Locally:** open `index.html` in a browser. If your browser blocks local files, run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

Turn your sound on. Browsers only allow audio after the first click, so the game starts making sound once you press Next.

## Files

```
index.html        page structure
css/style.css     layout, pixel frame and visual-novel styling
js/game.js        game flow, characters, sound, dice table, piano roll,
                  Markov chain, lyrics and visualizations
assets/           background photos (academy building, lecture hall)
```

## Built with

- Plain HTML, CSS and JavaScript (no frameworks)
- Web Audio API for every sound: synthesized harpsichord, fortepiano and organ, character voice blips, and the analyser behind the waveform and spectrogram
- HTML canvas and SVG for the charts; characters are SVG drawings turned into pixel art at load time
- Google Fonts: Press Start 2P, Pixelify Sans, Nunito
- `localStorage` to remember the player's choices

## Key formulas

- Note frequency: `f = A × 2^((m − 69) / 12)`, where `m` is the MIDI note and `A` is the chosen tuning
- MIDI note from frequency: `p = 69 + 12 × log2(f / 440)`; cents from A440: `1200 × log2(f / 440)`
- Seconds per beat: `60 / BPM`
- Dice game: total − 2 picks one of 11 measures per bar; about 760 trillion possible minuets
- Markov chain of order 1–4 over notes (pitch + length), with fallback to shorter contexts
