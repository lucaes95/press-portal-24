"use server";

import { redirect } from "next/navigation";
import { db } from "@/utils/mysql";
import type { ResultSetHeader } from "mysql2";
import UseUserId from "../../_components/use-user-id";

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
  const tagsString = formData.get("tags") as string;

  const userId = await UseUserId();

  if (!userId) {
    return {
      message: "",
      error: "Devi essere autenticato per creare un articolo.",
    };
  }

  if (!title || !content) {
    return {
      message: "",
      error: "Titolo e contenuto sono obbligatori.",
    };
  }

  // pulizia tag: "pippo, #sanremo" -> ["pippo", "sanremo"]
  const tagsArray = tagsString
    ? tagsString
        .split(",")
        .map((tag) => tag.trim().replace(/#/g, ""))
        .filter(Boolean)
    : [];

  const tagsValue = tagsArray.length > 0 ? JSON.stringify(tagsArray) : null;

  try {
    const [result] = await db.query<ResultSetHeader>(
      `
      INSERT INTO Articles (id_user, title, subtitle, content, tags)
      VALUES (?, ?, ?, ?, ?)
      `,
      [userId, title, subtitle, content, tagsValue]
    );

    if (result.affectedRows === 0) {
      return {
        message: "",
        error: "L'articolo non è stato inserito.",
      };
    }
  } catch (err: unknown) {
    console.error("Errore durante la creazione dell'articolo:", err);
    return {
      message: "",
      error: "Si è verificato un errore durante la creazione dell'articolo.",
    };
  }

  // 👉 Importante: il redirect è FUORI dal try/catch
  redirect("/my-article");

  // non verrà mai eseguito, ma serve per il tipo Promise<FormState>
  return { message: "Articolo creato", error: "" };
};

