import React, { useEffect, useMemo, useState } from "react";
import {
  getGrupo,
  updateGrupo,
  deleteGrupo,
  sendInvite,
  acceptInvite,
  rejectInvite,
  removeMember,
} from "../services/gruposService";

const GENRES = ["General","Pop","Reggaetón","Bachata","Salsa","Trap","Lo-fi","Afrobeats","Electrónica","Rock","Hip-Hop"];

export default function GrupoDetalleModal({ groupId, onClose, onChanged }) {
  const [grupo, setGrupo] = useState(null);
  const [local, setLocal] = useState(null);
  const [inviteUser, setInviteUser] = useState("");

  useEffect(() => {
    const g = getGrupo(groupId);
    setGrupo(g);
    setLocal(g ? { ...g } : null);
  }, [groupId]);

  const miembros = useMemo(() => grupo?.miembros || [], [grupo]);
  const solicitudes = useMemo(() => grupo?.solicitudes || [], [grupo]);

  if (!local) {
    return (
      <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background:"rgba(0,0,0,.65)", zIndex: 2000 }}>
        <div className="track-card p-4 rounded-3" style={{ width: "min(720px, 92vw)" }}>
          <div className="text-center">Cargando…</div>
        </div>
      </div>
    );
  }

  const onSave = () => {
    updateGrupo(grupo.id, {
      nombre: local.nombre.trim(),
      descripcion: (local.descripcion || "").trim(),
      genero: local.genero,
      isPublic: !!local.isPublic,
    });
    onChanged?.();
  };

  const onDelete = () => {
    if (confirm(`¿Eliminar el grupo "${grupo.nombre}"? Esta acción no se puede deshacer.`)) {
      deleteGrupo(grupo.id);
      onChanged?.();
      onClose?.();
    }
  };

  const onInvite = () => {
    const v = inviteUser.trim();
    if (!v) return;
    sendInvite(grupo.id, v);
    setInviteUser("");
    onChanged?.();
  };

  const onAccept = (id) => { acceptInvite(grupo.id, id); onChanged?.(); };
  const onReject = (id) => { rejectInvite(grupo.id, id); onChanged?.(); };
  const onRemove = (mid) => { removeMember(grupo.id, mid); onChanged?.(); };

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background:"rgba(0,0,0,.65)", zIndex: 2000 }}>
      <div className="track-card p-4 rounded-3" style={{ width: "min(860px, 95vw)" }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="m-0">{grupo.nombre}</h5>
            <small style={{ color: "var(--muted)" }}>
              Propietario: {grupo.owner?.name} · {grupo.isPublic ? "Público" : "Privado"}
            </small>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-success btn-sm" onClick={onClose}>Cerrar</button>
            <button className="btn btn-outline-success btn-sm" onClick={onDelete}>Eliminar</button>
          </div>
        </div>

        {/* Tabs simples (info / miembros / solicitudes) */}
        <div className="row g-4">
          {/* Columna izquierda: Info del grupo */}
          <div className="col-12 col-md-6">
            <div className="track-card p-3 rounded-3">
              <h6 className="mb-3" style={{ color: "var(--muted)" }}>Información</h6>

              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input className="form-control" value={local.nombre} onChange={(e)=>setLocal({...local, nombre:e.target.value})}/>
              </div>

              <div className="mb-3">
                <label className="form-label">Descripción</label>
                <textarea className="form-control" rows={3} value={local.descripcion} onChange={(e)=>setLocal({...local, descripcion:e.target.value})}/>
              </div>

              <div className="mb-3">
                <label className="form-label">Género</label>
                <select className="form-select" value={local.genero} onChange={(e)=>setLocal({...local, genero: e.target.value})}>
                  {GENRES.map(g=> <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div className="form-check form-switch mb-3">
                <input id="grpPublic" className="form-check-input" type="checkbox" checked={!!local.isPublic} onChange={(e)=>setLocal({...local, isPublic: e.target.checked})}/>
                <label className="form-check-label" htmlFor="grpPublic">Público</label>
              </div>

              <button className="btn btn-success" onClick={onSave}>Guardar cambios</button>
            </div>
          </div>

          {/* Columna derecha: Miembros e invitaciones */}
          <div className="col-12 col-md-6">
            <div className="track-card p-3 rounded-3 mb-4">
              <h6 className="mb-3" style={{ color: "var(--muted)" }}>Miembros ({miembros.length})</h6>
              {miembros.length === 0 ? (
                <div className="text-secondary">Aún no hay miembros.</div>
              ) : (
                <ul className="list-group">
                  {miembros.map(m => (
                    <li key={m.id} className="list-group-item d-flex justify-content-between align-items-center"
                        style={{ background:"transparent", color:"var(--text)", borderColor:"var(--divider)" }}>
                      <span>{m.name}</span>
                      <button className="btn btn-outline-success btn-sm" onClick={()=>onRemove(m.id)}>Quitar</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="track-card p-3 rounded-3">
              <h6 className="mb-3" style={{ color: "var(--muted)" }}>Invitar usuarios</h6>
              <div className="input-group mb-3 search-box">
                <span className="input-group-text">@</span>
                <input className="form-control" placeholder="Usuario o email"
                       value={inviteUser} onChange={(e)=>setInviteUser(e.target.value)} />
                <button className="btn btn-success" onClick={onInvite}>Enviar</button>
              </div>

              <h6 className="mb-2" style={{ color: "var(--muted)" }}>Solicitudes</h6>
              {solicitudes.length === 0 ? (
                <div className="text-secondary">No hay solicitudes aún.</div>
              ) : (
                <ul className="list-group">
                  {solicitudes.map(s => (
                    <li key={s.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                        style={{ background:"transparent", color:"var(--text)", borderColor:"var(--divider)" }}>
                      <div>
                        <div className="fw-semibold">{s.user}</div>
                        <small style={{ color:"var(--muted)" }}>
                          Estado: {s.status}
                        </small>
                      </div>
                      <div className="d-flex gap-2">
                        {s.status === "pending" ? (
                          <>
                            <button className="btn btn-success btn-sm" onClick={()=>onAccept(s.id)}>Aceptar</button>
                            <button className="btn btn-outline-success btn-sm" onClick={()=>onReject(s.id)}>Rechazar</button>
                          </>
                        ) : (
                          <span className="badge bg-success-subtle border border-success-subtle text-success">{s.status}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
