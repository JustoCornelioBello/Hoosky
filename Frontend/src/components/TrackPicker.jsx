import React, { useMemo, useState } from "react";

// Catálogo simulado (en real vendría del backend)
const CATALOG = Array.from({ length: 60 }, (_, i) => ({
  id: "cat_" + (i + 1),
  title: `Tema #${i + 1}`,
  artist: ["Aventura", "Karol G", "El Alfa", "Ozuna"][i % 4],
  duration: 120 + (i % 5) * 25
}));

export default function TrackPicker({ onConfirm, onClose }) {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(() => new Set());

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return CATALOG;
    return CATALOG.filter(
      (t) =>
        t.title.toLowerCase().includes(s) ||
        t.artist.toLowerCase().includes(s)
    );
  }, [q]);

  const toggle = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const confirm = () => {
    const chosen = CATALOG.filter(t => selected.has(t.id));
    onConfirm?.(chosen);
  };

  return (
    <div className="track-card p-3 rounded-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="m-0" style={{ color: "var(--muted)" }}>Agregar canciones</h6>
        <button className="btn btn-outline-success btn-sm" onClick={onClose}>Cerrar</button>
      </div>

      <div className="input-group mb-3 search-box">
        <span className="input-group-text">🔎</span>
        <input
          className="form-control"
          placeholder="Buscar por título o artista"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="list-group" style={{ maxHeight: 320, overflow: "auto" }}>
        {filtered.map((t) => {
          const active = selected.has(t.id);
          return (
            <button
              key={t.id}
              type="button"
              className={`list-group-item list-group-item-action d-flex justify-content-between ${active ? "active" : ""}`}
              onClick={() => toggle(t.id)}
              style={{
                background: active ? "rgba(29,185,84,.15)" : "transparent",
                color: active ? "#fff" : "var(--text)",
                borderColor: "var(--divider)"
              }}
            >
              <span>{t.title} — <span style={{ color: "var(--muted)" }}>{t.artist}</span></span>
              <small style={{ color: "var(--muted)" }}>{t.duration}s</small>
            </button>
          );
        })}
      </div>

      <div className="d-flex justify-content-end gap-2 mt-3">
        <button className="btn btn-outline-success" onClick={onClose}>Cancelar</button>
        <button className="btn btn-success" onClick={confirm}>Agregar seleccionados</button>
      </div>
    </div>
  );
}
