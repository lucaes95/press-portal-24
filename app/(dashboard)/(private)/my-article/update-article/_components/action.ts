"use server";

import { redirect } from "next/navigation";
import { db } from "@/utils/mysql";
import type { ResultSetHeader } from "mysql2";

export type FormState = {
  message: string;
  error: string;
};

export const confirmAction = async (
  _prevState: FormState,
  formData: FormData
): Promise<FormState> => {
  const title = formData.get("title") as string;
  const subtitle = formData.get("subtitle") as string;
  const content = formData.get("content") as string;
  const lastdate = formData.get("lastdate") as string;
  const tagsString = formData.get("tags") as string;
  const articleId = formData.get("id_article") as string;

  // Validazioni base
  if (!articleId) {
    return { message: "", error: "ID articolo mancante." };
  }

  if (!title || !content) {
    return {
      message: "",
      error: "Titolo e contenuto sono obbligatori.",
    };
  }

  // Converte "tag1, tag2, tag3" → ["tag1", "tag2", "tag3"]
  const tagsArray = tagsString
    ? tagsString.split(",").map((tag) => tag.trim()).filter(Boolean)
    : [];

  // Se vuoi salvare null quando non ci sono tag:
  const tagsValue = tagsArray.length > 0 ? JSON.stringify(tagsArray) : null;

  // Se lastdate è vuota, salviamo null
  const lastdateValue = lastdate && lastdate.trim() !== "" ? lastdate : null;

  try {
    const [result] = await db.query<ResultSetHeader>(
      `
      UPDATE Articles
      SET title = ?, subtitle = ?, content = ?, lastdate = ?, tags = ?
      WHERE id_article = ?
      `,
      [title, subtitle, content, lastdateValue, tagsValue, articleId]
    );

    if (result.affectedRows === 0) {
      // Nessun articolo aggiornato (ID inesistente?)
      return {
        message: "",
        error: "Nessun articolo trovato con questo ID.",
      };
    }

    // Tutto ok → redirect
    redirect("/my-article");

    // Questa riga non viene mai eseguita, ma serve per soddisfare il tipo Promise<FormState>
    return { message: "Articolo aggiornato", error: "" };
  } catch (err) {
    console.error("Errore durante l'aggiornamento dell'articolo:", err);
    return {
      message: "",
      error: "Si è verificato un errore durante l'aggiornamento dell'articolo.",
    };
  }
};
