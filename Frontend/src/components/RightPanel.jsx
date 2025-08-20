import React, { useEffect, useMemo, useState } from "react";
import { FiTrendingUp, FiMusic, FiUser, FiUsers, FiExternalLink } from "react-icons/fi";
import { getTrends } from "../services/socialService";
import { getFollowingArtists, followArtist, unfollowArtist, getRecommendedGenres } from "../services/socialService";
import { listVideos } from "../services/videoService";
import { getGrupos } from "../services/gruposService";
import { useModal } from "../context/ModalContext";
/**
 * Sugerencias de artistas (puedes generar desde backend; aquí una lista base)
 * Tip: en el futuro puedes alimentarla desde tus datos de “más escuchados”.
 */
const SUGGESTED_ARTISTS = [
  { name: "Aventura" },
  { name: "Karol G" },
  { name: "El Alfa" },
  { name: "Juan Luis Guerra" },
  { name: "Bad Bunny" },
  { name: "Ozuna" },
];

export default function RightPanel() {
  // Tendencias
  const [trends, setTrends] = useState(() => getTrends());

  // Artistas / follow
  const [following, setFollowing] = useState(() => getFollowingArtists());

  // Videos para sacar recomendaciones por género
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    try {
      setVideos(listVideos());
    } catch {
      setVideos([]);
    }
  }, []);




 const handleOpenGroupDetails = (group) => {
    openModal(<useModal group={group} />);
  };







  // Recomendaciones por género (dinámico con tus videos)
  const recGenres = useMemo(() => getRecommendedGenres({ fromVideos: videos }), [videos]);

  // Grupos públicos sugeridos
  const groups = useMemo(() => {
    try {
      return getGrupos().filter((g) => g.isPublic).slice(0, 5);
    } catch {
      return [];
    }
  }, []);

  const toggleFollow = (name) => {
    const isFollowing = following.has(name);
    const next = isFollowing ? unfollowArtist(name) : followArtist(name);
    setFollowing(new Set(next));
  };

  return (
    <div className="right-panel p-3 position-sticky" style={{ top: 80 }}>
      {/* Tendencias */}
      <section className="mb-4 animate-fade-in">
        <h6 className="text-uppercase mb-3 d-flex align-items-center gap-2" style={{ color: "var(--muted)" }}>
          <FiTrendingUp /> Tendencias
        </h6>
        <div className="d-flex flex-wrap gap-2">
          {trends.map((t) => (
            <span
              key={t}
              className="badge rounded-pill bg-success-subtle text-success border border-success-subtle"
              role="button"
              onClick={() => alert(`Explorar ${t}`)}
              title={`Explorar ${t}`}
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Artistas sugeridos (seguir) */}
      <section className="mb-4 animate-fade-in">
        <h6 className="text-uppercase mb-3 d-flex align-items-center gap-2" style={{ color: "var(--muted)" }}>
          <FiUser /> Artistas sugeridos
        </h6>
        <ul className="list-unstyled m-0 text-white">
          {SUGGESTED_ARTISTS.map((a) => {
            const isFollowing = following.has(a.name);
            return (
              <li
                key={a.name}
                className="d-flex justify-content-between align-items-center py-2 border-bottom"
                style={{ borderColor: "var(--divider)" }}
              >
                <span>{a.name}</span>
                <button
                  className={`btn btn-sm ${isFollowing ? "btn-outline-success" : "btn-success"}`}
                  onClick={() => toggleFollow(a.name)}
                >
                  {isFollowing ? "Siguiendo" : "Seguir"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Recomendaciones por género */}
      <section className="mb-4 animate-fade-in">
        <h6 className="text-uppercase mb-3 d-flex align-items-center gap-2" style={{ color: "var(--muted)" }}>
          <FiMusic /> Recomendado para ti
        </h6>
        <div className="d-flex flex-wrap gap-2">
          {recGenres.map((g) => (
            <button key={g} className="btn btn-outline-success btn-sm rounded-pill" onClick={() => alert(`Recomendaciones de ${g}`)}>
              {g}
            </button>
          ))}
        </div>
        <small className="d-block mt-2" style={{ color: "var(--muted)" }}>
          Basado en tus videos y actividad reciente.
        </small>
      </section>

      {/* Grupos públicos sugeridos */}
      <section className="animate-fade-in">
        <h6 className="text-uppercase mb-3 d-flex align-items-center gap-2" style={{ color: "var(--muted)" }}>
          <FiUsers /> Grupos que podrían gustarte
        </h6>
        {groups.length === 0 ? (
          <div className="text-secondary">Aún no hay grupos públicos.</div>
        ) : (
          <ul className="list-unstyled m-0">
            {groups.map((g) => (
              <li
                key={g.id}
                className="d-flex justify-content-between align-items-center py-2 border-bottom"
                style={{ borderColor: "var(--divider)" }}
              >
                <div className="me-2">
                  <div className="fw-semibold">{g.nombre}</div>
                  <small style={{ color: "var(--muted)" }}>
                    {g.genero} · Owner: {g.owner?.name}
                  </small>
                </div>
                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => handleOpenGroupDetails(g.id)}
                  title="Ver detalles"
                >
                  <FiExternalLink />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
