import React from "react";
import { useLocation } from "react-router-dom";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { useFakeFetch } from "../hooks/useFakeFetch.js";
import TrackCard from "../components/TrackCard.jsx";


function useQuery() {
const { search } = useLocation();
return new URLSearchParams(search);
}


export default function Buscar() {
const q = useQuery().get("q") || "";
const { data, loading } = useFakeFetch(() => ({
results: Array.from({ length: 9 }, (_, i) => ({ id: i, title: `${q} – Resultado ${i + 1}`, artist: "Hoosky" }))
}), [q], 700);


if (loading || !data) return <LoadingScreen label={`Buscando "${q}"...`} />;


return (
<div className="animate-fade-in">
<div className="d-flex align-items-baseline justify-content-between mb-3">
<h5 className="m-0">Resultados para: <span className="text-success">{q}</span></h5>
</div>
<div className="row g-3">
{data.results.map((t) => (
<div key={t.id} className="col-12 col-md-6 col-lg-4">
<TrackCard track={t} />
</div>
))}
</div>
</div>
);
}