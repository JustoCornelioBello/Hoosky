// =============================================================
// File: src/components/Sidebar.jsx
// =============================================================
import React from "react";
import { NavLink } from "react-router-dom";
import { FiHome, FiPlusCircle, FiUsers, FiVideo, FiCompass, FiHeart, FiBell ,FiMic, FiClock, FiRadio, FiMusic, FiDownload, FiUpload, FiUser, FiGrid } from "react-icons/fi";
import "../styles.css"; // Asegúrate de tener estilos para el header


const links = [
{ to: "/", label: "Inicio", icon: <FiHome /> },
{ to: "/crear-playlist", label: "Crear playlist", icon: <FiPlusCircle /> },
{ to: "/playlists", label: "Tus playlists", icon: <FiPlusCircle /> },
{ to: "/grupos", label: "Grupos musicales", icon: <FiUsers /> },
{ to: "/videos", label: "Videos", icon: <FiVideo /> },
{ to: "/explorar", label: "Explorar", icon: <FiCompass /> },
{ to: "/recomendaciones", label: "Recomendaciones", icon: <FiGrid /> },
{ to: "/favoritos", label: "Favoritos", icon: <FiHeart /> },
{ to: "/seguidores", label: "Seguidores", icon: <FiUsers /> },
{ to: "/notificaciones", label: "Notificaciones", icon: <FiBell /> },
{ to: "/podcast", label: "Podcast", icon: <FiMic /> },
{ to: "/historial", label: "Historial", icon: <FiClock /> },
{ to: "/radio", label: "Radio", icon: <FiRadio /> },
{ to: "/artistas", label: "Artistas", icon: <FiMusic /> },
{ to: "/albumes", label: "Álbumes", icon: <FiMusic /> },
{ to: "/descargas", label: "Descargas", icon: <FiDownload /> },
{ to: "/subir", label: "Subir música", icon: <FiUpload /> },
{ to: "/perfil", label: "Perfil", icon: <FiUser /> },
];


export default function Sidebar() {
return (
<nav className="sidebar p-3" style={{ height: "90vh", overflowY: "auto", background: 'black', borderRadius: '6px', fontSize:'0.8rem' }}>
<div className="text-uppercase small fw-semibold text-secondary mb-2">Menú</div>
<ul className="list-unstyled m-0">
{links.map((l) => (
<li key={l.to}>
<NavLink
to={l.to}
end={l.to === "/"}
style={{textDecoration: 'none'}}
className={({ isActive }) =>
`d-flex align-items-center gap-2 px-3 py-2 rounded-3 sidebar-link ${isActive ? "active" : ""}`
}
>
<span className="fs-5 text-success">{l.icon}</span>
<span>{l.label}</span>
</NavLink>
</li>
))}
</ul>
</nav>
);
}