"use server";

import { db } from "@/utils/mysql";
import type { ResultSetHeader } from "mysql2";

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function DeleteArticle({ searchParams }: Props) {
  const idParam = searchParams.id_article;

  // Normalizziamo l'id dell'articolo (string | string[] | undefined → number)
  const idarticle =
    Number(Array.isArray(idParam) ? idParam[0] : idParam) || 0;

  let deleted = false;
  let errorMessage: string | null = null;

  if (!idarticle) {
    errorMessage = "ID articolo non valido.";
  } else {
    try {
      const [result] = await db.query<ResultSetHeader>(
        "DELETE FROM Articles WHERE id_article = ?",
        [idarticle]
      );

      deleted = result.affectedRows > 0;
      if (!deleted) {
        errorMessage = "Nessun articolo trovato con questo ID.";
      }
    } catch (err) {
      console.error("Errore durante l'eliminazione dell'articolo:", err);
      errorMessage =
        "Si è verificato un errore durante l'eliminazione dell'articolo.";
    }
  }

  return (
    <main className="flex flex-col justify-start w-full mx-auto items-center text-gray-700 bg-gray-100">
      <div className="m-24 flex items-center justify-center dark:bg-gray-950">
        <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg px-8 py-6 max-w-md">
          {errorMessage ? (
            <p>{errorMessage}</p>
          ) : deleted ? (
            <p>L&apos;articolo è stato eliminato correttamente.</p>
          ) : (
            <p>L&apos;articolo non è stato eliminato.</p>
          )}
        </div>
      </div>
    </main>
  );
}
