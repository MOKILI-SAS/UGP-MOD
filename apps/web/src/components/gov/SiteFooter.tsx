import { Link } from "react-router-dom";
import { INSTITUTION } from "@ugpmod/shared";
import { 
  MapPin, 
  Mail, 
  Phone, 
  ExternalLink,
  AlertTriangle
} from "lucide-react";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2559] text-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4">
        {/* 4 COLUMNS FOOTER (SCREENSHOT 5) */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/10">
          {/* COL 1: INSTITUTIONAL LOGOS & CONTACT INFO (COL 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* 1. UGP-MOD LOGO (FIRST) */}
              <div className="flex items-center gap-2 shrink-0">
                <img
                  src="/brand/logo-ugp-mod.png"
                  alt="UGP-MOD"
                  className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white p-0.5 object-cover shrink-0"
                />
                <div className="leading-tight">
                  <span className="block font-display text-base font-black tracking-tight text-white">
                    UGP-MOD
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#93C5FD]">
                    Programme Modernisation
                  </span>
                </div>
              </div>

              {/* VERTICAL DIVIDER */}
              <div className="h-7 w-px bg-white/20 mx-0.5 hidden sm:block" />

              {/* 2. MINISTÈRE DES FINANCES LOGO (SECOND) */}
              <div className="rounded-lg bg-white p-1 sm:p-1.5 shadow-sm shrink-0 flex items-center">
                <img
                  src="/brand/logo-minfin-rdc.png"
                  alt="Ministère des Finances - RDC"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
            </div>

            <div className="pt-2 text-xs text-white/80 space-y-2.5 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-[#93C5FD] shrink-0 mt-0.5" />
                <span>
                  {INSTITUTION.legalName}<br />
                  {INSTITUTION.tutelle} · {INSTITUTION.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="size-4 text-[#93C5FD] shrink-0" />
                <a href={`mailto:${INSTITUTION.email}`} className="hover:text-white hover:underline transition-colors">
                  {INSTITUTION.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="size-4 text-[#93C5FD] shrink-0" />
                <a href={`tel:${INSTITUTION.phone}`} className="hover:text-white transition-colors">
                  {INSTITUTION.phone}
                </a>
              </div>
            </div>
          </div>

          {/* COL 2: LIENS UTILES (COL 2) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#93C5FD] mb-4">
              Liens utiles
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-white/85">
              <li>
                <Link to="/" className="hover:text-white hover:underline transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="hover:text-white hover:underline transition-colors">
                  Institution & Mandat
                </Link>
              </li>
              <li>
                <Link to="/programme" className="hover:text-white hover:underline transition-colors">
                  Les 9 Axes Stratégiques
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  E-Services Douaniers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Contact & Accès
                </Link>
              </li>
            </ul>
          </div>

          {/* COL 3: RÉFÉRENCES INSTITUTIONNELLES (COL 3) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#93C5FD] mb-4">
              Références institutionnelles
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-white/85">
              <li>
                <a
                  href="https://presidence.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline transition-colors"
                >
                  <span>Présidence de la République</span>
                  <ExternalLink className="size-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.primature.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline transition-colors"
                >
                  <span>Primature</span>
                  <ExternalLink className="size-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href={INSTITUTION.parentSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline transition-colors"
                >
                  <span>Ministère des Finances</span>
                  <ExternalLink className="size-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href={INSTITUTION.dgdaSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline transition-colors"
                >
                  <span>DGDA (Douanes et Accises)</span>
                  <ExternalLink className="size-3 text-white/50" />
                </a>
              </li>
              <li>
                <a
                  href="https://assemblee-nationale.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline transition-colors"
                >
                  <span>Assemblée Nationale</span>
                  <ExternalLink className="size-3 text-white/50" />
                </a>
              </li>
            </ul>
          </div>

          {/* COL 4: PUBLICATIONS & CTA SIGNALER (COL 3) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#93C5FD] mb-4">
              Publications
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-white/85">
              <li>
                <Link to="/documents" className="hover:text-white hover:underline transition-colors">
                  Textes légaux (Arrêtés 056 & 057)
                </Link>
              </li>
              <li>
                <Link to="/actualites" className="hover:text-white hover:underline transition-colors">
                  Communiqués officiels
                </Link>
              </li>
              <li>
                <Link to="/marches" className="hover:text-white hover:underline transition-colors">
                  Avis d'appels d'offres
                </Link>
              </li>
              <li>
                <Link to="/realisations" className="hover:text-white hover:underline transition-colors">
                  Plan d'investissement (801 M USD)
                </Link>
              </li>
            </ul>

            {/* WHITE PILL BUTTON WITH RED TEXT (SCREENSHOT 5) */}
            <div className="pt-5">
              <Link
                to="/contact#signalement"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#D0122D] shadow-md transition-all duration-200 hover:bg-slate-100 hover:scale-[1.02]"
              >
                <AlertTriangle className="size-4" />
                <span>Signaler une activité</span>
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL BAR */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            © {year} {INSTITUTION.tutelle} — {INSTITUTION.legalName} ({INSTITUTION.shortName}). Tous droits réservés.
          </p>
          <div className="flex items-center gap-5 text-white/60">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">
              Mentions Légales
            </Link>
            <span>·</span>
            <Link to="/accessibilite" className="hover:text-white transition-colors">
              Accessibilité
            </Link>
            <span>·</span>
            <a
              className="font-bold text-[#F59E0B] hover:underline"
              href="https://mokili.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              Propulsé par MOKILI
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


