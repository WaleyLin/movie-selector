import { useState, useRef } from "react";

const GENRES = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance", "Thriller", "Animation", "Documentary", "Fantasy", "Mystery", "Adventure"];

const GENRE_COLORS = {
  Action: "#FF4D4D",
  Comedy: "#FFD93D",
  Drama: "#A78BFA",
  Horror: "#1A1A2E",
  "Sci-Fi": "#00C9FF",
  Romance: "#FF6B9D",
  Thriller: "#FF8C00",
  Animation: "#43E97B",
  Documentary: "#8EC5FC",
  Fantasy: "#C471ED",
  Mystery: "#4B4376",
  Adventure: "#F7971E",
};

const GENRE_EMOJI = {
  Action: "💥", Comedy: "😂", Drama: "🎭", Horror: "👻", "Sci-Fi": "🚀",
  Romance: "💕", Thriller: "😱", Animation: "✨", Documentary: "📽️",
  Fantasy: "🧙", Mystery: "🔍", Adventure: "🗺️",
};

function FilmGrain() {
  return (
    <svg style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.04, zIndex: 999 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

export default function MoviePicker() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [filterGenre, setFilterGenre] = useState("Any");
  const [picked, setPicked] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [removeId, setRemoveId] = useState(null);
  const titleRef = useRef(null);

  const addMovie = () => {
    if (!title.trim() || !genre) return;
    setMovies(prev => [...prev, { id: Date.now(), title: title.trim(), genre }]);
    setTitle("");
    setGenre("");
    setShowAdd(false);
    setPicked(null);
    setTimeout(() => titleRef.current?.focus(), 100);
  };

  const pickRandom = () => {
    const pool = filterGenre === "Any" ? movies : movies.filter(m => m.genre === filterGenre);
    if (!pool.length) return;
    setSpinning(true);
    setPicked(null);
    let count = 0;
    const max = 18;
    const interval = setInterval(() => {
      setPicked(pool[Math.floor(Math.random() * pool.length)]);
      count++;
      if (count >= max) {
        clearInterval(interval);
        setSpinning(false);
      }
    }, 80 + count * 6);
  };

  const availableGenres = [...new Set(movies.map(m => m.genre))];
  const filteredPool = filterGenre === "Any" ? movies : movies.filter(m => m.genre === filterGenre);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0D0D0D",
      color: "#F5F0E8",
      fontFamily: "'Georgia', serif",
      padding: "0",
      position: "relative",
      overflow: "hidden",
    }}>
      <FilmGrain />

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #222",
        padding: "28px 32px 20px",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.25em", color: "#666", textTransform: "uppercase", marginBottom: 4 }}>
            🎬 The Reel Decider
          </div>
          <h1 style={{ margin: 0, fontSize: "clamp(28px,5vw,48px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1 }}>
            What are we<br /><em style={{ fontStyle: "italic", color: "#C9A84C" }}>watching?</em>
          </h1>
        </div>
        <button
          onClick={() => { setShowAdd(s => !s); setPicked(null); }}
          style={{
            background: showAdd ? "#C9A84C" : "transparent",
            border: "1px solid #C9A84C",
            color: showAdd ? "#0D0D0D" : "#C9A84C",
            padding: "10px 22px",
            borderRadius: 2,
            cursor: "pointer",
            fontSize: 13,
            letterSpacing: "0.1em",
            fontFamily: "inherit",
            transition: "all 0.2s",
          }}
        >
          {showAdd ? "✕ Cancel" : "+ Add Movie"}
        </button>
      </div>

      {/* Add Form */}
      {showAdd && (
        <div style={{
          background: "#111",
          borderBottom: "1px solid #222",
          padding: "24px 32px",
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          alignItems: "flex-end",
          animation: "slideDown 0.2s ease",
        }}>
          <style>{`@keyframes slideDown { from { opacity:0; transform:translateY(-8px) } to { opacity:1; transform:translateY(0) } }`}</style>
          <div style={{ flex: "1 1 220px" }}>
            <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", color: "#666", marginBottom: 6, textTransform: "uppercase" }}>Movie Title</label>
            <input
              ref={titleRef}
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addMovie()}
              placeholder="e.g. Inception"
              style={{
                width: "100%", boxSizing: "border-box",
                background: "#1A1A1A", border: "1px solid #333", color: "#F5F0E8",
                padding: "10px 14px", borderRadius: 2, fontSize: 15, fontFamily: "inherit",
                outline: "none",
              }}
            />
          </div>
          <div style={{ flex: "1 1 180px" }}>
            <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", color: "#666", marginBottom: 6, textTransform: "uppercase" }}>Genre</label>
            <select
              value={genre}
              onChange={e => setGenre(e.target.value)}
              style={{
                width: "100%", boxSizing: "border-box",
                background: "#1A1A1A", border: "1px solid #333", color: genre ? "#F5F0E8" : "#555",
                padding: "10px 14px", borderRadius: 2, fontSize: 15, fontFamily: "inherit",
                outline: "none", cursor: "pointer",
              }}
            >
              <option value="">Select genre…</option>
              {GENRES.map(g => <option key={g} value={g}>{GENRE_EMOJI[g]} {g}</option>)}
            </select>
          </div>
          <button
            onClick={addMovie}
            disabled={!title.trim() || !genre}
            style={{
              background: title.trim() && genre ? "#C9A84C" : "#222",
              border: "none", color: title.trim() && genre ? "#0D0D0D" : "#444",
              padding: "10px 28px", borderRadius: 2, cursor: title.trim() && genre ? "pointer" : "not-allowed",
              fontSize: 13, letterSpacing: "0.1em", fontFamily: "inherit", fontWeight: 600,
              transition: "all 0.2s", flexShrink: 0,
            }}
          >
            Add →
          </button>
        </div>
      )}

      <div style={{ display: "flex", minHeight: "calc(100vh - 120px)", flexWrap: "wrap" }}>

        {/* Left: Movie List */}
        <div style={{ flex: "1 1 300px", borderRight: "1px solid #1A1A1A", padding: "24px 32px", maxHeight: "calc(100vh - 120px)", overflowY: "auto" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.2em", color: "#555", textTransform: "uppercase", marginBottom: 16 }}>
            Your List — {movies.length} film{movies.length !== 1 ? "s" : ""}
          </div>

          {movies.length === 0 ? (
            <div style={{ color: "#333", fontSize: 14, lineHeight: 1.8, marginTop: 40, textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🎞️</div>
              No movies yet.<br />Add some to get started.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {movies.map(m => (
                <div
                  key={m.id}
                  onMouseEnter={() => setRemoveId(m.id)}
                  onMouseLeave={() => setRemoveId(null)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "10px 14px", background: picked?.id === m.id ? "#1E1A10" : "#111",
                    border: `1px solid ${picked?.id === m.id ? "#C9A84C" : "#1E1E1E"}`,
                    borderRadius: 2, transition: "all 0.15s", gap: 8,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
                    <span style={{ fontSize: 16 }}>{GENRE_EMOJI[m.genre]}</span>
                    <span style={{ fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.title}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                    <span style={{
                      fontSize: 10, letterSpacing: "0.1em", padding: "2px 8px",
                      background: GENRE_COLORS[m.genre] + "22", color: GENRE_COLORS[m.genre],
                      borderRadius: 2, textTransform: "uppercase", border: `1px solid ${GENRE_COLORS[m.genre]}44`,
                    }}>{m.genre}</span>
                    {removeId === m.id && (
                      <button
                        onClick={() => { setMovies(p => p.filter(x => x.id !== m.id)); if (picked?.id === m.id) setPicked(null); }}
                        style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 14, padding: 0, lineHeight: 1 }}
                        title="Remove"
                      >✕</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Picker */}
        <div style={{ flex: "2 1 360px", padding: "32px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>

          {/* Genre Filter */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 520 }}>
            {["Any", ...availableGenres].map(g => (
              <button
                key={g}
                onClick={() => setFilterGenre(g)}
                style={{
                  background: filterGenre === g ? (g === "Any" ? "#C9A84C" : GENRE_COLORS[g] || "#C9A84C") : "transparent",
                  border: `1px solid ${filterGenre === g ? "transparent" : "#2A2A2A"}`,
                  color: filterGenre === g ? "#0D0D0D" : "#666",
                  padding: "6px 16px", borderRadius: 2, cursor: "pointer",
                  fontSize: 12, letterSpacing: "0.1em", fontFamily: "inherit",
                  transition: "all 0.15s",
                }}
              >
                {g === "Any" ? "🎲 Any Genre" : `${GENRE_EMOJI[g]} ${g}`}
              </button>
            ))}
          </div>

          {/* Pick Button */}
          <button
            onClick={pickRandom}
            disabled={filteredPool.length === 0 || spinning}
            style={{
              background: filteredPool.length > 0 ? "#C9A84C" : "#1A1A1A",
              border: "none",
              color: filteredPool.length > 0 ? "#0D0D0D" : "#333",
              padding: "20px 52px",
              borderRadius: 2,
              cursor: filteredPool.length > 0 ? "pointer" : "not-allowed",
              fontSize: "clamp(16px,3vw,22px)",
              letterSpacing: "0.05em",
              fontFamily: "inherit",
              fontWeight: 700,
              transition: "all 0.2s",
              transform: spinning ? "scale(0.97)" : "scale(1)",
              boxShadow: filteredPool.length > 0 ? "0 0 40px #C9A84C33" : "none",
            }}
          >
            {spinning ? "Picking…" : filteredPool.length === 0 ? "No movies in this genre" : `🎲 Pick ${filterGenre === "Any" ? "Any" : `a ${filterGenre}`} Movie`}
          </button>

          {/* Result */}
          {picked && (
            <div style={{
              textAlign: "center",
              animation: spinning ? "pulse 0.1s ease infinite alternate" : "reveal 0.4s ease",
              padding: "32px 40px",
              background: "#0F0F0F",
              border: `1px solid ${GENRE_COLORS[picked.genre] || "#C9A84C"}44`,
              borderRadius: 4,
              maxWidth: 400,
              width: "100%",
              boxShadow: `0 0 60px ${GENRE_COLORS[picked.genre] || "#C9A84C"}15`,
            }}>
              <style>{`
                @keyframes reveal { from { opacity:0; transform:scale(0.95) } to { opacity:1; transform:scale(1) } }
                @keyframes pulse { from { opacity:0.7 } to { opacity:1 } }
              `}</style>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{GENRE_EMOJI[picked.genre]}</div>
              <div style={{ fontSize: 10, letterSpacing: "0.25em", color: "#555", textTransform: "uppercase", marginBottom: 8 }}>
                Tonight's pick
              </div>
              <div style={{ fontSize: "clamp(20px,4vw,30px)", fontWeight: 400, letterSpacing: "-0.01em", marginBottom: 12, lineHeight: 1.2 }}>
                {picked.title}
              </div>
              <span style={{
                display: "inline-block", fontSize: 11, letterSpacing: "0.15em", padding: "4px 14px",
                background: GENRE_COLORS[picked.genre] + "22", color: GENRE_COLORS[picked.genre],
                borderRadius: 2, textTransform: "uppercase", border: `1px solid ${GENRE_COLORS[picked.genre]}44`,
              }}>{picked.genre}</span>
              {!spinning && (
                <div style={{ marginTop: 20 }}>
                  <button
                    onClick={pickRandom}
                    style={{
                      background: "transparent", border: "1px solid #2A2A2A", color: "#666",
                      padding: "8px 20px", borderRadius: 2, cursor: "pointer",
                      fontSize: 12, letterSpacing: "0.1em", fontFamily: "inherit",
                    }}
                  >
                    Pick again ↻
                  </button>
                </div>
              )}
            </div>
          )}

          {movies.length > 0 && !picked && !spinning && (
            <div style={{ color: "#2A2A2A", fontSize: 13, textAlign: "center" }}>
              {filteredPool.length} film{filteredPool.length !== 1 ? "s" : ""} in the pool
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
