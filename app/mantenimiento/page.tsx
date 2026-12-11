import type { Metadata } from "next";

// Página de "revisión técnica": texto puro, sin imágenes ni videos, para que
// entrar al sitio no descargue nada. Se activa con el rewrite de next.config.ts
// (constante MAINTENANCE). Colores de la paleta: #000, #E6EEF2, #ABF760, #A5A8B1.
export const metadata: Metadata = {
  title: "LABITCONF 26 — Sitio en revisión técnica",
  robots: { index: false, follow: false },
};

export default function Mantenimiento() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "#E6EEF2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
        fontFamily: "var(--font-neue-machina), system-ui, sans-serif",
      }}
    >
      <p style={{ color: "#ABF760", fontWeight: 900, letterSpacing: "0.12em", fontSize: "0.9rem" }}>
        LABITCONF 26
      </p>
      <h1 style={{ fontWeight: 900, fontSize: "clamp(1.8rem, 6vw, 3.5rem)", margin: "1rem 0" }}>
        Sitio en revisión técnica
      </h1>
      <p style={{ color: "#A5A8B1", fontWeight: 300, maxWidth: "32rem", lineHeight: 1.6 }}>
        Estamos haciendo ajustes y volvemos muy pronto. Gracias por tu paciencia.
      </p>
      <p style={{ color: "#A5A8B1", fontWeight: 300, marginTop: "1.5rem", fontSize: "0.85rem" }}>
        Site under technical review. We&apos;ll be back shortly.
      </p>
    </main>
  );
}
