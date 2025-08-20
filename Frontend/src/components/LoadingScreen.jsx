import React from "react";
import "../styles.css"; // Asegúrate de tener estilos para el header


export default function LoadingScreen({ label = "Cargando..." }) {
return (
<div className="d-flex align-items-center justify-content-center py-5">
<div className="spinner-border text-success me-3" role="status" aria-hidden="true"></div>
<span className="fw-semibold">{label}</span>
</div>
);
}