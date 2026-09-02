import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { 
  Mail, 
  FileText, 
  Edit3 
} from "lucide-react";
import { KPIS, NEWS } from "@ugpmod/shared";
import { SearchBox } from "@/components/gov/SearchBox";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { useT } from "@/lib/text";

export function HomePage() {
  const { t } = useTranslation();
  const text = useT();
  const chips = t("hero.chips", { returnObjects: true }) as string[];

  const featuredNews = NEWS[0];
  const secondaryNews = NEWS[1];
  const thirdNews = NEWS[2];
  const fourthNews = NEWS[3];

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* 1. HERO SECTION ACF STYLE (SCREENSHOT 1) */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* LEFT COLUMN: HEADLINE, LEAD, SEARCH & ORANGE CTA */}
          <div>
            <span className="inline-block bg-[#EE7203] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white rounded-xs mb-4">
              {t("hero.kicker")}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.12] tracking-tight text-slate-950">
              Programme national de modernisation des douanes et frontières
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl font-normal">
              Sous l'autorité du Ministère des Finances, l'UGP-MOD pilote les réformes stratégiques, la numérisation intégrale et l'équipement de pointe des postes frontaliers de la République Démocratique du Congo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="rounded-full bg-[#EE7203] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:bg-[#d96400] hover:shadow-lg"
              >
                Accéder aux E-Services
              </Link>
              <Link
                to="/programme"
                className="rounded-full border-2 border-slate-900 bg-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-900 transition-all duration-200 hover:bg-slate-900 hover:text-white"
              >
                Découvrir le programme
              </Link>
            </div>

            {/* QUICK SEARCH WITH CHIPS */}
            <div className="mt-8 max-w-xl">
              <SearchBox size="hero" />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Accès rapide :
                </span>
                {chips.slice(0, 3).map((chip) => (
                  <Link
                    key={chip}
                    to={`/recherche?q=${encodeURIComponent(chip)}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-[#0055B8] hover:text-[#0055B8]"
                  >
                    {chip}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: LARGE HERO PHOTO WITH PHOTO CREDIT (SCREENSHOT 1) */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl border border-slate-100">
              <img
                src="/hero/hero-port.png"
                alt="Poste frontalier et infrastructure UGP-MOD"
                className="h-[360px] sm:h-[440px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <p className="mt-2 text-right text-[11px] font-medium text-slate-500">
              © UGP-MOD / Ministère des Finances — RDC
            </p>
          </div>
        </div>
      </section>

      {/* 2. NOS ACTUALITÉS — MAGAZINE GRID LAYOUT (SCREENSHOTS 2 & 3) */}
      <section className="border-t border-slate-100 bg-[#FAFCFF] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4">
          {/* SECTION HEADER WITH BLUE PILL BUTTON */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Nos actualités
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Le suivi de nos actions à travers nos articles, rapports de mission, avis d'appels d'offres et communiqués de presse.
              </p>
            </div>
            <Link
              to="/actualites"
              className="rounded-full bg-[#0055B8] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all duration-200 hover:bg-[#004494]"
            >
              Toutes nos actualités
            </Link>
          </div>

          {/* ASYMMETRICAL MAGAZINE GRID */}
          <div className="space-y-8">
            {/* TOP ROW: 2 CARDS (FEATURED BIG OVERLAY + SECONDARY CARD) */}
            <div className="grid gap-8 lg:grid-cols-12">
              {/* FEATURED LARGE CARD (COL 7) */}
              {featuredNews && (
                <article className="group relative overflow-hidden rounded-xl bg-slate-900 shadow-md transition-all duration-300 hover:shadow-xl lg:col-span-7 aspect-[16/10] sm:aspect-[16/11]">
                  <img
                    src="/hero/hero-scanner.png"
                    alt={text(featuredNews.title)}
                    className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                  
                  {/* FLOATING TOP-LEFT ROUND ICON */}
                  <div className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-md">
                    <Edit3 className="size-5" />
                  </div>

                  {/* BOTTOM OVERLAY CONTENT */}
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                    <span className="inline-block rounded-xs bg-[#E6F4EA] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#137333] mb-3">
                      {t(`news.types.${featuredNews.type}`)}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-black leading-tight text-white group-hover:text-[#EE7203] transition-colors">
                      <Link to={`/actualites/${featuredNews.slug}`}>
                        {text(featuredNews.title)}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs font-medium text-slate-300">
                      {featuredNews.publishedAt}
                    </p>
                  </div>
                </article>
              )}

              {/* SECONDARY CARD (COL 5) */}
              {secondaryNews && (
                <article className="group flex flex-col justify-between overflow-hidden rounded-xl bg-white border border-slate-200 shadow-xs transition-all duration-300 hover:shadow-lg lg:col-span-5">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src="/hero/hero-frontiere.png"
                      alt={text(secondaryNews.title)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-md">
                      <FileText className="size-5" />
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="inline-block rounded-xs bg-[#E6F4EA] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#137333] mb-3">
                      {t(`news.types.${secondaryNews.type}`)}
                    </span>
                    <h3 className="font-display text-xl font-bold leading-snug text-slate-950 group-hover:text-[#0055B8] transition-colors">
                      <Link to={`/actualites/${secondaryNews.slug}`}>
                        {text(secondaryNews.title)}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {secondaryNews.publishedAt}
                    </p>
                  </div>
                </article>
              )}
            </div>

            {/* BOTTOM ROW: 3 COLUMNS (2 IMAGE CARDS + 1 TEXT LIST COLUMN) */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* CARD 3 */}
              {thirdNews && (
                <article className="group overflow-hidden rounded-xl bg-white border border-slate-200 shadow-xs transition-all duration-300 hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src="/hero/hero-port.png"
                      alt={text(thirdNews.title)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex size-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-md">
                      <Edit3 className="size-4" />
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-xs bg-[#E6F4EA] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#137333] mb-2.5">
                      RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-950 group-hover:text-[#0055B8] transition-colors">
                      <Link to={`/actualites/${thirdNews.slug}`}>
                        {text(thirdNews.title)}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {thirdNews.publishedAt}
                    </p>
                  </div>
                </article>
              )}

              {/* CARD 4 */}
              {fourthNews && (
                <article className="group overflow-hidden rounded-xl bg-white border border-slate-200 shadow-xs transition-all duration-300 hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src="/hero/hero-scanner.png"
                      alt={text(fourthNews.title)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex size-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-md">
                      <FileText className="size-4" />
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-xs bg-[#E6F4EA] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#137333] mb-2.5">
                      COMMERCE TRANSFRONTALIER
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-950 group-hover:text-[#0055B8] transition-colors">
                      <Link to={`/actualites/${fourthNews.slug}`}>
                        {text(fourthNews.title)}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {fourthNews.publishedAt}
                    </p>
                  </div>
                </article>
              )}

              {/* RIGHT TEXT LIST (ACF STYLE RIGHT COLUMN IN SCREENSHOT 3) */}
              <div className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-6 shadow-xs divide-y divide-slate-100">
                <div className="pb-4">
                  <span className="inline-block rounded-xs bg-[#15803D] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white mb-1.5">
                    RDC · POSTES FRONTIÈRES
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 hover:text-[#0055B8] leading-snug">
                    <Link to="/programme">
                      Déploiement des scanners de cargaisons à haute énergie sur les corridors douaniers
                    </Link>
                  </h4>
                </div>

                <div className="py-4">
                  <span className="inline-block rounded-xs bg-[#15803D] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white mb-1.5">
                    NUMÉRIQUE & SI
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 hover:text-[#0055B8] leading-snug">
                    <Link to="/services">
                      Interconnexion douanière internationale et traçabilité des recettes publiques
                    </Link>
                  </h4>
                </div>

                <div className="pt-4">
                  <span className="inline-block rounded-xs bg-[#15803D] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white mb-1.5">
                    GOUVERNANCE & IMPACT
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 hover:text-[#0055B8] leading-snug">
                    <Link to="/realisations">
                      Rapport d'avancement 2026 : exécution et allocation des 400M USD
                    </Link>
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TROIS CARTES D'ENGAGEMENT / AXES & OPÉRATIONS (SCREENSHOT 4) */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">
            ENGAGEMENT & MISSIONS
          </span>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Nos opérations & axes de transformation
          </h2>
          <p className="mt-2 text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            Découvrez comment l'UGP-MOD modernise les infrastructures et sécurise les frontières nationales.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* CARD 1 */}
          <div className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0055B8]/20 hover:shadow-lg">
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 mb-5">
                <img
                  src="/hero/hero-port.png"
                  alt="Infrastructures et postes frontaliers"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="inline-block rounded-xs bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0369A1] mb-3">
                AXES 1 & 2 · INFRASTRUCTURES
              </span>
              <h3 className="font-display text-lg font-bold text-slate-950 leading-snug">
                Modernisation et réhabilitation des postes frontières terrestres et fluviaux
              </h3>
            </div>
            <div className="mt-5 pt-3">
              <Link
                to="/programme"
                className="inline-flex items-center gap-2 font-bold text-sm text-slate-900 group-hover:text-[#0055B8] transition-colors"
              >
                <span className="underline decoration-slate-300 group-hover:decoration-[#0055B8] underline-offset-4">En savoir plus</span>
                <span className="flex size-6 items-center justify-center rounded-full border border-slate-300 group-hover:border-[#0055B8] text-xs transition-all duration-200 group-hover:bg-[#0055B8] group-hover:text-white">
                  ›
                </span>
              </Link>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0055B8]/20 hover:shadow-lg">
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 mb-5">
                <img
                  src="/hero/hero-scanner.png"
                  alt="Numérisation et équipements"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="inline-block rounded-xs bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0369A1] mb-3">
                AXE 3 · NUMÉRIQUE & CONTRÔLE
              </span>
              <h3 className="font-display text-lg font-bold text-slate-950 leading-snug">
                Déploiement des scanners non intrusifs et du guichet unique intégral
              </h3>
            </div>
            <div className="mt-5 pt-3">
              <Link
                to="/programme"
                className="inline-flex items-center gap-2 font-bold text-sm text-slate-900 group-hover:text-[#0055B8] transition-colors"
              >
                <span className="underline decoration-slate-300 group-hover:decoration-[#0055B8] underline-offset-4">En savoir plus</span>
                <span className="flex size-6 items-center justify-center rounded-full border border-slate-300 group-hover:border-[#0055B8] text-xs transition-all duration-200 group-hover:bg-[#0055B8] group-hover:text-white">
                  ›
                </span>
              </Link>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0055B8]/20 hover:shadow-lg">
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 mb-5">
                <img
                  src="/hero/hero-frontiere.png"
                  alt="Transparence et marchés publics"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="inline-block rounded-xs bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0369A1] mb-3">
                MARCHÉS PUBLICS & PARTENARIATS
              </span>
              <h3 className="font-display text-lg font-bold text-slate-950 leading-snug">
                Consultez les appels d'offres et opportunités pour les entreprises
              </h3>
            </div>
            <div className="mt-5 pt-3">
              <Link
                to="/marches"
                className="inline-flex items-center gap-2 font-bold text-sm text-slate-900 group-hover:text-[#0055B8] transition-colors"
              >
                <span className="underline decoration-slate-300 group-hover:decoration-[#0055B8] underline-offset-4">En savoir plus</span>
                <span className="flex size-6 items-center justify-center rounded-full border border-slate-300 group-hover:border-[#0055B8] text-xs transition-all duration-200 group-hover:bg-[#0055B8] group-hover:text-white">
                  ›
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY FIGURES BAR (ACF IMPACT NUMBERS WITH DEEP GRADIENT) */}
      <section className="bg-gradient-to-br from-[#002D62] via-[#00224A] to-[#00142A] shadow-inner text-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-[#EE7203] mb-10">
            IMPACT & CHIFFRES CLÉS DU PROGRAMME (2026–2030)
          </p>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5 divide-y divide-white/10 md:divide-y-0 md:divide-x md:divide-white/10">
            {KPIS.map((kpi, idx) => (
              <div key={kpi.key} className={`flex flex-col items-center text-center ${idx > 0 ? "pt-4 md:pt-0" : ""}`}>
                <p className="font-display text-4xl sm:text-5xl font-black text-[#EE7203] tracking-tight drop-shadow-xs">
                  {kpi.value}
                </p>
                <p className="mt-3 text-xs font-medium text-slate-200 leading-snug max-w-[170px]">
                  {text(kpi.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES DOUANIERS DIRECTS */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">
              {t("services.kicker")}
            </span>
            <h2 className="font-display mt-1 text-3xl font-extrabold text-[#002D62] md:text-4xl tracking-tight">
              {t("services.title")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 leading-relaxed">
              {t("services.lead")}
            </p>
          </div>
          <Link 
            to="/services" 
            className="rounded-full bg-[#0055B8] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-[#004494]"
          >
            {t("services.all")}
          </Link>
        </div>
        <div>
          <ServiceGrid featuredOnly />
        </div>
      </section>

      {/* 6. NEWSLETTER / ALERTE BANNER ACF STYLE (SCREENSHOT 5) */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-2xl border border-[#D0E2F2] bg-[#EBF3FA] p-8 sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-5">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-[#0055B8] shadow-xs">
                <Mail className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  Soyez les premier·es informé·es de nos actions
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Inscrivez-vous pour recevoir les avis d'appels d'offres, communiqués officiels et rapports d'avancement.
                </p>
                <Link to="/mentions-legales" className="mt-1 block text-[11px] text-slate-500 underline hover:text-[#0055B8]">
                  Politique de protection des données personnelles
                </Link>
              </div>
            </div>

            <Link
              to="/contact"
              className="shrink-0 rounded-full bg-[#0055B8] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#004494] hover:shadow-md"
            >
              S'inscrire aux notifications
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


