"use client";

import MDEditor from "@uiw/react-md-editor";
import type { ArticleForComponent } from "@/lib/articles";

interface MyArticlesProps {
  Articles: ArticleForComponent[];
}

const ViewItemArticle = ({ Articles }: MyArticlesProps) => {
  return (
    <div className="w-full max-w-4xl">
      {Articles.map((Article) => (
        <div
          className="max-w-4xl px-10 my-4 py-6 bg-white rounded-lg"
          key={Article.id_article}
        >
          <div className="flex justify-between items-center">
            <span className="font-light text-gray-600">
              {Article.date}
            </span>
          </div>

          <div className="mt-2">
            <h1 className="text-2xl text-gray-700 font-bold">
              {Article.title}
            </h1>

            {Article.subtitle && (
              <h3 className="mt-2 text-gray-700 font-bold">
                {Article.subtitle}
              </h3>
            )}

            <div id="contentArticle" className="mt-2 mb-4 text-gray-600">
              <MDEditor.Markdown source={Article.content ?? ""} />
            </div>

            <p>
              {Article.tags?.map((tag, i) => (
                <span
                  key={i}
                  className="text-blue-600 pr-3 text-primary"
                >
                  #{tag}
                </span>
              ))}
            </p>
          </div>

          <div className="flex justify-end items-center mt-4">
            <h1 className="flex items-center text-gray-700 font-bold">
              {Article.Profiles.nome} {Article.Profiles.cognome}
            </h1>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ViewItemArticle;

