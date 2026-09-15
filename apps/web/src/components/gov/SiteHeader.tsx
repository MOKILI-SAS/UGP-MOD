import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, AlertTriangle, Search } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [pubOpen, setPubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // When transparent (at top of homepage) vs scrolled / other pages
  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-gradient-to-b from-black/75 via-[#0A2254]/60 to-transparent text-white"
            : "bg-white/95 text-slate-900 shadow-md backdrop-blur-md border-b border-slate-200/90"
        }`}
      >
        {/* 1. SLIM GOVERNMENT BANNER (INSPIRED BY CAPTURE 3) */}
        <div
          className={`w-full transition-colors duration-300 ${
            isTransparent
              ? "bg-[#061738]/90 text-slate-300 border-b border-white/10"
              : "bg-[#071738] text-slate-300 border-b border-blue-900/40"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[10px] sm:text-[11px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-[#0077D4] animate-pulse" />
              <span className="tracking-wide">
                République Démocratique du Congo — Le Gouvernement
              </span>
            </div>

            <div className="hidden md:flex items-center gap-4 text-slate-400">
              <a
                href="https://presidence.cd"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Présidence
              </a>
              <span className="text-slate-600">|</span>
              <a
                href="https://primature.cd"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Primature
              </a>
              <span className="text-slate-600">|</span>
              <a
                href="https://assemblee-nationale.cd"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Assemblée Nationale
              </a>
            </div>
          </div>
        </div>

        {/* 2. MAIN REGALIAN NAVBAR (SINGLE BALANCED LINE) */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:py-3">
          {/* LEFT: UGP-MOD BRAND (FIRST) + OFFICIAL MINFIN LOGO (SECOND) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group">
              {/* 1. UGP-MOD BADGE (FIRST) */}
              <div className="flex items-center gap-2 shrink-0">
                <img
                  src="/brand/logo-ugp-mod.png"
                  alt="UGP-MOD"
                  className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-[#002D62] p-0.5 object-cover shadow-xs transition-transform group-hover:scale-105"
                />
                <div className="hidden xl:block leading-tight text-left">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-display text-base font-black tracking-tight ${
                        isTransparent ? "text-white" : "text-[#0B2559]"
                      }`}
                    >
                      UGP-MOD
                    </span>
                    <span className="rounded-xs bg-[#0077D4] px-1.5 py-0.5 text-[9px] font-black uppercase text-white">
                      RDC
                    </span>
                  </div>
                  <span
                    className={`block text-[9px] font-bold uppercase tracking-wider ${
                      isTransparent ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    Modernisation Douanière
                  </span>
                </div>
              </div>

              {/* VERTICAL DIVIDER */}
              <div
                className={`h-6 sm:h-7 w-px ${
                  isTransparent ? "bg-white/30" : "bg-slate-300"
                }`}
              />

              {/* 2. MINISTÈRE DES FINANCES LOGO (SECOND) */}
              <div
                className={`rounded-lg transition-all duration-300 shrink-0 ${
                  isTransparent
                    ? "bg-white/95 px-2 py-0.5 sm:px-2.5 sm:py-1 shadow-sm backdrop-blur-xs"
                    : "bg-transparent p-0"
                }`}
              >
                <img
                  src="/brand/logo-minfin-rdc.png"
                  alt="République Démocratique du Congo - Ministère des Finances"
                  className="h-7 sm:h-8.5 w-auto max-w-[120px] sm:max-w-none object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          </div>

          {/* CENTER: DESKTOP NAVIGATION MENU (CLEAN SINGLE LINE) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 shrink-0">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-wider transition-colors py-1 ${
                  isActive
                    ? isTransparent
                      ? "text-[#93C5FD] border-b-2 border-[#93C5FD]"
                      : "text-[#0055B8] border-b-2 border-[#0055B8]"
                    : isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-[#0055B8]"
                }`
              }
            >
              Accueil
            </NavLink>

            <NavLink
              to="/a-propos"
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-wider transition-colors py-1 ${
                  isActive
                    ? isTransparent
                      ? "text-[#93C5FD] border-b-2 border-[#93C5FD]"
                      : "text-[#0055B8] border-b-2 border-[#0055B8]"
                    : isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-[#0055B8]"
                }`
              }
            >
              L'UGP-MOD
            </NavLink>

            <NavLink
              to="/programme"
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-wider transition-colors py-1 ${
                  isActive
                    ? isTransparent
                      ? "text-[#93C5FD] border-b-2 border-[#93C5FD]"
                      : "text-[#0055B8] border-b-2 border-[#0055B8]"
                    : isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-[#0055B8]"
                }`
              }
            >
              Programme & Axes
            </NavLink>

            <NavLink
              to="/services"
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-wider transition-colors py-1 ${
                  isActive
                    ? isTransparent
                      ? "text-[#93C5FD] border-b-2 border-[#93C5FD]"
                      : "text-[#0055B8] border-b-2 border-[#0055B8]"
                    : isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-[#0055B8]"
                }`
              }
            >
              E-Services
            </NavLink>

            {/* PUBLICATIONS DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setPubOpen(true)}
              onMouseLeave={() => setPubOpen(false)}
            >
              <button
                type="button"
                className={`text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer py-1 transition-colors ${
                  isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-[#0055B8]"
                }`}
                onClick={() => setPubOpen((v) => !v)}
              >
                <span>Publications</span>
                <ChevronDown className="size-3 opacity-70" />
              </button>

              {pubOpen && (
                <div className="absolute left-0 top-full mt-1 w-56 rounded-xl bg-white shadow-xl border border-slate-100 p-2 z-50 text-slate-800">
                  <Link
                    to="/actualites"
                    className="block px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F0F7FF] hover:text-[#0055B8] rounded-lg transition-colors"
                    onClick={() => setPubOpen(false)}
                  >
                    Communiqués & Actualités
                  </Link>
                  <Link
                    to="/documents"
                    className="block px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F0F7FF] hover:text-[#0055B8] rounded-lg transition-colors"
                    onClick={() => setPubOpen(false)}
                  >
                    Textes légaux & Arrêtés
                  </Link>
                  <Link
                    to="/marches"
                    className="block px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F0F7FF] hover:text-[#0055B8] rounded-lg transition-colors"
                    onClick={() => setPubOpen(false)}
                  >
                    Appels d'offres & Marchés
                  </Link>
                  <Link
                    to="/realisations"
                    className="block px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F0F7FF] hover:text-[#0055B8] rounded-lg transition-colors"
                    onClick={() => setPubOpen(false)}
                  >
                    Indicateurs & Réalisations
                  </Link>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-xs font-bold uppercase tracking-wider transition-colors py-1 ${
                  isActive
                    ? isTransparent
                      ? "text-[#93C5FD] border-b-2 border-[#93C5FD]"
                      : "text-[#0055B8] border-b-2 border-[#0055B8]"
                    : isTransparent
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-[#0055B8]"
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* RIGHT: SINGLE-LINE BUTTONS (LANGUAGE + RED PILL CTA) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* SEARCH ICON LINK */}
            <Link
              to="/actualites"
              title="Rechercher sur le portail"
              className={`p-2 rounded-full transition-colors ${
                isTransparent
                  ? "text-white/80 hover:text-white hover:bg-white/10"
                  : "text-slate-600 hover:text-[#0055B8] hover:bg-slate-100"
              }`}
            >
              <Search className="size-4" />
            </Link>

            {/* LANGUAGE SWITCHER */}
            <div className="hidden sm:flex items-center">
              <LanguageSwitcher />
            </div>

            {/* RED CTA PILL "SIGNALER UNE ACTIVITÉ" (SINGLE ROW) */}
            <Link
              to="/contact#signalement"
              className="rounded-full bg-[#D0122D] hover:bg-[#B30E25] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-black uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <AlertTriangle className="size-3.5 shrink-0" />
              <span>Signaler une activité</span>
            </Link>

            {/* MOBILE HAMBURGER TOGGLE */}
            <button
              type="button"
              className={`p-2 rounded-lg lg:hidden transition-colors ${
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu principal"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU ACCORDION */}
        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 shadow-xl text-slate-900">
            <nav className="flex flex-col space-y-3 text-sm font-bold uppercase tracking-wider">
              <Link
                to="/"
                className="py-2 text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                Accueil
              </Link>
              <Link
                to="/a-propos"
                className="py-2 hover:text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                L'UGP-MOD
              </Link>
              <Link
                to="/programme"
                className="py-2 hover:text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                Programme & Axes
              </Link>
              <Link
                to="/services"
                className="py-2 hover:text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                E-Services
              </Link>
              <Link
                to="/actualites"
                className="py-2 hover:text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                Communiqués & Actualités
              </Link>
              <Link
                to="/documents"
                className="py-2 hover:text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                Textes légaux
              </Link>
              <Link
                to="/marches"
                className="py-2 hover:text-[#0055B8] border-b border-slate-100"
                onClick={() => setOpen(false)}
              >
                Marchés publics
              </Link>
              <Link
                to="/contact"
                className="py-2 hover:text-[#0055B8]"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </nav>

            <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col gap-3">
              <LanguageSwitcher />
              <Link
                to="/contact#signalement"
                className="w-full text-center rounded-full bg-[#D0122D] px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm flex items-center justify-center gap-2"
                onClick={() => setOpen(false)}
              >
                <AlertTriangle className="size-4" />
                <span>Signaler une activité</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* TOP SPACER FOR NON-HOME PAGES SO CONTENT ISN'T UNDER THE FIXED NAVBAR */}
      {!isHome && <div className="h-20 sm:h-24" />}
    </>
  );
}
