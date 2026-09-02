import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { INSTITUTION } from "@ugpmod/shared";
import { 
  MessageSquare, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Linkedin, 
  ExternalLink 
} from "lucide-react";

export function SiteFooter() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-[#0055B8] text-white">
      {/* SOCIAL MEDIA CALLOUT & ICONS ACF STYLE (SCREENSHOT 5) */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 text-center">
        {/* CENTER EMBLEM */}
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-white/10 p-2 backdrop-blur-xs">
          <img
            src="/brand/logo-ugp-mod.png"
            alt="UGP-MOD"
            className="size-12 rounded-full object-cover"
          />
        </div>

        <p className="mx-auto max-w-xl text-base font-medium text-white/95">
          Si vous voulez découvrir en images notre actualité et nos réalisations, suivez-nous sur les réseaux sociaux !
        </p>

        {/* SOCIAL ICONS ROW */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {[
            { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
            { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
            { Icon: Twitter, href: "https://twitter.com", label: "X" },
            { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
            { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-full bg-white text-[#0055B8] transition-all duration-200 hover:scale-110 hover:bg-[#EE7203] hover:text-white shadow-xs"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </div>

      {/* 4-COLUMN FOOTER LINKS GRID (SCREENSHOT 5) */}
      <div className="border-t border-white/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
          {/* COL 1: QUI SOMMES-NOUS */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">
              Qui sommes-nous ?
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-white/80">
              <li>
                <Link to="/a-propos" className="hover:text-white hover:underline transition-colors">
                  Nous découvrir
                </Link>
              </li>
              <li>
                <Link to="/programme" className="hover:text-white hover:underline transition-colors">
                  Nos 5 axes stratégiques
                </Link>
              </li>
              <li>
                <Link to="/realisations" className="hover:text-white hover:underline transition-colors">
                  Réalisations & Impact
                </Link>
              </li>
              <li>
                <Link to="/actualites" className="hover:text-white hover:underline transition-colors">
                  Actualités officielles
                </Link>
              </li>
              <li>
                <span className="text-white/60">Transparence budgétaire (400M USD)</span>
              </li>
            </ul>
          </div>

          {/* COL 2: AGIR AVEC NOUS */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">
              Agir avec nous
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-white/80">
              <li>
                <Link to="/marches" className="hover:text-white hover:underline transition-colors">
                  Appels d'offres & Marchés
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  E-Services douaniers
                </Link>
              </li>
              <li>
                <Link to="/documents" className="hover:text-white hover:underline transition-colors">
                  Documentation & Textes légaux
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Devenir partenaire institutionnel
                </Link>
              </li>
            </ul>
          </div>

          {/* COL 3: CONTACTEZ-NOUS */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">
              Contactez-nous
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-white/80">
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Formulaire de contact
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Signalement éthique & intégrité
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Relations presse & communication
                </Link>
              </li>
              <li>
                <span className="block text-white/70">{INSTITUTION.address}</span>
              </li>
            </ul>
          </div>

          {/* COL 4: NOTRE RESEAU INTERNATIONAL & TUTELLE */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">
              Tutelles & Réseau
            </h3>
            <ul className="mt-4 space-y-2 text-xs font-medium text-white/80">
              <li>
                <a
                  href="https://presidence.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white hover:underline transition-colors"
                >
                  <span>{t("footer.presidency")}</span>
                  <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.primature.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white hover:underline transition-colors"
                >
                  <span>{t("footer.primature")}</span>
                  <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={INSTITUTION.parentSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white hover:underline transition-colors"
                >
                  <span>{t("footer.finances")}</span>
                  <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={INSTITUTION.dgdaSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white hover:underline transition-colors"
                >
                  <span>{t("footer.dgda")}</span>
                  <ExternalLink className="size-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM LEGAL BAR */}
      <div className="border-t border-white/10 bg-[#004799]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-white/75">
          <p>
            © {year} {t("brand.tutelle")} — {t("brand.unit")} ({INSTITUTION.shortName})
          </p>
          <div className="flex gap-4">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">
              Mentions Légales
            </Link>
            <Link to="/accessibilite" className="hover:text-white transition-colors">
              Accessibilité
            </Link>
            <a
              className="font-bold text-[#EE7203] hover:underline"
              href="https://mokili.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              MOKILI FRAMEWORK
            </a>
          </div>
        </div>
      </div>

      {/* FLOATING WHATSAPP / CONTACT BUTTON ACF STYLE */}
      <a
        href="https://wa.me/243810000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#1EBE5D]"
        title="Contacter l'UGP-MOD sur WhatsApp"
      >
        <MessageSquare className="size-7 fill-white" />
      </a>
    </footer>
  );
}


