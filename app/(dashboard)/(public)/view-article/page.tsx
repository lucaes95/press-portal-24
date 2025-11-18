"use server";

import ViewItemArticle from "./_components/view-article";
import { getArticleById } from "@/lib/articles";

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function Home({ searchParams }: Props) {
  const idParam = searchParams.id_article;
  const idarticle =
    Number(Array.isArray(idParam) ? idParam[0] : idParam) || 0;

  if (!idarticle) {
    return "error article";
  }

  const article = await getArticleById(idarticle);

  if (!article) {
    return "error article";
  }

  return (
    <main className="flex flex-col justify-start w-full mx-auto items-center text-gray-700 bg-gray-100 py-20">
      <div className="w-full max-w-4xl">
        {/* ViewItemArticle si aspetta un array */}
        <ViewItemArticle Articles={[article]} />
      </div>
    </main>
  );
}

