import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { verifySession } from "@/lib/session";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("student_session")?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Not authenticated.",
        },
        { status: 401 }
      );
    }

    const session = await verifySession(token);

    const result = await pool.query(
      `
      SELECT
          student_id,
          full_name,
          email
      FROM school.students
      WHERE student_id = $1
      `,
      [session.studentId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Student account not found.",
        },
        { status: 404 }
      );
    }

    const student = result.rows[0];

    return NextResponse.json({
      success: true,
      student: {
        studentId: student.student_id,
        fullName: student.full_name,
        email: student.email,
      },
    });
  } catch (error) {
    console.error("Authentication error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Invalid or expired session.",
      },
      { status: 401 }
    );
  }
}