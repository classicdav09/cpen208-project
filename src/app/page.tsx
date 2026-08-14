"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #061a78 0%, #082bb8 45%, #004cff 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 20px",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* STS LOGO */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "35px",
        }}
      >
        <div
          style={{
            fontSize: "90px",
            fontWeight: "900",
            letterSpacing: "-8px",
            lineHeight: "0.8",
          }}
        >
          sts
        </div>

        <div
          style={{
            fontSize: "15px",
            marginTop: "12px",
            lineHeight: "1.5",
            opacity: 0.9,
          }}
        >
          Students/Staff
          <br />
          <strong>Services</strong>
        </div>
      </div>

      {/* WELCOME CARD */}
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          background: "rgba(255, 255, 255, 0.10)",
          border: "1px solid rgba(255, 255, 255, 0.35)",
          borderRadius: "24px",
          padding: "45px 35px",
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
          backdropFilter: "blur(12px)",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            margin: "0 0 12px",
            fontWeight: "700",
          }}
        >
          Welcome
        </h1>

        <p
          style={{
            fontSize: "16px",
            lineHeight: "1.6",
            opacity: 0.9,
            marginBottom: "35px",
          }}
        >
          Welcome to the Student Management System.
          <br />
          Please choose an option below to continue.
        </p>

        {/* LOGIN BUTTON */}
        <Link
          href="/login"
          style={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            padding: "16px",
            marginBottom: "15px",
            borderRadius: "10px",
            background: "white",
            color: "#0733b8",
            textDecoration: "none",
            fontSize: "17px",
            fontWeight: "700",
            boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
          }}
        >
          🔐 Login
        </Link>

        {/* REGISTER BUTTON */}
        <Link
          href="/register"
          style={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            padding: "16px",
            borderRadius: "10px",
            background: "rgba(255, 255, 255, 0.15)",
            color: "white",
            textDecoration: "none",
            fontSize: "17px",
            fontWeight: "700",
            border: "1px solid rgba(255,255,255,0.6)",
          }}
        >
          📝 Register
        </Link>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          marginTop: "35px",
          fontSize: "12px",
          opacity: 0.75,
        }}
      >
        <div>© 2026 Student Management System</div>

        <div style={{ marginTop: "5px" }}>
          Powered By UGCS
        </div>
      </footer>
    </main>
  );
}