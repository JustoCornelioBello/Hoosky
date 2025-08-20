import React from "react";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { useFakeFetch } from "../hooks/useFakeFetch.js";
import { FiUpload } from "react-icons/fi";


export default function SubirMusica() {
const { data, loading } = useFakeFetch(() => ({ ok: true }), [], 500);
if (loading || !data) return <LoadingScreen label="Preparando subida..." />;


return (
<div className="animate-fade-in">
<div className="d-flex align-items-center gap-2 mb-3">
<FiUpload className="text-success" />
<h5 className="m-0">Subir música</h5>
</div>
<div className="p-3 border rounded-3 bg-light-subtle">
<p className="mb-2">Arrastra y suelta tus archivos o selecciona desde tu dispositivo.</p>
<input type="file" multiple className="form-control" />
<small className="text-secondary">Formatos soportados: MP3, WAV, FLAC (máx. 100MB por archivo).</small>
</div>
<div className="form-check form-switch mt-3">
<input className="form-check-input" type="checkbox" id="publicSwitch" defaultChecked />
<label className="form-check-label" htmlFor="publicSwitch">Hacer público al finalizar</label>
</div>
<button className="btn btn-success mt-3">Subir</button>
</div>
);
}