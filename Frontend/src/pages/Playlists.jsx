import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { listPlaylists } from "../services/playlistService";

export default function Playlists() {
  const items = useMemo(() => listPlaylists(), []);
  return (
    <div className="animate-fade-in">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="m-0">Tus playlists</h5>
        <Link to="/crear-playlist" className="btn btn-success btn-sm">Nueva</Link>
      </div>

      {items.length === 0 && (
        <div className="alert alert-dark">Aún no tienes playlists. Crea la primera 👇</div>
      )}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {items.map((pl) => (
          <div key={pl.id} className="col">
            <Link to={`/playlists/${pl.id}`} className="text-decoration-none">
              <div className="track-card p-3 rounded-3 h-100">
                <div
                  className="rounded-3 mb-3"
                  style={{
                    width: "100%",
                    height: 160,
                    background: pl.coverDataUrl ? `url(${pl.coverDataUrl}) center/cover` : "linear-gradient(135deg,#333,#222)"
                  }}
                />
                <div className="fw-semibold text-white">{pl.name}</div>
                <small style={{ color: "var(--muted)" }}>
                  {pl.isPublic ? "Pública" : "Privada"} · {pl.genres?.join(", ") || "Sin géneros"}
                </small>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
