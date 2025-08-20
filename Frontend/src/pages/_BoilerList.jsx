import React from "react";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { useFakeFetch } from "../hooks/useFakeFetch.js";


export default function BoilerList({ title, icon, itemsLabel = "elementos" }) {
const { data, loading } = useFakeFetch(() => Array.from({ length: 10 }, (_, i) => `${title} - ${itemsLabel} ${i + 1}`), [title], 700);
if (loading || !data) return <LoadingScreen label={`Cargando ${title.toLowerCase()}...`} />;


return (
<div className="animate-fade-in">
<div className="d-flex align-items-center gap-2 mb-3">
{icon}
<h5 className="m-0">{title}</h5>
</div>
<ul className="list-group shadow-sm">
{data.map((x, idx) => (
<li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
<span>{x}</span>
<span className="badge bg-success-subtle text-success border border-success-subtle">OK</span>
</li>
))}
</ul>
</div>
);
}