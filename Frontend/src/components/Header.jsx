import React from "react";
import { useNavigate } from "react-router-dom";
import { FiSettings, FiLogIn, FiUser } from "react-icons/fi";
import SearchBar from "./SearchBar.jsx";
import "../styles.css"; // Asegúrate de tener estilos para el header

export default function Header() {
const navigate = useNavigate();
return (
<header className="navbar navbar-dark bg-dark-spotify sticky-top py-2 px-3 px-md-4 animate-fade-in">
<div className="d-flex align-items-center gap-3 w-100">
{/* Brand left */}
<div className="brand me-2" role="button" onClick={() => navigate("/")}>
<span className="fw-bold fs-4 text-success">Hoosky</span>
</div>


{/* Center search */}
<div className="flex-grow-1 d-none d-md-block">
<SearchBar />
</div>


{/* Right icons */}
<div className="d-flex align-items-center gap-3 ms-auto">
<button className="btn btn-outline-success btn-sm" onClick={() => navigate("/perfil")}>
<FiUser className="me-1" /> Perfil
</button>
<button className="btn btn-success btn-sm" onClick={() => navigate("/auth")}>
<FiLogIn className="me-1" /> Iniciar / Crear cuenta
</button>
<button className="btn btn-outline-dark btn-sm" onClick={() => navigate("/configuracion")} aria-label="Configuración">
<FiSettings />
</button>
</div>
</div>


{/* Mobile search */}
<div className="d-block d-md-none mt-2">
<SearchBar compact />
</div>
</header>
);
}