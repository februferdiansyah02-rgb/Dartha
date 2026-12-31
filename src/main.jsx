import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { KontenProvider } from "./data/konten.jsx";
import { AdminProvider } from "./admin/auth.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <KontenProvider>
      <AdminProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </AdminProvider>
    </KontenProvider>
  </StrictMode>
);
