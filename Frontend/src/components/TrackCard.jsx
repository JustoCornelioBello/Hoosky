import React from "react";
import { FiPlay, FiHeart, FiDownload, FiShare2 } from "react-icons/fi";


export default function TrackCard({ track }) {
  return (
    <div className="track-card p-3 rounded-3 border hover-lift d-flex flex-column gap-3">
      {/* Portada */}
      <div
        className="cover rounded-3 bg-light mx-auto"
        style={{ width: 120, height: 120 }}
      ></div>

      {/* Info */}
      <div className="text-center">
        <div className="fw-semibold">{track.title}</div>
        <small className="text-secondary">{track.artist}</small>
      </div>

      {/* Botones */}
      <div className="d-flex justify-content-center gap-2">
        <button className="btn btn-outline-success text-white btn-sm" aria-label="Reproducir">
          <FiPlay />
        </button>
        <button className="btn text-white  btn-outline-dark btn-sm" aria-label="Me gusta">
          <FiHeart />
        </button>
        <button className="btn text-white  btn-outline-dark btn-sm" aria-label="Compartir">
          <FiShare2 />
        </button>
        <button className="btn text-white  btn-outline-dark btn-sm" aria-label="Descargar">
          <FiDownload />
        </button>
      </div>
    </div>
  );
}