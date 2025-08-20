// Solo lógica (sin JSX). Persistencia en localStorage.
const STORAGE_KEY = "grupos_musicales_v2";

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function writeAll(all) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function getGrupos() {
  return readAll();
}
export function getGrupo(id) {
  return readAll().find((g) => String(g.id) === String(id)) || null;
}

export function addGrupo({ nombre, descripcion, genero, isPublic, ownerName }) {
  const all = readAll();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const nuevo = {
    id,
    nombre: nombre.trim(),
    descripcion: (descripcion || "").trim(),
    genero: genero || "General",
    isPublic: !!isPublic,
    owner: { id: "owner-" + id, name: (ownerName || "usuario").trim() || "usuario" },
    miembros: [],                       // [{id,name}]
    solicitudes: [],                    // [{id, user, status:'pending'|'accepted'|'rejected', createdAt}]
    createdAt: now,
    updatedAt: now,
  };
  all.unshift(nuevo);
  writeAll(all);
  return nuevo;
}

export function updateGrupo(id, changes) {
  const all = readAll();
  const idx = all.findIndex((g) => String(g.id) === String(id));
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...changes, updatedAt: new Date().toISOString() };
  writeAll(all);
  return all[idx];
}

export function deleteGrupo(id) {
  writeAll(readAll().filter((g) => String(g.id) !== String(id)));
}

export function sendInvite(groupId, user) {
  const g = getGrupo(groupId);
  if (!g) return null;

  const existsMember = g.miembros.some((m) => m.name.toLowerCase() === user.toLowerCase());
  const existsPending = g.solicitudes.some(
    (s) => s.user.toLowerCase() === user.toLowerCase() && s.status === "pending"
  );
  if (existsMember || existsPending) return g; // evita duplicados

  const invite = { id: crypto.randomUUID(), user, status: "pending", createdAt: new Date().toISOString() };
  const next = { ...g, solicitudes: [invite, ...g.solicitudes] };
  return updateGrupo(groupId, next);
}

export function acceptInvite(groupId, inviteId) {
  const g = getGrupo(groupId);
  if (!g) return null;
  const inv = g.solicitudes.find((s) => s.id === inviteId);
  if (!inv) return g;

  inv.status = "accepted";
  // agrega como miembro si no estaba
  if (!g.miembros.some((m) => m.name.toLowerCase() === inv.user.toLowerCase())) {
    g.miembros.push({ id: "m-" + inviteId, name: inv.user });
  }
  return updateGrupo(groupId, g);
}

export function rejectInvite(groupId, inviteId) {
  const g = getGrupo(groupId);
  if (!g) return null;
  const inv = g.solicitudes.find((s) => s.id === inviteId);
  if (!inv) return g;
  inv.status = "rejected";
  return updateGrupo(groupId, g);
}

export function removeMember(groupId, memberId) {
  const g = getGrupo(groupId);
  if (!g) return null;
  g.miembros = g.miembros.filter((m) => m.id !== memberId);
  return updateGrupo(groupId, g);
}
