// src/pages/Videos.jsx
import React, { useEffect, useMemo, useState } from "react";
import { FiUpload, FiSearch } from "react-icons/fi";
import { addVideo, listVideos } from "../services/videoService";
import VideoCard from "../components/VideoCard.jsx";
import VideoPlayerModal from "../components/VideoPlayerModal.jsx";

const GENRES = [
  "General",
  "Pop",
  "Reggaetón",
  "Bachata",
  "Salsa",
  "Trap",
  "Lo-fi",
  "Afrobeats",
  "Electrónica",
  "Rock",
  "Hip-Hop",
];

export default function Videos() {
  const [items, setItems] = useState([]);
  const [openId, setOpenId] = useState(null);

  // filtros
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [sort, setSort] = useState("Recientes");

  // formulario
  const [form, setForm] = useState({
    title: "",
    artist: "",
    url: "",
    genre: "General",
    description: "",
  });
  const [showForm, setShowForm] = useState(false);

  const refresh = () => setItems(listVideos());
  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    let arr = [...items];
    if (genre !== "Todos") arr = arr.filter((v) => (v.genre || "General") === genre);
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      arr = arr.filter(
        (v) =>
          v.title.toLowerCase().includes(s) ||
          v.artist.toLowerCase().includes(s)
      );
    }
    if (sort === "Recientes") arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sort === "Más vistos") arr.sort((a, b) => (b.views || 0) - (a.views || 0));
    if (sort === "Más gustados") arr.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    return arr;
  }, [items, q, genre, sort]);

  const onShare = (video) => {
    const link = `${window.location.origin}/videos?v=${video.id}`;
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: `${video.artist} — ${video.title}`,
        url: link,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(link);
      alert("Enlace copiado al portapapeles");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.artist.trim() || !form.url.trim()) {
      alert("Completa título, artista y URL del video");
      return;
    }
    addVideo(form);
    setForm({ title: "", artist: "", url: "", genre: "General", description: "" });
    setShowForm(false);
    refresh();
  };

  return (
    <div className="animate-fade-in">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="m-0">Videos</h5>
        <button
          className="btn btn-success btn-sm"
          onClick={() => setShowForm((v) => !v)}
        >
          <FiUpload className="me-1" /> {showForm ? "Cerrar" : "Subir video"}
        </button>
      </div>

      {/* Formulario de subida / enlace */}
      {showForm && (
        <form onSubmit={submit} className="track-card p-3 rounded-3 mb-4">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Título</label>
              <input
                className="form-control"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Artista/Canal</label>
              <input
                className="form-control"
                value={form.artist}
                onChange={(e) => setForm({ ...form, artist: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label">URL del video</label>
              <input
                className="form-control"
                placeholder="https://youtu.be/… o https://tu-cdn/video.mp4"
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
              />
              <small style={{ color: "var(--muted)" }}>
                Recomendado: enlazar YouTube/MP4. Archivos locales grandes no se
                persisten en localStorage.
              </small>
            </div>
            <div className="col-md-4">
              <label className="form-label">Género</label>
              <select
                className="form-select"
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
              >
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-8">
              <label className="form-label">Descripción</label>
              <input
                className="form-control"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>
            <div className="col-12 d-flex justify-content-end">
              <button className="btn btn-success">
                <FiUpload className="me-1" /> Publicar
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filtros */}
      <div className="track-card p-3 rounded-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-5">
            <div className="input-group search-box">
              <span className="input-group-text">
                <FiSearch />
              </span>
              <input
                className="form-control"
                placeholder="Buscar videos"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            >
              <option>Todos</option>
              {GENRES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option>Recientes</option>
              <option>Más vistos</option>
              <option>Más gustados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de videos */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {filtered.map((v) => (
          <div key={v.id} className="col">
            <VideoCard
              video={v}
              onOpen={(vid) => setOpenId(vid.id)}
              onShare={onShare}
            />
          </div>
        ))}
      </div>

      {openId && (
        <VideoPlayerModal
          videoId={openId}
          onClose={() => setOpenId(null)}
          onChanged={refresh}
        />
      )}
    </div>
  );
}
