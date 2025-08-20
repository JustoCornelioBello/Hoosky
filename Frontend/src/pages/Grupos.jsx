import React, { useEffect, useState } from "react";
import { getGrupos, addGrupo } from "../services/gruposService";
import GrupoDetalleModal from "../components/GrupoDetalleModal";

const GENRES = ["General","Pop","Reggaetón","Bachata","Salsa","Trap","Lo-fi","Afrobeats","Electrónica","Rock","Hip-Hop"];

export default function Grupos() {
  const [grupos, setGrupos] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    genero: "General",
    isPublic: true,
    ownerName: "",
  });
  const [openId, setOpenId] = useState(null);

  const refresh = () => setGrupos(getGrupos());
  useEffect(() => { refresh(); }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) return alert("Pon un nombre al grupo.");
    if (!form.ownerName.trim()) return alert("Indica tu usuario / nombre.");

    addGrupo(form);
    setForm({ nombre:"", descripcion:"", genero:"General", isPublic:true, ownerName:"" });
    refresh();
  };

  return (
    <div className="animate-fade-in">
      <h5 className="mb-3">Grupos musicales</h5>

      {/* Formulario de creación */}
      <form onSubmit={submit} className="track-card p-3 rounded-3 mb-4">
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label className="form-label">Nombre del grupo</label>
            <input className="form-control" value={form.nombre}
                   onChange={(e)=>setForm({...form, nombre:e.target.value})}
                   placeholder="Mi grupo musical"/>
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label">Tu usuario</label>
            <input className="form-control" value={form.ownerName}
                   onChange={(e)=>setForm({...form, ownerName:e.target.value})}
                   placeholder="@usuario o tu nombre"/>
          </div>
          <div className="col-12">
            <label className="form-label">Descripción</label>
            <textarea className="form-control" rows={2} value={form.descripcion}
                      onChange={(e)=>setForm({...form, descripcion:e.target.value})}
                      placeholder="¿Qué tipo de música/tareas tiene este grupo?"/>
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label">Género principal</label>
            <select className="form-select" value={form.genero}
                    onChange={(e)=>setForm({...form, genero:e.target.value})}>
              {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="col-12 col-md-4 d-flex align-items-center">
            <div className="form-check form-switch mt-4">
              <input id="grpPublicCreate" className="form-check-input" type="checkbox"
                     checked={form.isPublic} onChange={(e)=>setForm({...form, isPublic:e.target.checked})}/>
              <label className="form-check-label ms-2" htmlFor="grpPublicCreate">Público</label>
            </div>
          </div>
          <div className="col-12 col-md-4 d-flex align-items-end justify-content-md-end">
            <button className="btn btn-success w-100 w-md-auto">Crear grupo</button>
          </div>
        </div>
      </form>

      {/* Listado */}
      {grupos.length === 0 ? (
        <div className="alert alert-dark">Aún no hay grupos. Crea el primero arriba 👆</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {grupos.map((g) => (
            <div key={g.id} className="col">
              <div className="track-card p-3 rounded-3 h-100 d-flex flex-column">
                <div className="mb-2">
                  <div className="fw-semibold">{g.nombre}</div>
                  <small style={{ color:"var(--muted)" }}>
                    {g.genero} · {g.isPublic ? "Público" : "Privado"}
                  </small>
                </div>
                <div className="flex-grow-1">
                  <small style={{ color:"var(--muted)" }}>{g.descripcion || "Sin descripción"}</small>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <small style={{ color:"var(--muted)" }}>
                    Owner: {g.owner?.name} · Miembros: {g.miembros.length}
                  </small>
                  <button className="btn btn-outline-success btn-sm" onClick={()=>setOpenId(g.id)}>
                    Detalles
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {openId && (
        <GrupoDetalleModal
          groupId={openId}
          onClose={()=>setOpenId(null)}
          onChanged={refresh}
        />
      )}
    </div>
  );
}
