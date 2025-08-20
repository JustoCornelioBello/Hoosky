// src/components/VideoPlayerModal.jsx
import React, { useEffect, useMemo, useState } from "react";
import { FiThumbsUp, FiThumbsDown, FiX, FiSend, FiShare2 } from "react-icons/fi";
import { getVideo, incViews, setVote, getVote, addComment } from "../services/videoService";

function isYouTube(url) {
    try {
        const u = new URL(url);
        return u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be");
    } catch {
        return false;
    }
}
function youTubeId(url) {
    try {
        const u = new URL(url);
        if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
        if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
        return null;
    } catch {
        return null;
    }
}

export default function VideoPlayerModal({ videoId, onClose, onChanged }) {
    const [video, setVideo] = useState(null);
    const [vote, setVoteState] = useState(null); // 'like' | 'dislike' | null
    const [comment, setComment] = useState("");
    const [user, setUser] = useState("");

    // Carga inicial + cuenta de vistas
    useEffect(() => {
        const v = getVideo(videoId);
        if (v) {
            setVideo(v);
            setVoteState(getVote(v.id));
            incViews(v.id);
            setVideo(getVideo(videoId)); // refresca vistas
        }
    }, [videoId]);

    const share = () => {
        const link = `${window.location.origin}/videos?v=${video?.id}`;
        if (navigator.share) {
            navigator
                .share({ title: video?.title, text: `${video?.artist} — ${video?.title}`, url: link })
                .catch(() => { });
        } else {
            navigator.clipboard?.writeText(link);
            alert("Enlace copiado al portapapeles");
        }
    };

    const onLike = (val) => {
        if (!video) return;
        const next = vote === val ? null : val; // toggle
        const r = setVote(video.id, next);
        setVoteState(r?.vote ?? next);
        setVideo(getVideo(video.id));
        onChanged?.();
    };

    const onSend = () => {
        if (!video) return;
        const t = comment.trim();
        const u = (user || "usuario").trim();
        if (!t) return;
        addComment(video.id, { user: u, text: t });
        setComment("");
        setVideo(getVideo(video.id));
        onChanged?.();
    };

    const player = useMemo(() => {
        if (!video?.url) return null;
        if (isYouTube(video.url)) {
            const id = youTubeId(video.url);
            const src = `https://www.youtube.com/embed/${id}`;
            return (
                <iframe
                    title={video.title}
                    src={src}
                    style={{ width: "100%", height: "360px", border: 0 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            );
        }
        return <video style={{ width: "100%", height: "auto" }} controls src={video.url} />;
    }, [video]);

    // ✅ Estos returns están DENTRO del componente
    if (!video) return null;

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-140 d-flex align-items-center justify-content-center overflow-y-auto"
            style={{ background: "rgba(0,0,0,.65)", zIndex: 3000 }}
        >
            <div className="track-card p-3 rounded-3" style={{ width: "min(980px, 95vw)" }}>
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                        <h5 className="m-0">{video.title}</h5>
                        <small style={{ color: "var(--muted)" }}>
                            {video.artist} · {video.genre} · {video.views} vistas
                        </small>
                    </div>
                    <button className="btn btn-outline-success btn-sm" onClick={onClose}>
                        <FiX /> Cerrar
                    </button>
                </div>

                <div style={{ height: "360px", marginBottom: "16px" }}>
                    {player}
                </div>


                <div className="d-flex align-items-center gap-2 mt-3" >
                    <button
                        className={`btn btn-sm ${vote === "like" ? "btn-success" : "btn-outline-success"}`}
                        onClick={() => onLike("like")}
                    >
                        <FiThumbsUp className="me-1" /> {video.likes}
                    </button>
                    <button
                        className={`btn btn-sm ${vote === "dislike" ? "btn-success" : "btn-outline-success"}`}
                        onClick={() => onLike("dislike")}
                    >
                        <FiThumbsDown className="me-1" /> {video.dislikes}
                    </button>
                    <button className="btn btn-outline-success btn-sm ms-auto" onClick={share}>
                        <FiShare2 className="me-1" /> Compartir
                    </button>
                </div>

                {/* Comentarios */}
                <div className="mt-3">
                    <h6 className="mb-2" style={{ color: "var(--muted)" }}>
                        Comentarios ({video.comments?.length || 0})
                    </h6>
                    <div className="row g-2">
                        <div className="col-md-3">
                            <input
                                className="form-control"
                                placeholder="Tu usuario"
                                value={user}
                                onChange={(e) => setUser(e.target.value)}
                            />
                        </div>
                        <div className="col-md-7">
                            <input
                                className="form-control"
                                placeholder="Escribe un comentario"
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                            />
                        </div>
                        <div className="col-md-2 d-grid">
                            <button className="btn btn-success" onClick={onSend}>
                                <FiSend className="me-1" /> Enviar
                            </button>
                        </div>
                    </div>

                    <div className="list-group mt-3">
                        {video.comments?.map((c) => (
                            <div
                                key={c.id}
                                className="list-group-item"
                                style={{ background: "transparent", color: "var(--text)", borderColor: "var(--divider)" }}
                            >
                                <div className="fw-semibold">{c.user}</div>
                                <div>{c.text}</div>
                                <small style={{ color: "var(--muted)" }}>{new Date(c.createdAt).toLocaleString()}</small>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
