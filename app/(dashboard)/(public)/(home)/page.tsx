"use server";

import ItemArticle from "../_components/item-article";
import PropertyContainer from "../_components/property-container";
import { getArticlesPaged } from "@/lib/articles";

interface Props {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function Home({ searchParams }: Props) {
  const pagenumParam = searchParams.pagenum;
  const selectedTagParam = searchParams.tag;

  const pagenum =
    Number(Array.isArray(pagenumParam) ? pagenumParam[0] : pagenumParam) || 0;

  const selectedTag = Array.isArray(selectedTagParam)
    ? selectedTagParam[0]
    : selectedTagParam || null;

  const { items, totalPages } = await getArticlesPaged({
    page: pagenum,
    tag: selectedTag,
  });

  if (!items || items.length === 0) {
    return "No articles found";
  }

  return (
    <main className="flex flex-col justify-start w-full mx-auto items-center text-gray-700 bg-gray-100 py-20">
      <ItemArticle Articles={items} />
      {totalPages > 1 ? (
        <PropertyContainer totalPages={totalPages} currentPages={pagenum} />
      ) : null}
    </main>
  );
}


