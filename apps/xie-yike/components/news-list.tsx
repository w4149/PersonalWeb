"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import type { NewsItem } from "@/lib/content-loader";

/**
 * 首页 NEWS 区块的动态列表，根据当前语言渲染对应文本。
 * 文案来源：content/news/news.csv（由服务端 page.tsx 读取后传入）。
 *
 * 文本行内的「→ 查看展览 / → View exhibition」会被识别为链接文案：
 * 当该条新闻的 link 不为空时，这段文字渲染为可点击的 Link，跳转至 link 目标；
 * link 为空时按普通文字原样渲染。
 */

const LINK_MARK: Record<"en" | "zh", string> = {
  en: "\u2192 View exhibition",
  zh: "\u2192 查看展览",
};

export function NewsList({ items }: { items: NewsItem[] }) {
  const { lang } = useLanguage();
  const mark = LINK_MARK[lang];

  return (
    <ul className="space-y-10 md:space-y-14">
      {items.map((item) => {
        const text = lang === "zh" ? item.zh : item.en;
        // parseCsv 已剥离 \r，字段内换行均为 \n
        const lines = text.split(/\n/).filter((l) => l.trim().length > 0);

        return (
          <li
            key={item.index}
            className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-700"
          >
            {lines.map((line, i) => {
              const isLast = i === lines.length - 1;
              const hasLink = Boolean(item.link) && line.includes(mark);

              if (hasLink) {
                const [before, ...rest] = line.split(mark);
                const after = rest.join(mark);
                return (
                  <p key={i} className={isLast ? "" : "mb-2"}>
                    {before}
                    <Link
                      href={item.link!}
                      className="underline decoration-1 underline-offset-4 hover:text-gray-900 transition-colors"
                    >
                      {mark}
                    </Link>
                    {after}
                  </p>
                );
              }

              return (
                <p key={i} className={isLast ? "" : "mb-2"}>
                  {line}
                </p>
              );
            })}
          </li>
        );
      })}
    </ul>
  );
}
