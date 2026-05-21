"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ background: "#060608", margin: 0, fontFamily: "sans-serif" }}>
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <div style={{ textAlign: "center", maxWidth: "400px" }}>
            <p style={{ fontSize: "3rem", fontWeight: 700, color: "#E8A000", margin: "0 0 8px" }}>Oops</p>
            <p style={{ fontSize: "1.2rem", color: "#F2F2F2", margin: "0 0 8px" }}>Something went wrong</p>
            <p style={{ fontSize: "0.875rem", color: "#888899", margin: "0 0 24px" }}>
              An unexpected error occurred. Please try again.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                onClick={reset}
                style={{ background: "#E8A000", color: "#000", fontWeight: 700, border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontSize: "0.875rem" }}
              >
                Try again
              </button>
              <a href="/" style={{ color: "#888899", textDecoration: "none", display: "flex", alignItems: "center", fontSize: "0.875rem" }}>
                Go Home
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
