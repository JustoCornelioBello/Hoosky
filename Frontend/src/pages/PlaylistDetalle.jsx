import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addTracks, deletePlaylist, getPlaylist, removeTrack } from "../services/playlistService";
import TrackPicker from "../components/TrackPicker";

export default function PlaylistDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pickerOpen, setPickerOpen] = useState(false);

  const pl = useMemo(() => getPlaylist(id), [id]);

  if (!pl) {
    return (
      <div className="alert alert-danger">
        Playlist no encontrada. <Link to="/playlists">Volver</Link>
      </div>
    );
  }

  const onDelete = () => {
    if (confirm(`¿Eliminar "${pl.name}"?`)) {
      deletePlaylist(pl.id);
      navigate("/playlists");
    }
  };

  const onAddTracks = (tracks) => {
    addTracks(pl.id, tracks);
    // forzar actualización simple recargando
    navigate(0);
  };

  const onRemoveTrack = (tid) => {
    removeTrack(pl.id, tid);
    navigate(0);
  };

  return (
    <div className="animate-fade-in">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-3"
            style={{
              width: 120, height: 120,
              background: pl.coverDataUrl ? `url(${pl.coverDataUrl}) center/cover` : "linear-gradient(135deg,#333,#222)"
            }}
          />
          <div>
            <h4 className="m-0">{pl.name}</h4>
            <div style={{ color: "var(--muted)" }}>
              {pl.isPublic ? "Pública" : "Privada"} · {pl.genres?.join(", ") || "Sin géneros"}
            </div>
            {pl.description && <small style={{ color: "var(--muted)" }}>{pl.description}</small>}
          </div>
        </div>

        <div className="d-flex gap-2">
          <Link to="/playlists" className="btn btn-outline-success btn-sm">Mis playlists</Link>
          <button className="btn btn-success btn-sm" onClick={() => setPickerOpen(true)}>Agregar canciones</button>
          <button className="btn btn-outline-success btn-sm" onClick={onDelete}>Eliminar</button>
        </div>
      </div>

      {/* Lista de tracks */}
      {pl.tracks.length === 0 ? (
        <div className="alert alert-dark">Aún no hay canciones. Agrega algunas 👇</div>
      ) : (
        <div className="list-group">
          {pl.tracks.map((t) => (
            <div
              key={t.id}
              className="list-group-item d-flex justify-content-between align-items-center"
              style={{ background:"transparent", color:"var(--text)", borderColor:"var(--divider)" }}
            >
              <div>
                <div className="fw-semibold">{t.title}</div>
                <small style={{ color: "var(--muted)" }}>{t.artist}</small>
              </div>
              <div className="d-flex align-items-center gap-3">
                <small style={{ color: "var(--muted)" }}>{t.duration}s</small>
                <button className="btn btn-outline-success btn-sm" onClick={() => onRemoveTrack(t.id)}>Quitar</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Picker modal simple inline */}
      {pickerOpen && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background:"rgba(0,0,0,.6)", zIndex: 1050 }}>
          <div className="container" style={{ maxWidth: 720 }}>
            <TrackPicker
              onConfirm={(tracks) => { onAddTracks(tracks); setPickerOpen(false); }}
              onClose={() => setPickerOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
