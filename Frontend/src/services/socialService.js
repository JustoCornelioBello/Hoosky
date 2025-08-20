// Persistencia simple en localStorage
const FOLLOW_KEY = "hoosky_following_artists_v1";
const TRENDS_KEY = "hoosky_trends_v1";
const RECENTS_KEY = "hoosky_recent_activity_v1"; // opcional, para refinar recomendaciones

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ARTISTAS
export function getFollowingArtists() {
  return new Set(read(FOLLOW_KEY, []));
}
export function followArtist(name) {
  const set = getFollowingArtists();
  set.add(name);
  write(FOLLOW_KEY, [...set]);
  return [...set];
}
export function unfollowArtist(name) {
  const set = getFollowingArtists();
  set.delete(name);
  write(FOLLOW_KEY, [...set]);
  return [...set];
}

// TENDENCIAS (puedes alimentarlas desde tu backend; aquí se regeneran si no hay)
const DEFAULT_TRENDS = ["#LoFi", "#Bachata", "#Trap", "#House", "#Salsa", "#PopLatino", "#Afrobeats"];
export function getTrends() {
  const t = read(TRENDS_KEY, null);
  if (!t) {
    write(TRENDS_KEY, DEFAULT_TRENDS);
    return DEFAULT_TRENDS;
  }
  return t;
}
export function setTrends(list) {
  write(TRENDS_KEY, list || DEFAULT_TRENDS);
}

// RECOMENDACIONES (muy simple, en base a actividad simulada y géneros más vistos)
export function getRecommendedGenres({ fromVideos = [] } = {}) {
  if (!fromVideos?.length) {
    return ["Lo-fi", "Bachata", "Afrobeats", "Pop", "Electrónica"];
  }
  const counts = {};
  for (const v of fromVideos) {
    const g = v.genre || "General";
    counts[g] = (counts[g] || 0) + (v.likes || 0) + (v.views || 0) * 0.2;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([g]) => g);
}
