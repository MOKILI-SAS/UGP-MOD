import { LOCALES } from "@ugpmod/shared";
import { useUiStore } from "@/lib/store";

export function LanguageSwitcher() {
  const locale = useUiStore((s) => s.locale);
  const setLocale = useUiStore((s) => s.setLocale);

  return (
    <div className="dropdown dropdown-end">
      <button
        tabIndex={0}
        type="button"
        className="flex h-7 min-h-7 items-center justify-center rounded-full border border-slate-200 bg-white px-3 text-[11px] font-black uppercase tracking-wider text-slate-800 transition-colors hover:bg-slate-50 hover:border-slate-300 focus:outline-none"
      >
        {locale}
      </button>
      <ul
        tabIndex={0}
        className="dropdown-content menu z-50 mt-1.5 w-20 rounded-xl border border-slate-100 bg-white p-1 shadow-lg text-[10px] font-black tracking-wider text-slate-700 focus:outline-none"
      >
        {LOCALES.map((code) => (
          <li key={code}>
            <button
              type="button"
              className={`flex w-full items-center justify-center rounded-lg px-2.5 py-1.5 uppercase transition-colors hover:bg-slate-50 ${
                locale === code ? "text-[#0055B8] bg-[#FAFCFF]" : ""
              }`}
              onClick={() => {
                // Blur the active element to close the dropdown
                (document.activeElement as HTMLElement)?.blur();
                setLocale(code);
              }}
            >
              {code}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
