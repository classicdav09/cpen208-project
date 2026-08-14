"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed.");
        setLoading(false);
        return;
      }

      console.log("Logged-in student:", data.student);

      setMessage("Login successful.");

      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (error) {
      console.error("Login request failed:", error);
      setMessage("Unable to connect to the server.");
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #071b91 0%, #0827c7 50%, #00136b 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        color: "white",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          textAlign: "center",
        }}
      >
        <div style={{ marginBottom: "35px" }}>
          <div
            style={{
              fontSize: "80px",
              fontWeight: "900",
              lineHeight: "0.8",
              letterSpacing: "-8px",
            }}
          >
            sts
          </div>

          <div
            style={{
              fontSize: "14px",
              marginTop: "8px",
              opacity: 0.9,
            }}
          >
            Students/Staff
            <br />
            <strong>Services</strong>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "45px",
            marginBottom: "35px",
            fontSize: "18px",
          }}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <input
              type="radio"
              name="userType"
              defaultChecked
              style={{
                width: "22px",
                height: "22px",
                accentColor: "#00aaff",
              }}
            />
            Student
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <input
              type="radio"
              name="userType"
              style={{
                width: "22px",
                height: "22px",
                accentColor: "#00aaff",
              }}
            />
            Staff
          </label>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "15px" }}>
            <input
              id="studentId"
              name="studentId"
              type="text"
              value={studentId}
              onChange={(event) => setStudentId(event.target.value)}
              placeholder="Student ID"
              required
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "18px 20px",
                fontSize: "18px",
                color: "white",
                background: "transparent",
                border: "2px solid rgba(255,255,255,0.8)",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Pin"
              required
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "18px 20px",
                fontSize: "18px",
                color: "white",
                background: "transparent",
                border: "2px solid rgba(255,255,255,0.8)",
                outline: "none",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "18px",
              border: "none",
              background: "white",
              color: "#1232b8",
              fontSize: "18px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Logging in..." : "🔒 Login"}
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: "20px",
              fontSize: "16px",
            }}
          >
            {message}
          </p>
        )}

        <div
          style={{
            marginTop: "25px",
            fontSize: "16px",
          }}
        >
          Forgot Student ID or Pin?
        </div>

        <div
          style={{
            marginTop: "100px",
            fontSize: "13px",
            opacity: 0.8,
          }}
        >
          © 2026 Student Management System
          <br />
          Powered By UGCS
        </div>
      </div>
    </main>
  );
}