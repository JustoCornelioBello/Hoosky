// src/pages/Inicio.jsx
import React, { useCallback, useMemo, useState } from "react";
import Section from "../components/Section.jsx";
import TrackCard from "../components/TrackCard.jsx";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { useFakeFetch } from "../hooks/useFakeFetch.js";
import "../styles.css"; // Asegúrate de tener estilos para el header
import useInfiniteScroll from "../hooks/useInfiniteScroll.js";

const makeFakeTrack = (i) => ({
  id: i,
  title: `Canción #${i + 1}`,
  artist: ["Aventura", "Karol G", "El Alfa", "Ozuna"][i % 4],
});

export default function Inicio() {
  // Datos iniciales de tres secciones
  const { data, loading } = useFakeFetch(
    () => ({
      recomendadas: Array.from({ length: 8 }, (_, i) => makeFakeTrack(i)),
      recientes: Array.from({ length: 8 }, (_, i) => makeFakeTrack(i + 100)),
      vistas: Array.from({ length: 8 }, (_, i) => makeFakeTrack(i + 200)),
    }),
    [],
    700
  );

  // Scroll infinito para feed principal (debajo de las secciones)
  const [feed, setFeed] = useState(() =>
    Array.from({ length: 12 }, (_, i) => makeFakeTrack(i + 300))
  );
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const loadMore = useCallback(() => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setFeed((prev) => [
        ...prev,
        ...Array.from({ length: 8 }, (_, i) => makeFakeTrack(prev.length + i)),
      ]);
      setIsLoadingMore(false);
    }, 650);
  }, [isLoadingMore]);

  const { sentinelRef } = useInfiniteScroll(loadMore, { threshold: 0.6 });

  const renderGrid = useCallback(
    (items) => (
      <div className="row g-3">
        {items.map((t) => (
          <div key={t.id} className="col-12 col-sm-6 col-lg-4">
            <TrackCard track={t} />
          </div>
        ))}
      </div>
    ),
    []
  );

  const sections = useMemo(
    () => [
      { key: "recomendadas", title: "Recomendadas" },
      { key: "recientes", title: "Recientes" },
      { key: "vistas", title: "Más vistas" },
    ],
    []
  );

  if (loading || !data) {
    return <LoadingScreen label="Cargando inicio..." />;
  }

  return (
    <div className="animate-fade-in-fast" style={{ height: "700px", overflowY: "auto", background: 'black', borderRadius: '6px', padding: '4px', color: 'white' }}>
{sections.map((s) => (
<Section key={s.key} title={s.title} onMore={() => alert(`Ver más: ${s.title}`)}>
{renderGrid(data[s.key])}
</Section>
))}


<hr className="my-4" />
<h5 className="mb-3">Para ti</h5>


<div className="row g-3">
{feed.map((t) => (
<div key={t.id} className="col-12 col-md-6 col-lg-4">
<TrackCard track={t} />
</div>
))}
</div>


<div ref={sentinelRef} className="py-4 text-center text-secondary">
{isLoadingMore ? "Cargando más..." : "Desliza para ver más"}
</div>
</div>
);
}