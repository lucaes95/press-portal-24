// src/lib/articles.ts
import "server-only";

import { db } from "@/utils/mysql";
import type { RowDataPacket } from "mysql2";

export const PAGE_SIZE = 10;

export interface ArticleRowBase extends RowDataPacket {
  id_article: number;
  id_user: number;
  title: string;
  subtitle: string | null;
  content: string | null;
  date: Date | null;
  lastdate: Date | null;
  tags: unknown;
}

export interface ArticleRowWithProfile extends ArticleRowBase {
  nome: string | null;
  cognome: string | null;
}

export type ArticleForComponent = {
  id_article: string;
  id_user: string;
  title: string;
  subtitle: string | null;
  content: string | null;
  date: string | null;
  lastdate: string | null;
  tags: string[] | null;
  Profiles: {
    nome: string;
    cognome: string;
  };
};

export interface CountRow extends RowDataPacket {
  total: number;
}

function parseTags(tags: unknown): string[] | null {
  if (Array.isArray(tags)) return tags as string[];
  if (typeof tags === "string") {
    try {
      const tmp = JSON.parse(tags);
      if (Array.isArray(tmp)) return tmp as string[];
    } catch {
      return null;
    }
  }
  return null;
}

export function mapArticleRowToComponent(
  r: ArticleRowWithProfile
): ArticleForComponent {
  return {
    id_article: String(r.id_article),
    id_user: String(r.id_user),
    title: r.title,
    subtitle: r.subtitle,
    content: r.content,
    date: r.date ? r.date.toISOString() : null,
    lastdate: r.lastdate ? r.lastdate.toISOString() : null,
    tags: parseTags(r.tags),
    Profiles: {
      nome: r.nome ?? "",
      cognome: r.cognome ?? "",
    },
  };
}

export async function getArticleById(
  idarticle: number
): Promise<ArticleForComponent | null> {
  const [rows] = await db.query<ArticleRowWithProfile[]>(
    `
      SELECT
        a.id_article,
        a.id_user,
        a.title,
        a.subtitle,
        a.content,
        a.date,
        a.lastdate,
        a.tags,
        p.nome,
        p.cognome
      FROM Articles a
      LEFT JOIN Profiles p ON p.profile_id = a.id_user
      WHERE a.id_article = ?
    `,
    [idarticle]
  );

  if (!rows || rows.length === 0) return null;
  return mapArticleRowToComponent(rows[0]);
}

export async function getArticlesPaged(options: {
  page: number;
  tag?: string | null;
}): Promise<{
  items: ArticleForComponent[];
  totalPages: number;
  totalItems: number;
}> {
  const { page, tag } = options;
  const offset = page * PAGE_SIZE;

  try {
    let totalItems = 0;
    let totalPages = 0;
    let items: ArticleForComponent[] = [];

    if (tag) {
      // 🔹 1) COUNT con filtro tag
      const [countRows] = await db.query<CountRow[]>(
        `
        SELECT COUNT(*) AS total
        FROM Articles a
        WHERE JSON_CONTAINS(a.tags, JSON_ARRAY(?))
        `,
        [tag]
      );

      totalItems = countRows[0]?.total ?? 0;
      totalPages = Math.ceil(totalItems / PAGE_SIZE);

      // 🔹 2) Query principale con filtro tag
      const [rows] = await db.query<ArticleRowWithProfile[]>(
        `
        SELECT
          a.id_article,
          a.id_user,
          a.title,
          a.subtitle,
          a.content,
          a.date,
          a.lastdate,
          a.tags,
          p.nome,
          p.cognome
        FROM Articles a
        LEFT JOIN Profiles p ON p.profile_id = a.id_user
        WHERE JSON_CONTAINS(a.tags, JSON_ARRAY(?))
        ORDER BY a.date DESC
        LIMIT ? OFFSET ?
        `,
        [tag, PAGE_SIZE, offset]
      );

      items = rows.map(mapArticleRowToComponent);
    } else {
      // 🔹 1) COUNT senza filtro
      const [countRows] = await db.query<CountRow[]>(
        `
        SELECT COUNT(*) AS total
        FROM Articles a
        `,
        []
      );

      totalItems = countRows[0]?.total ?? 0;
      totalPages = Math.ceil(totalItems / PAGE_SIZE);

      // 🔹 2) Query principale senza filtro
      const [rows] = await db.query<ArticleRowWithProfile[]>(
        `
        SELECT
          a.id_article,
          a.id_user,
          a.title,
          a.subtitle,
          a.content,
          a.date,
          a.lastdate,
          a.tags,
          p.nome,
          p.cognome
        FROM Articles a
        LEFT JOIN Profiles p ON p.profile_id = a.id_user
        ORDER BY a.date DESC
        LIMIT ? OFFSET ?
        `,
        [PAGE_SIZE, offset]
      );

      items = rows.map(mapArticleRowToComponent);
    }

    return { items, totalPages, totalItems };
  } catch (err) {
    console.error("Error in getArticlesPaged:", err);
    // qui puoi anche ritornare qualcosa di safe invece di rilanciare
    throw new Error("Impossibile caricare gli articoli");
  }
}


export async function getUserArticlesPaged(options: {
  page: number;
  userId: number | string;
}): Promise<{
  items: ArticleForComponent[];
  totalPages: number;
  totalItems: number;
}> {
  const { page, userId } = options;
  const offset = page * PAGE_SIZE;

  const [countRows] = await db.query<CountRow[]>(
    `SELECT COUNT(*) AS total FROM Articles a WHERE a.id_user = ?`,
    [userId]
  );

  const totalItems = countRows[0]?.total ?? 0;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  const [rows] = await db.query<ArticleRowWithProfile[]>(
    `
      SELECT
        a.id_article,
        a.id_user,
        a.title,
        a.subtitle,
        a.content,
        a.date,
        a.lastdate,
        a.tags,
        p.nome,
        p.cognome
      FROM Articles a
      LEFT JOIN Profiles p ON p.profile_id = a.id_user
      WHERE a.id_user = ?
      ORDER BY a.date DESC
      LIMIT ? OFFSET ?
    `,
    [userId, PAGE_SIZE, offset]
  );

  const items = rows.map(mapArticleRowToComponent);

  return { items, totalPages, totalItems };
}

