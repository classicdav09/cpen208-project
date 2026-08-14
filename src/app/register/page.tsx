"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [studentId, setStudentId] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId,
          fullName,
          email,
          password,
        }),
      });

      const data = await response.json();

      setMessage(data.message);

      if (data.success) {
        setStudentId("");
        setFullName("");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.error("Registration request failed:", error);

      setMessage("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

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
      {/* STS HEADER */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            fontSize: "72px",
            fontWeight: "900",
            letterSpacing: "-6px",
            lineHeight: "0.8",
          }}
        >
          sts
        </div>

        <div
          style={{
            fontSize: "14px",
            marginTop: "10px",
            lineHeight: "1.4",
            opacity: 0.9,
          }}
        >
          Students/Staff
          <br />
          <strong>Services</strong>
        </div>
      </div>

      {/* REGISTER CARD */}
      <div
        style={{
          width: "100%",
          maxWidth: "470px",
          background: "rgba(255, 255, 255, 0.10)",
          border: "1px solid rgba(255, 255, 255, 0.35)",
          borderRadius: "22px",
          padding: "35px 32px",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
          backdropFilter: "blur(12px)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "30px",
            marginBottom: "8px",
            fontWeight: "700",
          }}
        >
          Student Registration
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: "14px",
            opacity: 0.85,
            marginBottom: "28px",
          }}
        >
          Create your Student Management System account
        </p>

        <form onSubmit={handleRegister}>
          {/* STUDENT ID */}
          <div style={{ marginBottom: "18px" }}>
            <label
              htmlFor="studentId"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "8px",
              }}
            >
              Student ID
            </label>

            <input
              id="studentId"
              name="studentId"
              type="text"
              value={studentId}
              onChange={(event) => setStudentId(event.target.value)}
              placeholder="Enter your student ID"
              required
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.95)",
                color: "#111827",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* FULL NAME */}
          <div style={{ marginBottom: "18px" }}>
            <label
              htmlFor="fullName"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "8px",
              }}
            >
              Full Name
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your full name"
              required
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.95)",
                color: "#111827",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* EMAIL */}
          <div style={{ marginBottom: "18px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "8px",
              }}
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.95)",
                color: "#111827",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* PASSWORD */}
          <div style={{ marginBottom: "24px" }}>
            <label
              htmlFor="password"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "600",
                marginBottom: "8px",
              }}
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              required
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.95)",
                color: "#111827",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              background: "white",
              color: "#0733b8",
              fontSize: "16px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
            }}
          >
            {loading ? "Registering..." : "Create Account"}
          </button>
        </form>

        {/* MESSAGE */}
        {message && (
          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.15)",
              textAlign: "center",
              fontSize: "14px",
            }}
          >
            {message}
          </div>
        )}

        {/* LOGIN LINK */}
        <div
          style={{
            textAlign: "center",
            marginTop: "24px",
            fontSize: "14px",
          }}
        >
          Already have an account?{" "}
          <Link
            href="/login"
            style={{
              color: "white",
              fontWeight: "700",
              textDecoration: "underline",
            }}
          >
            Login here
          </Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          marginTop: "25px",
          fontSize: "12px",
          opacity: 0.75,
        }}
      >
        <div>© 2026 Student Management System</div>
        <div style={{ marginTop: "5px" }}>Powered By UGCS</div>
      </footer>
    </main>
  );
}