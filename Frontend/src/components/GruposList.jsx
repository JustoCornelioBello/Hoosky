// src/components/GruposList.jsx
import React, { useEffect, useState } from "react";
import { getGrupos, addGrupo, deleteGrupo } from "../services/gruposService";
import { FiUsers, FiTrash2 } from "react-icons/fi";

export default function GruposList() {
  const [grupos, setGrupos] = useState([]);
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    setGrupos(getGrupos());
  }, []);

  const handleAdd = () => {
    if (!nombre.trim()) return;
    addGrupo(nombre);
    setGrupos(getGrupos());
    setNombre("");
  };

  const handleDelete = (id) => {
    deleteGrupo(id);
    setGrupos(getGrupos());
  };

  return (
    <div className="container text-white">
      <h3 className="mb-3 d-flex align-items-center">
        <FiUsers className="me-2 text-success" /> Grupos Musicales
      </h3>

      <div className="d-flex mb-3">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Nombre del grupo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button className="btn btn-success" onClick={handleAdd}>
          Crear
        </button>
      </div>

      {grupos.length === 0 ? (
        <p className="text-secondary">No hay grupos creados.</p>
      ) : (
        <ul className="list-group">
          {grupos.map((g) => (
            <li
              key={g.id}
              className="list-group-item d-flex justify-content-between align-items-center bg-dark text-white"
            >
              {g.nombre}
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleDelete(g.id)}
              >
                <FiTrash2 />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
