"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@personal-sites/shared";
import { useLanguage, type Language } from "@/lib/i18n";

const navItems = [
  { anchor: "#home", legacyPath: "/", labelKey: "nav.home" },
  { anchor: "#about", legacyPath: "/about", labelKey: "nav.about" },
  { anchor: "#exhibitions", legacyPath: "/exhibitions", labelKey: "nav.exhibitions" },
  { anchor: "#projects", legacyPath: "/projects", labelKey: "nav.projects" },
  { anchor: "#paintings", legacyPath: "/paintings", labelKey: "nav.paintings" },
  // 暂时隐藏 Other Works（恢复时取消下方注释）
  // { anchor: "#other-works", legacyPath: "/other-works", labelKey: "nav.otherWorks" },
  { anchor: "#news", legacyPath: "/news", labelKey: "nav.news" },
];

function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return hash;
}

type NavTheme = "dark" | "light";

/**
 * 根据导航右上角当前所处的 section 背景，返回应使用的文字/图标颜色主题。
 *
 * 首页（main[data-nav-scroll-root]）滚动时，各 section 通过 data-nav-theme 标注
 * 背景类型（dark / light）；内页无标注，统一按 light（白底黑字）处理。
 * 取导航固定位置（top≈24px）处覆盖的 section 作为判定依据。
 */
function useNavTheme(): NavTheme {
  const [theme, setTheme] = useState<NavTheme>("light");

  useEffect(() => {
    const compute = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-theme]")
      );
      if (sections.length === 0) {
        setTheme("light");
        return;
      }
      // 导航固定在右上角 top-4(16px) / sm:top-6(24px)，探测 24px 处的背景
      const probeY = 24;
      let current: HTMLElement | null = null;
      for (const s of sections) {
        const rect = s.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = s;
          break;
        }
      }
      // 边界兜底：没有 section 精确覆盖探测点时，取边缘最接近的
      if (!current) {
        let minDist = Infinity;
        for (const s of sections) {
          const rect = s.getBoundingClientRect();
          const dist = Math.min(
            Math.abs(rect.top - probeY),
            Math.abs(rect.bottom - probeY)
          );
          if (dist < minDist) {
            minDist = dist;
            current = s;
          }
        }
      }
      setTheme(current?.dataset.navTheme === "dark" ? "dark" : "light");
    };

    compute();

    // 首页滚动发生在 main[data-nav-scroll-root] 内部；内页回退到 window
    const scrollRoot =
      document.querySelector<HTMLElement>("[data-nav-scroll-root]") || window;
    const onScroll = () => compute();
    scrollRoot.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      scrollRoot.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return theme;
}

function LanguageToggle({ theme }: { theme: NavTheme }) {
  const { lang, setLang } = useLanguage();
  // 根据当前背景自适应：深色背景用白字，浅色背景用黑字
  const isDark = theme === "dark";

  const langs: { code: Language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
  ];

  return (
    <div className="flex items-center text-xs sm:text-sm tracking-wide">
      {langs.map((l, i) => (
        <span key={l.code} className="flex items-center">
          <button
            onClick={() => setLang(l.code)}
            className={cn(
              "transition-colors",
              lang === l.code
                ? isDark
                  ? "text-white font-medium"
                  : "text-black font-medium"
                : isDark
                ? "text-white/60 hover:text-white/80"
                : "text-black/60 hover:text-black/80"
            )}
            aria-label={`Switch to ${l.label}`}
          >
            {l.label}
          </button>
          {i < langs.length - 1 && (
            <span
              className={cn(
                "mx-1.5",
                isDark ? "text-white/40" : "text-black/40"
              )}
            >
              |
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const hash = useHash();
  const { t } = useLanguage();
  const theme = useNavTheme();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-3">
        <LanguageToggle theme={theme} />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "p-2 transition-colors",
            theme === "dark"
              ? "text-white hover:text-white/80"
              : "text-black hover:text-gray-700"
          )}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav
        className={cn(
          "fixed top-0 right-0 h-full w-full sm:w-64 bg-white shadow-xl z-40 transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="pt-20 sm:pt-20 px-6">
          <ul className="space-y-1">
            {navItems.map((item) => {
              let isActive = false;
              if (pathname === "/") {
                const currentHash = hash || "#home";
                isActive = currentHash === item.anchor;
              } else if (item.legacyPath === "/") {
                isActive = false;
              } else {
                isActive = pathname.startsWith(item.legacyPath);
              }

              return (
                <li key={item.anchor}>
                  <Link
                    href={`/${item.anchor}`}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block py-3 px-4 rounded-lg transition-colors text-base sm:text-sm font-medium tracking-wide",
                      isActive
                        ? "text-gray-900 bg-gray-200"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
