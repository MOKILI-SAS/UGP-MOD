import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

const links = [
  { to: "/actualites", key: "nav.news" },
  { to: "/a-propos", key: "nav.about" },
  { to: "/programme", key: "nav.programme" },
  { to: "/services", key: "nav.services" },
  { to: "/marches", key: "nav.tenders" },
  { to: "/realisations", key: "nav.results" },
] as const;

export function SiteHeader() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100">
      {/* MAIN NAV BAR ACF STYLE */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:pr-20">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/brand/logo-ugp-mod.png"
            alt="UGP-MOD"
            className="h-12 w-12 rounded-full bg-[#002D62] p-0.5 object-cover shadow-xs"
          />
          <div>
            <span className="block font-display text-lg font-black tracking-tight text-slate-900 sm:text-xl leading-none">
              UGP-MOD
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#0055B8]">
              RD CONGO
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-0.5 ${
                  isActive
                    ? "text-[#0055B8] border-b-2 border-[#0055B8] pb-1"
                    : "text-slate-900 hover:text-[#0055B8]"
                }`
              }
            >
              <span>{t(link.key)}</span>
              <ChevronDown className="size-3 text-slate-400" />
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="hidden items-center gap-4 lg:flex">
          {/* LANGUAGE SWITCHER */}
          <div className="flex items-center gap-1 font-bold text-xs text-slate-700">
            <LanguageSwitcher />
          </div>

          {/* ORANGE PILL BUTTON ACF STYLE */}
          <Link
            to="/contact"
            className="rounded-full bg-[#EE7203] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#d96400] hover:shadow-md"
          >
            NOUS CONTACTER
          </Link>
        </div>

        {/* MOBILE BURGER */}
        <button
          type="button"
          className="btn btn-ghost text-slate-900 lg:hidden"
          aria-expanded={open}
          aria-label={t("nav.menu")}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE NAV DRAWER */}
      {open ? (
        <nav className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden shadow-lg">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="py-2 font-bold uppercase tracking-wider text-xs text-slate-900 hover:text-[#0055B8] border-b border-slate-50"
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </NavLink>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-[#EE7203] px-6 py-3 text-center text-xs font-bold uppercase tracking-wider text-white shadow-sm"
                onClick={() => setOpen(false)}
              >
                NOUS CONTACTER
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}



