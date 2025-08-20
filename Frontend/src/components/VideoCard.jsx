import React from "react";
import { FiThumbsUp, FiThumbsDown, FiMessageSquare, FiShare2, FiPlay } from "react-icons/fi";


function youTubeId(url) {
if (!url) return null;
try {
const u = new URL(url);
if (u.hostname.includes('youtu.be')) return u.pathname.slice(1);
if (u.hostname.includes('youtube.com')) return u.searchParams.get('v');
return null;
} catch { return null; }
}


export default function VideoCard({ video, onOpen, onShare }) {
const yid = youTubeId(video.url);
const thumb = video.thumb || (yid ? `https://img.youtube.com/vi/${yid}/hqdefault.jpg` : null);
return (
<div className="track-card p-2 rounded-3 h-100 d-flex flex-column">
<div className="position-relative rounded-3 overflow-hidden" style={{ aspectRatio: '16/9', background: '#222' }}>
{thumb ? (
<img src={thumb} alt={video.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
) : (
<div className="cover" style={{ width:'100%', height:'100%' }} />
)}
<button className="btn btn-success btn-sm rounded-circle position-absolute" style={{ bottom: 12, right: 12, width: 40, height: 40, display:'grid', placeItems:'center' }} onClick={() => onOpen(video)} aria-label="Reproducir">
<FiPlay />
</button>
</div>


<div className="mt-2 flex-grow-1 d-flex flex-column">
<div className="fw-semibold text-truncate" title={video.title}>{video.title}</div>
<small style={{ color:'var(--muted)' }} className="text-truncate">{video.artist} · {video.genre}</small>
<small style={{ color:'var(--muted)' }}>{video.views} vistas</small>


<div className="d-flex align-items-center gap-3 mt-2" >
<span className="icon-action d-inline-flex align-items-center gap-1" style={{fontSize: "0.9rem"}} title="Me gusta"><FiThumbsUp /> {video.likes}</span>
<span className="icon-action d-inline-flex align-items-center gap-1" title="No me gusta" style={{fontSize: "0.9rem"}}><FiThumbsDown /> {video.dislikes}</span>
<span className="icon-action d-inline-flex align-items-center gap-1" title="Comentarios" style={{fontSize: "0.9rem"}}><FiMessageSquare /> {video.comments?.length || 0}</span>
<button style={{fontSize: "0.5rem"}} className="btn btn-outline-success btn-sm ms-auto" onClick={() => onShare(video)}><FiShare2 className="me-1"/> Compartir</button>
</div>
</div>
</div>
);
}