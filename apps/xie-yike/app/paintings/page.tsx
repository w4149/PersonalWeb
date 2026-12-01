import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { T } from "@/components/i18n-text";
import { DetailImageContext } from "@/components/detail-image-context";
import { PreviewableImg } from "@personal-sites/shared";
import { paintings } from "@/lib/works-data";

export const metadata: Metadata = {
  title: "Paintings | Xie Yike",
};

const TITLE_FONT =
  "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif";

export default function PaintingsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 md:px-16 lg:px-24 py-16 md:py-24">
          <Link
            href="/#paintings"
            className="inline-block text-sm text-gray-500 hover:text-gray-900 transition-colors mb-10"
          >
            <T k="ui.backToPaintings" />
          </Link>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-serif italic text-gray-900 mb-12 md:mb-16"
            style={{ fontFamily: TITLE_FONT }}
          >
            <T k="section.paintings" />
          </h1>

          {/* 一件作品一行：上图下文，整行通栏，纯展示不可点击；
              用 DetailImageContext + PreviewableImg：先出预览，后台自动加载原图 crossfade 替换，不可点击 */}
          <DetailImageContext>
            <div className="space-y-16 md:space-y-24">
              {paintings.map((painting) => (
                <figure key={painting.slug} className="block">
                  <div className="w-full bg-gray-100">
                    <PreviewableImg
                      src={painting.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-auto block"
                    />
                  </div>
                <figcaption className="mt-4 text-sm text-gray-600 space-y-1 text-center">
                  <p>{painting.year}</p>
                  <p>{painting.materials}</p>
                  <p>{painting.dimensions}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          </DetailImageContext>
        </div>
      </main>
    </>
  );
}
