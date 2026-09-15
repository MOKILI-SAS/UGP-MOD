import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  ArrowRight, 
  Scale, 
  Scan, 
  ShieldAlert, 
  TrendingUp, 
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { KPIS } from "@ugpmod/shared";
import { useT } from "@/lib/text";

const HERO_SLIDES = [
  {
    image: "/hero/hero-scanner.png",
    caption: "Scanners mobiles et fixes de contrôle non intrusif",
    badge: "✦ PROGRAMME STRATÉGIQUE DE MODERNISATION DOUANIÈRE",
  },
  {
    image: "/hero/hero-frontiere.png",
    caption: "Modernisation des postes frontaliers et infrastructures",
    badge: "✦ 120 SITES STRATÉGIQUES MODERNISÉS",
  },
  {
    image: "/hero/FB_IMG_1771244642427.jpg",
    caption: "Équipements et infrastructures douanières de pointe",
    badge: "✦ INFRASTRUCTURES & CONTRÔLE DOUANIER",
  },
  {
    image: "/hero/images-1.jpg",
    caption: "Opérations d'inspection et surveillance aux frontières",
    badge: "✦ SURVEILLANCE & SÉCURISATION DU TERRITOIRE",
  },
  {
    image: "/hero/images-2.jpg",
    caption: "Interconnexion technologique et télésurveillance en temps réel",
    badge: "✦ INTEROPÉRABILITÉ DOUANIÈRE NATIONALE",
  },
  {
    image: "/hero/images.jpg",
    caption: "Fluidification et sécurisation de la chaîne logistique",
    badge: "✦ FACILITATION DU COMMERCE EXTÉRIEUR",
  },
  {
    image: "/hero/doud.jpg",
    caption: "Concertation ministérielle & Orientations stratégiques de l'UGP-MOD",
    badge: "✦ PILOTAGE PAR LE MINISTÈRE DES FINANCES",
  },
  {
    image: "/hero/hero-port.png",
    caption: "Sécurisation des corridors maritimes et douaniers",
    badge: "✦ DÉMATÉRIALISATION & INTÉGRITÉ",
  },
];

export function HomePage() {
  const text = useT();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides every 5 seconds for smooth looping
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* ========================================================= */}
      {/* 1. HERO SECTION AVEC PHOTOS DU PROJET & SANS OMBRE TEXTE   */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden bg-[#071C44] text-white min-h-[640px] sm:min-h-[720px] lg:min-h-[760px] flex flex-col justify-between">
        {/* BACKGROUND SLIDESHOW WITH REAL PROJECT PHOTOS (VIBRANT & VISIBLE) */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.caption}
                className="h-full w-full object-cover object-center filter brightness-95 contrast-105"
              />
            </div>
          ))}

          {/* 50% BLUE OVERLAY SO PHOTOS ARE CLEARLY VISIBLE (USER REQUIREMENT) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06173B]/75 via-[#0A2254]/50 to-[#071C44]/35" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* HERO MAIN CONTENT */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 w-full">
          <div className="max-w-3xl rounded-3xl bg-[#06173B]/55 backdrop-blur-[2px] p-6 sm:p-8 border border-white/10 shadow-2xl">
            {/* AMBER KICKER BADGE (INSPIRED BY CAPTURE 3) */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-slate-950 mb-6 shadow-sm">
              <span className="size-2 rounded-full bg-slate-950 animate-pulse" />
              <span>✦ PROGRAMME STRATÉGIQUE DE MODERNISATION DOUANIÈRE</span>
            </div>

            {/* MAIN HEADLINE — SHARP & CLEAN WITHOUT ANY DUPLICATE SHADOW */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black leading-[1.14] tracking-tight text-white uppercase">
              UGP-MOD — POUR UNE DOUANE MIEUX ÉQUIPÉE, TRANSPARENTE ET SÉCURISÉE !
            </h1>

            {/* SUBTITLE */}
            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-2xl">
              Structure technique du Ministère des Finances chargée de l'orientation, du contrôle et du déploiement opérationnel du programme de modernisation douanière en République Démocratique du Congo.
            </p>

            {/* ACTION BUTTONS (CLEAN SINGLE ROW) */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="rounded-full bg-[#D0122D] hover:bg-[#B30E25] px-7 sm:px-8 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
              >
                Consulter les E-Services
              </Link>
              <Link
                to="/contact#signalement"
                className="rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-7 sm:px-8 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
              >
                Signaler une non-conformité
              </Link>
            </div>
          </div>
        </div>

        {/* HERO SLIDER CONTROLS & PAGINATION (INSPIRED BY CAPTURE 3) */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-6 w-full flex items-center justify-between text-xs text-slate-300">
          {/* SLIDE INDICATOR DOTS & NUMBER */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === currentSlide
                      ? "w-7 bg-[#F59E0B]"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Aller au slide ${i + 1}`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] font-bold text-slate-400">
              0{currentSlide + 1} / 0{HERO_SLIDES.length}
            </span>
            <span className="hidden sm:inline text-slate-400 text-[11px] pl-2 border-l border-white/20">
              {HERO_SLIDES[currentSlide]?.caption}
            </span>
          </div>

          {/* PREV / NEXT ARROWS */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="flex size-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white transition cursor-pointer"
              aria-label="Image précédente"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="flex size-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white transition cursor-pointer"
              aria-label="Image suivante"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* BOTTOM TRICOLOR STRIPE (DRC FLAG COLORS) */}
        <div className="relative z-10 h-2 sm:h-2.5 w-full flex">
          <div className="w-[60%] bg-[#0077D4]" title="Bleu ciel RDC" />
          <div className="w-[25%] bg-[#CE1126]" title="Rouge sang RDC" />
          <div className="w-[15%] bg-[#FCD116]" title="Or prospérité RDC" />
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. MISSIONS PRIORITAIRES (01-04)                          */}
      {/* ========================================================= */}
      <section className="pt-20 pb-16 lg:pt-24 lg:pb-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* HEADER */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500">
              RÔLE INSTITUTIONNEL
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2559] tracking-tight mt-2">
              MISSIONS PRIORITAIRES
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              L'UGP-MOD agit pour moderniser les postes frontières, encadrer les investissements prioritaires et garantir la traçabilité des recettes sur tout le territoire national.
            </p>
          </div>

          {/* 4 CARDS GRID (01, 02, 03, 04) */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* CARD 01: COORDONNER */}
            <div className="group rounded-3xl bg-white p-7 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#0077D4] text-white shadow-xs">
                    <Scale className="size-7" />
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-400">
                    01
                  </span>
                </div>
                <h3 className="font-display text-lg font-black text-[#0B2559] mb-3 group-hover:text-[#0077D4] transition">
                  COORDONNER & ORIENTER
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Piloter la mise en œuvre des 45 projets et 9 axes stratégiques du programme de modernisation, en synergie étroite avec la DGDA et les partenaires techniques.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50">
                <Link
                  to="/programme"
                  className="text-[11px] font-black uppercase tracking-widest text-[#0077D4] hover:underline flex items-center justify-between"
                >
                  <span>MISSION PRIORITAIRE</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* CARD 02: CONTRÔLER */}
            <div className="group rounded-3xl bg-white p-7 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#0B2559] text-white shadow-xs">
                    <Scan className="size-7" />
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-400">
                    02
                  </span>
                </div>
                <h3 className="font-display text-lg font-black text-[#0B2559] mb-3 group-hover:text-[#0077D4] transition">
                  CONTRÔLER & DÉPLOYER
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Superviser l'acquisition et le déploiement opérationnel des 53 scanners nouvelle génération, radars et équipements de télésurveillance sur 120 sites frontaliers.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50">
                <Link
                  to="/programme"
                  className="text-[11px] font-black uppercase tracking-widest text-[#0B2559] hover:underline flex items-center justify-between"
                >
                  <span>MISSION PRIORITAIRE</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* CARD 03: SÉCURISER */}
            <div className="group rounded-3xl bg-white p-7 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#CE1126] text-white shadow-xs">
                    <ShieldAlert className="size-7" />
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-400">
                    03
                  </span>
                </div>
                <h3 className="font-display text-lg font-black text-[#0B2559] mb-3 group-hover:text-[#CE1126] transition">
                  SÉCURISER & INTÉGRER
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sécuriser les corridors douaniers, interconnecter les flux avec le Guichet Unique et fiabiliser la collecte de la Redevance Rémunératoire Informatique (RRI).
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50">
                <Link
                  to="/programme"
                  className="text-[11px] font-black uppercase tracking-widest text-[#CE1126] hover:underline flex items-center justify-between"
                >
                  <span>MISSION PRIORITAIRE</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* CARD 04: MOBILISER LES RECETTES */}
            <div className="group rounded-3xl bg-white p-7 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#EAB308] text-white shadow-xs">
                    <TrendingUp className="size-7" />
                  </div>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold text-slate-400">
                    04
                  </span>
                </div>
                <h3 className="font-display text-lg font-black text-[#0B2559] mb-3 group-hover:text-[#EAB308] transition">
                  MOBILISER LES RECETTES
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Accroître l'efficacité douanière, lutter contre la fraude et maximiser les recettes publiques pour soutenir le budget et le développement de la République.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50">
                <Link
                  to="/programme"
                  className="text-[11px] font-black uppercase tracking-widest text-[#B45309] hover:underline flex items-center justify-between"
                >
                  <span>MISSION PRIORITAIRE</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. SECTION DU MINISTRE — REVISITÉ SELON IMAGE 4          */}
      {/* ========================================================= */}
      <section className="bg-gradient-to-r from-[#06173B] via-[#0A2254] to-[#071C44] text-white py-16 lg:py-24 border-b border-blue-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* LEFT: PORTRAIT DU MINISTRE ENCADRÉ EN OR (IMAGE 4) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative max-w-sm sm:max-w-md w-full">
                {/* GOLDEN CORNER ACCENTS (EXACT STYLE OF IMAGE 4) */}
                <div className="absolute -top-3 -left-3 size-12 border-t-4 border-l-4 border-[#F59E0B] z-20 pointer-events-none" />
                <div className="absolute -bottom-3 -left-3 size-12 border-b-4 border-l-4 border-[#F59E0B] z-20 pointer-events-none" />

                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-900 border border-white/10">
                  <img
                    src="/brand/ministre-doudou-fwamba.png"
                    alt="S.E. Doudou Fwamba Likunde Li-Botayi, Ministre des Finances"
                    className="w-full h-auto object-cover object-top filter brightness-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  
                  {/* BOTTOM CAPTION */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#F59E0B]">
                      RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
                    </p>
                    <p className="text-base font-black text-white mt-0.5">
                      S.E. Doudou Fwamba Likunde Li-Botayi
                    </p>
                    <p className="text-xs font-semibold text-slate-300">
                      Ministre des Finances
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: TEXTE ET ENGAGEMENT DU MINISTRE (STYLE IMAGE 4) */}
            <div className="lg:col-span-7">
              {/* KICKER */}
              <div className="flex items-center gap-2 mb-3">
                <span className="h-0.5 w-6 bg-[#F59E0B]" />
                <span className="text-xs font-black uppercase tracking-widest text-[#F59E0B]">
                  LE MINISTRE
                </span>
              </div>

              {/* TITLE */}
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-snug">
                S.E.M. le Ministre des Finances
              </h2>
              <p className="text-sm font-semibold text-sky-200 mt-1 mb-6">
                Ministère des Finances — République Démocratique du Congo
              </p>

              {/* QUOTE BLOCK */}
              <div className="relative pl-6 py-2 mb-6 border-l-3 border-[#0077D4]">
                <blockquote className="text-base sm:text-lg italic text-slate-100 font-medium leading-relaxed">
                  « Faire de la modernisation douanière un levier stratégique de mobilisation des recettes publiques, de sécurisation de nos frontières et de facilitation du commerce extérieur, dans un écosystème transparent et responsable. »
                </blockquote>
              </div>

              {/* BULLET POINTS (IMAGE 4) */}
              <div className="space-y-3 mb-8 text-xs sm:text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <span className="text-[#F59E0B] font-bold text-sm">✦</span>
                  <p>
                    <strong className="text-white">Modernisation technologique :</strong> Déploiement accéléré des 53 scanners non intrusifs et télésurveillance sur 120 postes frontaliers.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#F59E0B] font-bold text-sm">✦</span>
                  <p>
                    <strong className="text-white">Interconnexion numérique intégrale :</strong> Interopérabilité des flux de dédouanement avec le Guichet Unique et le système bancaire.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#F59E0B] font-bold text-sm">✦</span>
                  <p>
                    <strong className="text-white">Mobilisation et intégrité :</strong> Sécurisation des corridors douaniers et maximisation des recettes publiques pour le Trésor public.
                  </p>
                </div>
              </div>

              {/* ACTION BUTTONS (IMAGE 4 STYLE) */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/a-propos"
                  className="rounded-lg bg-[#F59E0B] hover:bg-[#d97706] text-slate-950 px-6 py-3 text-xs font-black uppercase tracking-wider shadow-md transition-all duration-200 hover:scale-[1.02]"
                >
                  Vision du Ministre
                </Link>
                <Link
                  to="/programme"
                  className="rounded-lg bg-white/10 hover:bg-white/20 border border-white/30 text-white px-6 py-3 text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-200 hover:scale-[1.02]"
                >
                  Missions & Attributions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. DERNIÈRES COMMUNICATIONS OFFICIELLES                   */}
      {/* ========================================================= */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                COMMUNIQUÉS
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2559] tracking-tight mt-1">
                LES DERNIÈRES COMMUNICATIONS OFFICIELLES
              </h2>
            </div>
            <Link
              to="/actualites"
              className="rounded-full border border-slate-300 hover:border-[#0055B8] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 hover:text-[#0055B8] transition flex items-center gap-1.5"
            >
              <span>Voir tous les communiqués</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* NOTICE 1 */}
            <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>14 août 2025</span>
                  </span>
                  <span className="font-extrabold uppercase text-[10px] text-[#D0122D] tracking-wider">
                    Arrêté Ministériel
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-black text-[#0B2559] hover:text-[#0055B8] transition leading-snug">
                  <Link to="/actualites/arrete-057-creation-ugp-mod">
                    Organisation et fonctionnement de l'UGP-MOD : arrêté n° 057
                  </Link>
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Le Ministre des Finances fixe le mandat régalien, la structure du Comité de pilotage, la Coordination et les neuf sections techniques de l'Unité.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  to="/actualites/arrete-057-creation-ugp-mod"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire le communiqué complet</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>

            {/* NOTICE 2 */}
            <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>12 août 2025</span>
                  </span>
                  <span className="font-extrabold uppercase text-[10px] text-[#D0122D] tracking-wider">
                    Financement RRI
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-black text-[#0B2559] hover:text-[#0055B8] transition leading-snug">
                  <Link to="/actualites/arrete-056-redevance-rri">
                    Cadre de la Redevance Rémunératoire Informatique (RRI)
                  </Link>
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  L'arrêté n° 056 encadre la ressource principale affectée aux investissements technologiques et au fonctionnement pérenne du programme.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  to="/actualites/arrete-056-redevance-rri"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire le communiqué complet</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>

            {/* NOTICE 3 */}
            <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>27 mars 2026</span>
                  </span>
                  <span className="font-extrabold uppercase text-[10px] text-[#D0122D] tracking-wider">
                    Conseil des Ministres
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-black text-[#0B2559] hover:text-[#0055B8] transition leading-snug">
                  <Link to="/actualites/conseil-ministres-pmod-mars-2026">
                    Programme accéléré d'investissements : première phase de 300 M USD
                  </Link>
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Présentation au Conseil des ministres du prêt syndiqué bancaire garanti par la RRI pour accélérer le déploiement des scanners et radars.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  to="/actualites/conseil-ministres-pmod-mars-2026"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire le communiqué complet</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. COMPRENDRE LES ENJEUX DU PROGRAMME                     */}
      {/* ========================================================= */}
      <section className="py-16 lg:py-24 bg-[#FAFCFF] border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2559] tracking-tight">
                COMPRENDRE LES ENJEUX DU PROGRAMME
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Éclairages récents sur le déploiement des scanners, la conformité douanière, la sécurisation des corridors et la mobilisation des recettes.
              </p>
            </div>
            <Link
              to="/actualites"
              className="rounded-full border border-slate-300 hover:border-[#0055B8] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 hover:text-[#0055B8] transition flex items-center gap-1.5"
            >
              <span>Toutes les actualités</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* ARTICLE 1 */}
            <article className="group rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-800">
                  <img
                    src="/hero/hero-scanner.png"
                    alt="Scanners de contrôle non intrusif"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>27 mars 2026</span>
                  </div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-[#0055B8] mb-2">
                    Modernisation Douanière
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B2559] group-hover:text-[#0055B8] transition-colors leading-snug">
                    <Link to="/actualites/conseil-ministres-pmod-mars-2026">
                      Déploiement massif des scanners mobiles et fixes à Kinshasa et Kasumbalesa
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    Accélération du contrôle non intrusif pour réduire le temps de dédouanement tout en garantissant une traçabilité rigoureuse.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link
                  to="/actualites/conseil-ministres-pmod-mars-2026"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire l'article</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>

            {/* ARTICLE 2 */}
            <article className="group rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-800">
                  <img
                    src="/hero/hero-frontiere.png"
                    alt="Plan d'investissement 2026-2030"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>15 janvier 2026</span>
                  </div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-[#0055B8] mb-2">
                    Réforme Stratégique
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B2559] group-hover:text-[#0055B8] transition-colors leading-snug">
                    <Link to="/actualites/plan-investissement-2026-2030">
                      Plan d'investissement 2026–2030 : 801 millions USD pour 45 projets
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    Répartition budgétaire priorisant les infrastructures frontalières (60,4%), la télésurveillance et l'interconnexion numérique.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link
                  to="/actualites/plan-investissement-2026-2030"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire l'article</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>

            {/* ARTICLE 3 */}
            <article className="group rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-800">
                  <img
                    src="/hero/hero-port.png"
                    alt="Guichet unique intégral"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>18 janvier 2026</span>
                  </div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-[#0055B8] mb-2">
                    Facilitation Commerciale
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B2559] group-hover:text-[#0055B8] transition-colors leading-snug">
                    <Link to="/actualites/guichet-unique-interconnexion">
                      Interconnexion douanière et interopérabilité avec le Guichet Unique
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    Harmonisation des flux de données entre la DGDA, les banques partenaires et les plateformes logistiques frontalières.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link
                  to="/actualites/guichet-unique-interconnexion"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire l'article</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>

            {/* ARTICLE 4 */}
            <article className="group rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-800">
                  <img
                    src="/hero/hero-reunion.png"
                    alt="Renforcement des capacités DGDA"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                    <Calendar className="size-3.5 text-slate-400" />
                    <span>10 janvier 2026</span>
                  </div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-[#0055B8] mb-2">
                    Coopération Régionale
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B2559] group-hover:text-[#0055B8] transition-colors leading-snug">
                    <Link to="/actualites/securisation-corridors-capacites">
                      Sécurisation des corridors douaniers et formation des inspecteurs
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    Transfert de compétences pour plus de 1 200 agents sur l'interprétation des images scanners et la détection des fraudes.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link
                  to="/actualites/securisation-corridors-capacites"
                  className="text-xs font-bold text-[#0055B8] hover:underline inline-flex items-center gap-1"
                >
                  <span>Lire l'article</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. RUBAN DES CHIFFRES CLÉS DU PROGRAMME                   */}
      {/* ========================================================= */}
      <section className="bg-gradient-to-r from-[#071C44] via-[#0B2559] to-[#0A2254] text-white py-14 shadow-inner">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-xs font-black uppercase tracking-widest text-[#F59E0B] mb-8">
            PORTEFEUILLE STRATÉGIQUE DE MODERNISATION (2026–2030)
          </p>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-5 text-center">
            {KPIS.map((kpi) => (
              <div key={kpi.key} className="p-3">
                <p className="font-display text-3xl sm:text-4xl font-black text-[#F59E0B] tracking-tight">
                  {kpi.value}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-300">
                  {text(kpi.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. ALERTE CITOYENNE & SIGNALEMENT                         */}
      {/* ========================================================= */}
      <section className="bg-gradient-to-r from-[#9E1122] via-[#C4142E] to-[#DC2626] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* LEFT CONTENT (7 COLS) */}
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-black uppercase tracking-widest text-red-200 mb-3">
                ALERTE CITOYENNE & INTÉGRITÉ
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight uppercase text-white">
                SIGNALER UNE ACTIVITÉ DOUANIÈRE ILLÉGALE PROTÈGE L'INTÉRÊT PUBLIC.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-red-100 leading-relaxed max-w-2xl">
                Chaque alerte peut déclencher une analyse, une vérification et des suites coordonnées avec les autorités habilitées (Ministère des Finances, DGDA, Parquet).
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact#signalement"
                  className="rounded-full bg-white text-[#C4142E] hover:bg-slate-100 px-7 py-3.5 text-xs font-black uppercase tracking-wider shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Signaler une activité
                </Link>
                <Link
                  to="/programme"
                  className="rounded-full bg-black/20 hover:bg-black/30 border border-white/30 text-white px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider backdrop-blur-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Comprendre la procédure
                </Link>
              </div>
            </div>

            {/* RIGHT GLASSMORPHISM CARD (5 COLS) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/10 backdrop-blur-md p-6 sm:p-8 border border-white/20 shadow-2xl text-white">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90 mb-6">
                  QUE DEVIENT VOTRE ALERTE ?
                </h3>

                <ol className="space-y-5 text-xs sm:text-sm">
                  <li className="flex items-start gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C4142E] font-black text-xs shadow-xs">
                      1
                    </span>
                    <span className="text-white/95 leading-relaxed pt-0.5">
                      Enregistrement sécurisé du signalement et des éléments transmis.
                    </span>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C4142E] font-black text-xs shadow-xs">
                      2
                    </span>
                    <span className="text-white/95 leading-relaxed pt-0.5">
                      Analyse des faits et vérification des autorisations douanières.
                    </span>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C4142E] font-black text-xs shadow-xs">
                      3
                    </span>
                    <span className="text-white/95 leading-relaxed pt-0.5">
                      Traitement par l'UGP-MOD ou transmission aux services habilités.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
