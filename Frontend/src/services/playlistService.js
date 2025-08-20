// Persistencia en localStorage
const KEY = "hoosky_playlists_v1";

function readAll() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeAll(all) {
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function createPlaylist({ name, description, isPublic, genres, coverDataUrl }) {
  const all = readAll();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const newPl = {
    id,
    name,
    description: description || "",
    isPublic: !!isPublic,
    genres: genres || [],
    coverDataUrl: coverDataUrl || null,
    tracks: [],        // [{id,title,artist,duration}]
    createdAt: now,
    updatedAt: now
  };
  all.unshift(newPl);
  writeAll(all);
  return newPl;
}

export function listPlaylists() {
  return readAll();
}

export function getPlaylist(id) {
  return readAll().find(p => p.id === id) || null;
}

export function updatePlaylist(id, changes) {
  const all = readAll();
  const idx = all.findIndex(p => p.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...changes, updatedAt: new Date().toISOString() };
  writeAll(all);
  return all[idx];
}

export function deletePlaylist(id) {
  const all = readAll().filter(p => p.id !== id);
  writeAll(all);
}

export function addTracks(id, tracks) {
  const pl = getPlaylist(id);
  if (!pl) return null;
  // evita duplicados por id
  const existing = new Set(pl.tracks.map(t => t.id));
  const next = [...pl.tracks];
  for (const t of tracks) {
    if (!existing.has(t.id)) next.push(t);
  }
  return updatePlaylist(id, { tracks: next });
}

export function removeTrack(id, trackId) {
  const pl = getPlaylist(id);
  if (!pl) return null;
  return updatePlaylist(id, { tracks: pl.tracks.filter(t => t.id !== trackId) });
}
