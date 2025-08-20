// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import { ModalProvider } from "./context/ModalContext.jsx";
import ModalRoot from "./components/ModalRoot.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ModalProvider>
        <App />
        {/* Modal global que escucha el contexto */}
        <ModalRoot />
      </ModalProvider>
    </BrowserRouter>
  </React.StrictMode>
);
