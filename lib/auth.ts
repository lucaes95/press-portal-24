// lib/auth.ts
"use server";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { db } from "@/utils/mysql";
import type { RowDataPacket } from "mysql2";

interface UserRow extends RowDataPacket {
  id: number;
  email: string;
  name: string | null;
}

type JwtPayload = {
  userId: number;
  email: string;
  iat: number;
  exp: number;
};

export async function getCurrentUser(): Promise<UserRow | null> {
  const cookieStore = cookies();
  const token = cookieStore.get("auth")?.value;

  if (!token) {
    return null;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("JWT_SECRET mancante nelle env");
    return null;
  }

  try {
    const payload = jwt.verify(token, secret) as JwtPayload;

    const [rows] = await db.query<UserRow[]>(
      "SELECT id, email, name FROM Users WHERE id = ?",
      [payload.userId]
    );

    if (!rows || rows.length === 0) {
      return null;
    }

    return rows[0];
  } catch (err) {
    console.error("Errore verifica JWT / getCurrentUser:", err);
    return null;
  }
}
