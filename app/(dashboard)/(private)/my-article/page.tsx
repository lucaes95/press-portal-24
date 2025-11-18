"use server";

import ItemMyArticle from "./_components/items-my-articles";
import PropertyContainer from "./_components/property-container";
import UseUserId from "./_components/use-user-id";
import { getUserArticlesPaged, PAGE_SIZE } from "@/lib/articles";

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function MyArticles({ searchParams }: Props) {
  const pagenumParam = searchParams.pagenum;
  const pagenum =
    Number(Array.isArray(pagenumParam) ? pagenumParam[0] : pagenumParam) || 0;

  const userId = await UseUserId();

  if (!userId) {
    // eventualmente puoi fare un redirect alla login
    return "error article";
  }

  const { items, totalPages, totalItems } = await getUserArticlesPaged({
    page: pagenum,
    userId,
  });

  if (!items || items.length === 0) {
    return (
      <main className="flex flex-col justify-start w-full mx-auto items-center text-gray-700 bg-gray-100 py-20">
        <p>Non hai ancora creato articoli.</p>
      </main>
    );
  }

  return (
    <main className="flex flex-col justify-start w-full mx-auto items-center text-gray-700 bg-gray-100 py-20">
      <ItemMyArticle Articles={items} />
      {totalItems > PAGE_SIZE ? (
        <PropertyContainer totalPages={totalPages} currentPages={pagenum} />
      ) : null}
    </main>
  );
}

