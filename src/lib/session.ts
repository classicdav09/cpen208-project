import { SignJWT, jwtVerify } from "jose";

const secret = process.env.SESSION_SECRET;

if (!secret) {
  throw new Error("SESSION_SECRET is not configured.");
}

const encodedKey = new TextEncoder().encode(secret);

export async function createSession(studentId: string) {
  return new SignJWT({ studentId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(encodedKey);
}

export async function verifySession(token: string) {
  const { payload } = await jwtVerify(token, encodedKey);

  return payload as {
    studentId: string;
  };
}