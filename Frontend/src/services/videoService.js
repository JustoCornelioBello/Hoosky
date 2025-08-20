const VIDEO_KEY = "hoosky_videos_v1";
const VOTE_KEY = "hoosky_video_votes_v1"; // { [videoId]: 'like'|'dislike'|null }


function readAll() {
try { const raw = localStorage.getItem(VIDEO_KEY); return raw ? JSON.parse(raw) : []; } catch { return []; }
}
function writeAll(all) { localStorage.setItem(VIDEO_KEY, JSON.stringify(all)); }
function readVotes() {
try { const raw = localStorage.getItem(VOTE_KEY); return raw ? JSON.parse(raw) : {}; } catch { return {}; }
}
function writeVotes(v) { localStorage.setItem(VOTE_KEY, JSON.stringify(v)); }


export function listVideos() { return readAll(); }
export function getVideo(id) { return readAll().find(v => String(v.id) === String(id)) || null; }


export function addVideo({ title, artist, genre = "General", description = "", url, thumb = null }) {
const all = readAll();
const now = new Date().toISOString();
const id = crypto.randomUUID();
const video = {
id,
title: title?.trim() || "Sin título",
artist: artist?.trim() || "Anónimo",
genre,
description: description.trim(),
url: url?.trim(),
thumb, // si es YouTube, lo rellenaremos en UI automáticamente si viene null
likes: 0,
dislikes: 0,
views: 0,
createdAt: now,
updatedAt: now,
comments: [], // [{id, user, text, parentId, createdAt}]
};
all.unshift(video);
writeAll(all);
return video;
}


export function incViews(id) {
const all = readAll();
const i = all.findIndex(v => String(v.id) === String(id));
if (i === -1) return null;
all[i].views += 1; all[i].updatedAt = new Date().toISOString();
writeAll(all);
return all[i];
}


export function setVote(id, vote /* 'like' | 'dislike' | null */) {
const all = readAll(); const votes = readVotes();
const i = all.findIndex(v => String(v.id) === String(id)); if (i === -1) return null;
const prev = votes[id] ?? null;
// revertir voto previo
if (prev === 'like') all[i].likes = Math.max(0, all[i].likes - 1);
if (prev === 'dislike') all[i].dislikes = Math.max(0, all[i].dislikes - 1);
// aplicar nuevo
if (vote === 'like') all[i].likes += 1;
if (vote === 'dislike') all[i].dislikes += 1;
votes[id] = vote;
all[i].updatedAt = new Date().toISOString();
writeAll(all); writeVotes(votes);
return { video: all[i], vote: votes[id] };
}


export function getVote(id) { const v = readVotes(); return v[id] ?? null; }


export function addComment(videoId, { user, text, parentId = null }) {
const all = readAll();
const i = all.findIndex(v => String(v.id) === String(videoId)); if (i === -1) return null;
const c = { id: crypto.randomUUID(), user: user?.trim() || 'usuario', text: text?.trim(), parentId, createdAt: new Date().toISOString() };
all[i].comments.unshift(c);
all[i].updatedAt = new Date().toISOString();
writeAll(all);
return c;
}


export function deleteVideo(id) { writeAll(readAll().filter(v => String(v.id) !== String(id))); }