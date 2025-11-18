// lib/users.ts
import { db } from "@/utils/mysql";
import bcrypt from "bcryptjs";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

export type DBUser = {
  id: number;
  email: string;
  password_hash: string;
  name: string | null;
  created_at: Date;
};

// estendiamo RowDataPacket così mysql2 conosce la forma delle righe
type DBUserRow = DBUser & RowDataPacket;

export async function findUserByEmail(email: string): Promise<DBUser | null> {
  const [rows] = await db.query<DBUserRow[]>(
    "SELECT * FROM Users WHERE email = ?",
    [email]
  );

  if (!rows || rows.length === 0) return null;
  return rows[0];
}

export async function createUser(
  email: string,
  password: string,
  name?: string
) {
  const existing = await findUserByEmail(email);
  if (existing) {
    throw new Error("Email already registered");
  }

  const password_hash = await bcrypt.hash(password, 10);

  const [result] = await db.query<ResultSetHeader>(
    "INSERT INTO Users (email, password_hash, name) VALUES (?, ?, ?)",
    [email, password_hash, name ?? null]
  );

  return {
    id: result.insertId,
    email,
    name: name ?? null,
  };
}
