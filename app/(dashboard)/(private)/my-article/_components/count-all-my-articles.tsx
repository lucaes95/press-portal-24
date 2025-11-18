// countAllArticles.ts
import { db } from "@/utils/mysql";
import UseUserId from "./use-user-id";
import type { RowDataPacket } from "mysql2";

interface CountRow extends RowDataPacket {
  total: number;
}

const countAllArticles = async (): Promise<number> => {
  const userId = await UseUserId();

  // se per qualche motivo l'utente non è loggato, restituiamo 0
  if (!userId) {
    return 0;
  }

  const [rows] = await db.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM Articles WHERE id_user = ?",
    [userId]
  );

  const total = rows[0]?.total ?? 0;

  return total;
};

export default countAllArticles;
