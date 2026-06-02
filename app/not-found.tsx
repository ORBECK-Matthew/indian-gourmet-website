import Link from "next/link";

export default function RootNotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: "4rem", fontWeight: 600, margin: 0 }}>404</h1>
      <p style={{ color: "#888", margin: 0 }}>Page introuvable</p>
      <Link
        href="/fr"
        style={{
          fontSize: "0.85rem",
          color: "inherit",
          textDecoration: "underline",
        }}
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
