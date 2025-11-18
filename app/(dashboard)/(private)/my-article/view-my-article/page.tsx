"use server";

import ViewMyItemArticle from "./_components/view-my-article";
import Link from "next/link";
import { getArticleById, type ArticleForComponent } from "@/lib/articles";

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function MyArticles({ searchParams }: Props) {
  const idParam = searchParams.id_article;
  const idarticle =
    Number(Array.isArray(idParam) ? idParam[0] : idParam) || 0;

  if (!idarticle) {
    return "error article";
  }

  const article: ArticleForComponent | null = await getArticleById(idarticle);

  if (!article) {
    return "error article";
  }

  return (
    <main className="flex flex-col justify-start w-full mx-auto items-center text-gray-700 bg-gray-100 py-20">
      <div className="w-full max-w-4xl">
        {/* Il componente si aspetta un array */}
        <ViewMyItemArticle Articles={[article]} />
        <div className="flex flex-col text-center">
          <Link href="/my-article" className="text-primary text-sm pt-4">
            &#8592; Back to my-article
          </Link>
        </div>
      </div>
    </main>
  );
}