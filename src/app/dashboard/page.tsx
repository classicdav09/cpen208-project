/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const [student, setStudent] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [fee, setFee] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const studentRes = await fetch("/api/me");
        const studentData = await studentRes.json();

        if (!studentRes.ok || !studentData.student) {
          router.push("/login");
          return;
        }

        setStudent(studentData.student);

        const coursesRes = await fetch("/api/courses");
        const coursesData = await coursesRes.json();

        if (coursesRes.ok) {
          setCourses(coursesData.courses || []);
        }

        const feesRes = await fetch("/api/fees");
        const feesData = await feesRes.json();

        if (feesRes.ok) {
          setFee(feesData.fee || feesData.fees?.[0] || null);
        }
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [router]);

  function handleLogout() {
    router.push("/login");
  }

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #001f8f 0%, #0047d9 50%, #007bff 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.12)",
            padding: "40px 60px",
            borderRadius: "20px",
            textAlign: "center",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              fontSize: "40px",
              marginBottom: "15px",
            }}
          >
            ⏳
          </div>

          <h2 style={{ margin: 0 }}>Loading Dashboard...</h2>

          <p style={{ opacity: 0.8 }}>
            Please wait while we load your information.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #001f8f 0%, #0047d9 50%, #007bff 100%)",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#ffffff",
        padding: "30px 20px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "20px",
            padding: "20px 25px",
            backdropFilter: "blur(10px)",
            marginBottom: "25px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "32px",
                fontWeight: "900",
                letterSpacing: "-2px",
              }}
            >
              sts
            </div>

            <div
              style={{
                fontSize: "11px",
                lineHeight: "14px",
                opacity: 0.85,
              }}
            >
              Students/Staff
              <br />
              Services
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <h1
              style={{
                margin: 0,
                fontSize: "24px",
              }}
            >
              Student Dashboard
            </h1>

            <p
              style={{
                margin: "5px 0 0",
                opacity: 0.8,
                fontSize: "14px",
              }}
            >
              Welcome back to your student portal
            </p>
          </div>
        </header>

        {/* WELCOME CARD */}
        <section
          style={{
            background: "rgba(255,255,255,0.96)",
            color: "#10204a",
            borderRadius: "20px",
            padding: "25px",
            marginBottom: "25px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.18)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 5px",
                  color: "#64748b",
                  fontSize: "14px",
                }}
              >
                Welcome back,
              </p>

              <h2
                style={{
                  margin: 0,
                  fontSize: "28px",
                  color: "#002b8f",
                }}
              >
                {student?.name || "Student"}
              </h2>
            </div>

            <div
              style={{
                background: "#e8f1ff",
                color: "#0047d9",
                padding: "10px 16px",
                borderRadius: "30px",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              🎓 Student
            </div>
          </div>
        </section>

        {/* INFORMATION CARDS */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginBottom: "25px",
          }}
        >
          {/* STUDENT INFORMATION */}
          <div
            style={{
              background: "rgba(255,255,255,0.96)",
              color: "#172554",
              borderRadius: "20px",
              padding: "25px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                fontSize: "30px",
                marginBottom: "10px",
              }}
            >
              👤
            </div>

            <h2
              style={{
                margin: "0 0 20px",
                color: "#0038a8",
              }}
            >
              Student Information
            </h2>

            <div style={{ marginBottom: "12px" }}>
              <span style={{ color: "#64748b", fontSize: "13px" }}>
                Student ID
              </span>

              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "17px",
                  marginTop: "3px",
                }}
              >
                {student?.student_id || student?.studentId || "N/A"}
              </div>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <span style={{ color: "#64748b", fontSize: "13px" }}>
                Full Name
              </span>

              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "17px",
                  marginTop: "3px",
                }}
              >
                {student?.name || "N/A"}
              </div>
            </div>

            <div>
              <span style={{ color: "#64748b", fontSize: "13px" }}>
                Email
              </span>

              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "15px",
                  marginTop: "3px",
                  wordBreak: "break-word",
                }}
              >
                {student?.email || "N/A"}
              </div>
            </div>
          </div>

          {/* COURSES SUMMARY */}
          <div
            style={{
              background: "rgba(255,255,255,0.96)",
              color: "#172554",
              borderRadius: "20px",
              padding: "25px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                fontSize: "30px",
                marginBottom: "10px",
              }}
            >
              📚
            </div>

            <h2
              style={{
                margin: "0 0 10px",
                color: "#0038a8",
              }}
            >
              My Courses
            </h2>

            <div
              style={{
                fontSize: "42px",
                fontWeight: "900",
                color: "#0047d9",
              }}
            >
              {courses.length}
            </div>

            <p
              style={{
                margin: 0,
                color: "#64748b",
              }}
            >
              Registered courses
            </p>
          </div>

          {/* FEES SUMMARY */}
          <div
            style={{
              background: "rgba(255,255,255,0.96)",
              color: "#172554",
              borderRadius: "20px",
              padding: "25px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                fontSize: "30px",
                marginBottom: "10px",
              }}
            >
              💰
            </div>

            <h2
              style={{
                margin: "0 0 10px",
                color: "#0038a8",
              }}
            >
              Outstanding Fees
            </h2>

            <div
              style={{
                fontSize: "30px",
                fontWeight: "900",
                color:
                  Number(fee?.outstanding || fee?.amount || 0) > 0
                    ? "#dc2626"
                    : "#16a34a",
              }}
            >
              {Number(fee?.outstanding || fee?.amount || 0) > 0
                ? `GH₵ ${Number(
                    fee?.outstanding || fee?.amount || 0
                  ).toFixed(2)}`
                : "GH₵ 0.00"}
            </div>

            <p
              style={{
                margin: 0,
                color: "#64748b",
              }}
            >
              Current balance
            </p>
          </div>
        </section>

        {/* COURSES */}
        <section
          style={{
            background: "rgba(255,255,255,0.96)",
            color: "#172554",
            borderRadius: "20px",
            padding: "25px",
            marginBottom: "25px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.16)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  color: "#0038a8",
                  fontSize: "24px",
                }}
              >
                📚 My Courses
              </h2>

              <p
                style={{
                  color: "#64748b",
                  margin: "5px 0 0",
                }}
              >
                Your registered courses
              </p>
            </div>

            <div
              style={{
                background: "#e8f1ff",
                color: "#0047d9",
                padding: "8px 14px",
                borderRadius: "20px",
                fontWeight: "bold",
              }}
            >
              {courses.length} Courses
            </div>
          </div>

          {courses.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "15px",
              }}
            >
              {courses.map((course, index) => (
                <div
                  key={course.id || index}
                  style={{
                    border: "1px solid #dbeafe",
                    borderRadius: "15px",
                    padding: "18px",
                    background: "#f8fbff",
                  }}
                >
                  <div
                    style={{
                      color: "#0047d9",
                      fontWeight: "900",
                      fontSize: "15px",
                      marginBottom: "6px",
                    }}
                  >
                    {course.code ||
                      course.course_code ||
                      `COURSE ${index + 1}`}
                  </div>

                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "16px",
                      color: "#172554",
                    }}
                  >
                    {course.name ||
                      course.course_name ||
                      course.title ||
                      "Course"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "30px",
                background: "#f8fafc",
                borderRadius: "15px",
                color: "#64748b",
              }}
            >
              No courses found.
            </div>
          )}
        </section>

        {/* FEES */}
        <section
          style={{
            background: "rgba(255,255,255,0.96)",
            color: "#172554",
            borderRadius: "20px",
            padding: "25px",
            marginBottom: "25px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.16)",
          }}
        >
          <h2
            style={{
              margin: "0 0 20px",
              color: "#0038a8",
            }}
          >
            💰 Fee Information
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "15px",
            }}
          >
            <div
              style={{
                padding: "20px",
                borderRadius: "15px",
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  color: "#64748b",
                  marginBottom: "5px",
                }}
              >
                Outstanding Balance
              </div>

              <div
                style={{
                  fontSize: "25px",
                  fontWeight: "900",
                  color:
                    Number(fee?.outstanding || fee?.amount || 0) > 0
                      ? "#dc2626"
                      : "#16a34a",
                }}
              >
                {Number(fee?.outstanding || fee?.amount || 0) > 0
                  ? `GH₵ ${Number(
                      fee?.outstanding || fee?.amount || 0
                    ).toFixed(2)}`
                  : "GH₵ 0.00"}
              </div>
            </div>

            <div
              style={{
                padding: "20px",
                borderRadius: "15px",
                background:
                  Number(fee?.outstanding || fee?.amount || 0) > 0
                    ? "#fff1f2"
                    : "#f0fdf4",
                border:
                  Number(fee?.outstanding || fee?.amount || 0) > 0
                    ? "1px solid #fecdd3"
                    : "1px solid #bbf7d0",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  color: "#64748b",
                  marginBottom: "5px",
                }}
              >
                Status
              </div>

              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "900",
                  color:
                    Number(fee?.outstanding || fee?.amount || 0) > 0
                      ? "#dc2626"
                      : "#16a34a",
                }}
              >
                {Number(fee?.outstanding || fee?.amount || 0) > 0
                  ? "Payment Required"
                  : "Paid / No Outstanding Fees"}
              </div>
            </div>
          </div>
        </section>

        {/* LOGOUT */}
        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={handleLogout}
            style={{
              background: "#ffffff",
              color: "#dc2626",
              border: "none",
              padding: "13px 35px",
              borderRadius: "30px",
              fontSize: "15px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            🔒 Logout
          </button>
        </div>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            padding: "20px",
            opacity: 0.8,
            fontSize: "13px",
          }}
        >
          <div>© 2026 Student Management System</div>
          <div style={{ marginTop: "5px" }}>
            Powered by UGCS
          </div>
        </footer>
      </div>
    </main>
  );
}