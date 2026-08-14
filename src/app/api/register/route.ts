import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { pool } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const studentId = body.studentId?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password;

    if (!studentId || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Student ID, email and password are required.",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 6 characters.",
        },
        { status: 400 }
      );
    }

    const studentResult = await pool.query(
      `
      SELECT student_id, full_name, email
      FROM school.students
      WHERE student_id = $1
        AND LOWER(email) = $2
      `,
      [studentId, email]
    );

    if (studentResult.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Student ID and email do not match our records.",
        },
        { status: 404 }
      );
    }

    const existingAccount = await pool.query(
      `
      SELECT account_id
      FROM school.student_accounts
      WHERE student_id = $1
      `,
      [studentId]
    );

    if (existingAccount.rows.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "An account already exists for this student.",
        },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await pool.query(
      `
      INSERT INTO school.student_accounts
          (student_id, password_hash)
      VALUES
          ($1, $2)
      `,
      [studentId, passwordHash]
    );

    return NextResponse.json({
      success: true,
      message: "Registration successful.",
    });
  } catch (error) {
    console.error("Registration error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong during registration.",
      },
      { status: 500 }
    );
  }
}