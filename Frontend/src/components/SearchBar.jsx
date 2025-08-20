// src/components/SearchBar.jsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import "../styles.css"; // Asegúrate de tener estilos para el header


const SUGERENCIAS = [
  "Bad Bunny",
  "Karol G",
  "Aventura",
  "Juan Luis Guerra",
  "Bachata mix",
  "Reggaetón 2025",
  "Salsa clásica",
  "Lo-fi beats",
  "Pop latino",
  "DemBow RD",
];

export default function SearchBar({ compact = false }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const navigate = useNavigate();
  const [params] = useSearchParams();

  // Sincroniza el input con ?q= de la URL
  useEffect(() => {
    const q = params.get("q");
    if (q) setQuery(q);
  }, [params]);

  // Cierra el autocomplete al hacer click fuera
  useEffect(() => {
    const onClick = (e) => {
      if (!boxRef.current?.contains(e.target)) setOpen(false);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const onChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (!val) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    const next = SUGERENCIAS.filter((s) =>
      s.toLowerCase().includes(val.toLowerCase())
    ).slice(0, 6);
    setSuggestions(next);
    setOpen(next.length > 0);
  };

  const goSearch = (text = query) => {
    const q = text.trim();
    if (!q) return;
    navigate(`/buscar?q=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  // 👇 ¡IMPORTANTE! El return debe estar dentro del cuerpo de la función
  return (
    <div className={`position-relative ${compact ? "" : "mx-auto"}`} ref={boxRef}>
      <div className="input-group search-box shadow-sm">
        <span className="input-group-text bg-white border-end-0">
          <FiSearch />
        </span>
        <input
          className="form-control border-start-0"
          placeholder="Buscar música, artistas, álbumes..."
          value={query}
          onChange={onChange}
          onKeyDown={(e) => e.key === "Enter" && goSearch()}
        />
        <button className="btn btn-success" onClick={() => goSearch()}>
          Buscar
        </button>
      </div>

      {/* Autocomplete */}
      {open && (
        <ul className="list-group position-absolute w-100 shadow-sm autocomplete-list animate-slide-down">
          {suggestions.map((s) => (
            <li
              key={s}
              className="list-group-item list-group-item-action"
              role="button"
              onClick={() => goSearch(s)}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
