# The Reel Decider

Can't decide what to watch tonight? Let fate choose for you.

A sleek, cinematic movie picker that lets you build a personal watchlist and randomly select what to watch — filtered by genre if you're in the mood for something specific.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)
![HTML](https://img.shields.io/badge/HTML-Standalone-E34F26?style=flat&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## Two Versions

This repo includes two versions of the same app — pick whichever fits your setup:

| | `MoviePicker.jsx` | `index.html` |
|---|---|---|
| **Type** | React component | Standalone HTML file |
| **Setup** | Requires Node.js + React project | Just open in a browser |
| **Best for** | Embedding in an existing app | Quick personal use |
| **Dependencies** | React 18 | Zero |

---

## How It Works

1. Click **+ Add Movie** — a form slides down asking for a title and genre
2. Fill in the movie name and select from 12 genres
3. Repeat for as many movies as you want
4. Optionally filter by genre — tap a pill to narrow the pool (e.g. only Comedies)
5. Hit the big **🎲 Pick** button — it shuffles through your list before landing on a pick
6. Not feeling it? Tap **Pick again ↻** to re-roll

---

## Features

- **Unlimited movies** — title + genre, no limits
- **12 genres** — Action, Comedy, Drama, Horror, Sci-Fi, Romance, Thriller, Animation, Documentary, Fantasy, Mystery, Adventure
- **Genre filtering** — narrow the pool before rolling
- **Animated picker** — slot-machine style spin before the reveal
- **Pick again** — re-roll with one tap
- **Remove movies** — hover any title to reveal the remove button
- **Live pool counter** — shows how many films are in the current filtered pool

---

## Setup

### Option A — HTML Version (no install)

1. Download `index.html`
2. Double-click to open in any browser
3. That's it — no server, no install, no build step

### Option B — React Version

**Prerequisites:** Node.js 18+, an existing React project (Vite, CRA, or Next.js)

```bash
git clone https://github.com/yourusername/reel-decider.git
cd reel-decider
npm install
npm run dev
```

Or drop `MoviePicker.jsx` directly into an existing project:

```jsx
import MoviePicker from "./components/MoviePicker";

export default function App() {
  return <MoviePicker />;
}
```

---

## Project Structure

```
reel-decider/
├── index.html          ← standalone browser version (zero dependencies)
├── MoviePicker.jsx     ← React component version
└── README.md
```

---

## Tech Stack

| Technology | Usage |
|---|---|
| React 18 (JSX version) | UI and reactive state via `useState`, `useRef` |
| Vanilla JS (HTML version) | DOM-based state, same logic ported |
| Inline CSS + keyframe animations | Cinematic dark theme, slot-machine spin |
| No external libraries | Zero dependencies in either version |

---

## Known Limitations

- **No persistence** — movies reset on page refresh (localStorage support is on the roadmap)
- **No multi-device sync** — list is local to the browser tab
- **Simulator only shows "Not Driving"** — wait, wrong README

---

## Roadmap

- [ ] Persist list to `localStorage`
- [ ] Import movies from a CSV
- [ ] "Already watched" toggle to exclude seen films
- [ ] Star ratings per movie
- [ ] Streaming platform tags (Netflix, HBO, etc.)
- [ ] Share your list via URL

---

## Contributing

Pull requests welcome. For major changes, open an issue first.

1. Fork the repo
2. Create your branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

## License

MIT © [Your Name]
