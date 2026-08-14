import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";
import { createSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const studentId = body.studentId?.trim();
    const password = body.password;

    if (!studentId || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Student ID and password are required.",
        },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `
      SELECT
          sa.student_id,
          sa.password_hash,
          s.full_name,
          s.email
      FROM school.student_accounts sa
      JOIN school.students s
          ON sa.student_id = s.student_id
      WHERE sa.student_id = $1
      `,
      [studentId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid student ID or password.",
        },
        { status: 401 }
      );
    }

    const account = result.rows[0];

    const passwordMatches = await bcrypt.compare(
      password,
      account.password_hash
    );

    if (!passwordMatches) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid student ID or password.",
        },
        { status: 401 }
      );
    }

    const sessionToken = await createSession(account.student_id);

const response = NextResponse.json({
  success: true,
  message: "Login successful.",
  student: {
    studentId: account.student_id,
    fullName: account.full_name,
    email: account.email,
  },
});

response.cookies.set("student_session", sessionToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60 * 24,
  path: "/",
});

return response;
  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong during login.",
      },
      { status: 500 }
    );
  }
}