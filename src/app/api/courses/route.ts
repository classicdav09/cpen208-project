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
          c.course_id,
          c.course_code,
          c.course_name,
          c.credit_hours,
          ce.semester,
          ce.academic_year
      FROM school.course_enrollments ce
      JOIN school.courses c
          ON ce.course_id = c.course_id
      WHERE ce.student_id = $1
      ORDER BY
          ce.academic_year,
          ce.semester,
          c.course_code
      `,
      [session.studentId]
    );

    return NextResponse.json({
      success: true,
      courses: result.rows,
    });
  } catch (error) {
    console.error("Courses error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load courses.",
      },
      { status: 500 }
    );
  }
}