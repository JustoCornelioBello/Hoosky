import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPlaylist } from "../services/playlistService";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { FiUpload } from "react-icons/fi";

const ALL_GENRES = [
  "Pop","Reggaetón","Bachata","Salsa","Trap","Lo-fi","Afrobeats","Electrónica","Rock","Hip-Hop"
];

export default function CrearPlaylist() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [genres, setGenres] = useState([]);
  const [coverDataUrl, setCoverDataUrl] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const inputFileRef = useRef(null);

  const onPickCover = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setCoverDataUrl(reader.result);
    reader.readAsDataURL(f);
  };

  const toggleGenre = (g) => {
    setGenres((prev) =>
      prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]
    );
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Ponle un nombre a la playlist 😄");
      return;
    }
    setSubmitting(true);
    try {
      const pl = createPlaylist({
        name: name.trim(),
        description: desc.trim(),
        isPublic,
        genres,
        coverDataUrl
      });
      navigate(`/playlists/${pl.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <h5 className="mb-3 text-white">Crear playlist</h5>

      <form onSubmit={onSubmit} className="row g-4">
        <div className="col-12 col-md-4">
          <div className="p-3 rounded-3 track-card text-center">
            <div
              className="rounded-3 mb-3"
              style={{
                width: "100%",
                height: 220,
                background: coverDataUrl ? `url(${coverDataUrl}) center/cover` : "linear-gradient(135deg,#333,#222)"
              }}
            />
             <div className="d-flex flex-column align-items-center gap-2">
      {/* Botón personalizado */}
      <label
        htmlFor="cover-upload"
        className="btn btn-outline-success d-flex align-items-center gap-2"
        style={{ cursor: "pointer" }}
      >
        <FiUpload /> Subir portada
      </label>

      {/* Input real oculto */}
      <input
        ref={inputFileRef}
        id="cover-upload"
        type="file"
        accept="image/*"
        onChange={onPickCover}
        style={{ display: "none" }}
      />
    </div>
            <small style={{ color: "var(--muted)" }}>
              Sube una portada (PNG/JPG). Opcional.
            </small>
          </div>
        </div>

        <div className="col-12 col-md-8">
          <div className="track-card p-3 rounded-3">
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                className="form-control"
                placeholder="Mi playlist 🔥"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Descripción</label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="¿Qué vibe tiene esta playlist?"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>

            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="publicSwitch"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="publicSwitch">
                Pública
              </label>
            </div>

            <div className="mb-3">
              <label className="form-label d-block">Géneros</label>
              <div className="d-flex flex-wrap gap-2">
                {ALL_GENRES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`btn btn-sm rounded-pill ${genres.includes(g) ? "btn-success" : "btn-outline-success"}`}
                    onClick={() => toggleGenre(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="d-flex gap-2">
              <button disabled={submitting} type="submit" className="btn btn-success">
                {submitting ? "Creando..." : "Crear playlist"}
              </button>
              <button type="button" className="btn btn-outline-success" onClick={() => navigate("/playlists")}>
                Ver mis playlists
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
