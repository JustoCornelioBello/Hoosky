// src/App.jsx
import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import RightPanel from "./components/RightPanel.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";

// Páginas
import Inicio from "./pages/Inicio.jsx";
import CrearPlaylist from "./pages/CrearPlaylist.jsx";
import Grupos from "./pages/Grupos.jsx";
import Videos from "./pages/Videos.jsx";
import Explorar from "./pages/Explorar.jsx";
import Configuracion from "./pages/Configuracion.jsx";
import Favoritos from "./pages/Favoritos.jsx";
import Seguidores from "./pages/Seguidores.jsx";
import Notificaciones from "./pages/Notificaciones.jsx";
import Podcast from "./pages/Podcast.jsx";
import Historial from "./pages/Historial.jsx";
import Radio from "./pages/Radio.jsx";
import Artistas from "./pages/Artistas.jsx";
import Albumes from "./pages/Albumes.jsx";
import Descargas from "./pages/Descargas.jsx";
import SubirMusica from "./pages/SubirMusica.jsx";
import Perfil from "./pages/Perfil.jsx";
import Buscar from "./pages/Buscar.jsx";
import Recomendaciones from "./pages/Recomendaciones.jsx";
import Playlists from "./pages/Playlists.jsx";
import PlaylistDetalle from "./pages/PlaylistDetalle.jsx";
import { ModalProvider } from "./context/ModalContext";
import ModalRoot from "./components/ModalRoot";





export default function App() {
  return (
    <div className="app-root  text-dark">
      {/* Navbar */}


        <Header />


        <div className="container-fluid main-shell">
          <div className="row g-0">
            {/* Sidebar */}
            <aside className="col-12 col-md-3 col-lg-2 border-end px-0 d-none d-md-block">
              <Sidebar />
            </aside>

            {/* Contenido principal con Router */}
            <main className="col-12 col-md-6 col-lg-7 px-3 px-md-4 py-3">
              <Suspense fallback={<LoadingScreen label="Cargando vista..." />}>
                <Routes>
                  <Route path="/" element={<Inicio />} />
                  <Route path="/crear-playlist" element={<CrearPlaylist />} />
                  <Route path="/grupos" element={<Grupos />} />
                  <Route path="/videos" element={<Videos />} />
                  <Route path="/explorar" element={<Explorar />} />
                  <Route path="/configuracion" element={<Configuracion />} />
                  <Route path="/favoritos" element={<Favoritos />} />
                  <Route path="/seguidores" element={<Seguidores />} />
                  <Route path="/playlists" element={<Playlists />} />
                  <Route path="/playlists/:id" element={<PlaylistDetalle />} />
                  <Route path="/notificaciones" element={<Notificaciones />} />
                  <Route path="/podcast" element={<Podcast />} />
                  <Route path="/historial" element={<Historial />} />
                  <Route path="/radio" element={<Radio />} />
                  <Route path="/artistas" element={<Artistas />} />
                  <Route path="/albumes" element={<Albumes />} />
                  <Route path="/descargas" element={<Descargas />} />
                  <Route path="/subir" element={<SubirMusica />} />
                  <Route path="/perfil" element={<Perfil />} />
                  <Route path="/buscar" element={<Buscar />} />
                  <Route path="/recomendaciones" element={<Recomendaciones />} />
                </Routes>
              </Suspense>
            </main>

            {/* Panel derecho */}
            <aside className="col-lg-3 d-none d-lg-block border-start px-0">
              <RightPanel />
            </aside>
          </div>
        </div>
    </div>
  );

}
