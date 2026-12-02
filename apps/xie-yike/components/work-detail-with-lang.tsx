"use client";

import { WorkDetail, type Work } from "@personal-sites/shared";
import { useLanguage } from "@/lib/i18n";

interface Props {
  work: Work;
  index: number;
  year?: number;
}

/**
 * 客户端桥接：从 LanguageContext 读取当前语言，传给共享组件 WorkDetail，
 * 使作品详情页的材质等字段随语言切换。
 * （共享包 packages/shared 不能反向依赖应用层的 i18n，故在此桥接。）
 */
export function WorkDetailWithLang({ work, index, year }: Props) {
  const { lang } = useLanguage();
  return <WorkDetail work={work} index={index} year={year} lang={lang} />;
}
