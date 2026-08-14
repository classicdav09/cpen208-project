/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { verifySession } from "@/lib/session";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("student_session")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Not authenticated." },
        { status: 401 }
      );
    }

    const session = await verifySession(token);

    const result = await pool.query(
      `SELECT school.get_outstanding_fees() AS fees`
    );

    const allFees = result.rows[0].fees;

    const studentFee = allFees.find(
      (fee: any) =>
        String(fee.student_id) === String(session.studentId)
    );

    return NextResponse.json({
      success: true,
      fee: studentFee || null,
    });
  } catch (error) {
    console.error("Fees error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load fees.",
      },
      { status: 500 }
    );
  }
}