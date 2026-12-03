"use client";

/** Last-resort screen if the app crashes: a readable message and a way out, never a blank page. */
export default function GlobalError() {
  return (
    <html lang="ro">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#07090d",
          color: "#ecebe4",
          fontFamily: "system-ui, sans-serif",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div>
          <p style={{ fontSize: "1.5rem", fontWeight: 700, margin: 0 }}>
            tabtech<span style={{ color: "#d4ff3a" }}>.ro</span>
          </p>
          <p style={{ opacity: 0.7, margin: "1rem 0 1.5rem" }}>Pagina nu s-a încărcat corect.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              background: "#d4ff3a",
              color: "#07090d",
              border: 0,
              borderRadius: 999,
              padding: "0.8rem 1.4rem",
              fontWeight: 600,
              fontSize: "1rem",
            }}
          >
            Reîncarcă
          </button>
          <p style={{ opacity: 0.7, marginTop: "1.5rem" }}>
            Sau scrie-ne la <a href="mailto:contact@tabtech.ro" style={{ color: "#d4ff3a" }}>contact@tabtech.ro</a>
          </p>
        </div>
      </body>
    </html>
  );
}
