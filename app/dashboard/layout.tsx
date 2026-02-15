"use client";

import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

type Lang = "en" | "ar";

const messages = {
  en: {
    sidebar: {
      customers: "Customers",
      offers: "Technical & Financial Offers",
      contracts: "Contracts",
    },
    actions: { logout: "Logout" },
  },
  ar: {
    sidebar: {
      customers: "العملاء",
      offers: "العروض الفنية والمالية",
      contracts: "العقود",
    },
    actions: { logout: "تسجيل الخروج" },
  },
} as const;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "en" || saved === "ar") setLang(saved);
  }, []);

  const isArabic = lang === "ar";
  const t = useMemo(() => messages[lang], [lang]);

  const changeLang = (nextLang: Lang) => {
    setLang(nextLang);
    window.localStorage.setItem("lang", nextLang);
  };

  return (
    <div className="text-gray-700 overflow-hidden" dir={isArabic ? "rtl" : "ltr"}>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center ml-2">
            <img
              src="https://www.aljdwa.com/jdwatec/dashboard/assets/landingPage/assets/img/logo/logo.png"
              alt="Team Tech Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="mx-3 text-xl font-normal text-[#222E60] tracking-tight">Team Tech</span>
          </div>
        </div>

        <div className="flex items-center">
          <div className="relative group mr-4">
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors border border-gray-200"
            >
              <span>{isArabic ? "العربية" : "English"}</span>
              <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </button>

            <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-200 rounded shadow-lg hidden group-hover:block z-50 py-1">
              <button
                type="button"
                onClick={() => changeLang("en")}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                  !isArabic ? "text-blue-600 bg-blue-50 font-medium" : "text-gray-700"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => changeLang("ar")}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                  isArabic ? "text-blue-600 bg-blue-50 font-medium" : "text-gray-700"
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        <aside className="w-72 bg-white flex flex-col pt-4 border-r border-gray-100">
          <nav className="flex-1 pr-4">
            <ul className="space-y-1">
              <li>
                <a
                  href="#"
                  className="bg-[#E8F0FE] text-[#1a73e8] rounded-r-[24px] flex items-center px-6 py-3 text-sm font-medium"
                >
                  {t.sidebar.customers}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="flex items-center px-6 py-3 text-sm font-medium text-gray-600 transition-all hover:bg-[#F1F3F4] rounded-r-[24px]"
                >
                  {t.sidebar.offers}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="flex items-center px-6 py-3 text-sm font-medium text-gray-600 transition-all hover:bg-[#F1F3F4] rounded-r-[24px]"
                >
                  {t.sidebar.contracts}
                </a>
              </li>
            </ul>
          </nav>

          <div className="p-4 border-t border-gray-100">
            <div className="relative group bg-gray-50 rounded-xl p-3 h-16 flex items-center transition-all duration-300">
              <div className="flex items-center gap-3 w-full transition-opacity duration-200 group-hover:opacity-0 group-hover:pointer-events-none">
                <div className="w-10 h-10 rounded-full bg-[#222E60] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  JD
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
                  <p className="text-xs text-gray-500 truncate">john.doe@teamtech.com</p>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                <button
                  type="button"
                  className="w-full h-full flex items-center justify-center gap-2 text-red-600 font-medium text-sm hover:bg-red-50 rounded-xl transition-colors"
                >
                  {t.actions.logout}
                </button>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 bg-white overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
