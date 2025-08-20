import React from "react";
import "../styles.css"; // Asegúrate de tener estilos para el header


export default function Section({ title, onMore, children }) {
return (
<section className="mb-4 animate-fade-in">
<div className="d-flex align-items-center justify-content-between mb-2">
<h5 className="m-0">{title}</h5>
<button className="btn btn-link p-0 text-success" onClick={onMore}>Ver más</button>
</div>
{children}
</section>
);
}
