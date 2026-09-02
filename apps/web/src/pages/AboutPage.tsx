import { useTranslation } from "react-i18next";
import { DEFINITION_FR, INSTITUTION, MISSIONS_FR, ORG_POSTS, ORG_SECTIONS } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";

export function AboutPage() {
  const { t } = useTranslation();
  const text = useT();
  const copil = t("about.copilMissions", { returnObjects: true }) as string[];

  return (
    <div>
      <PageHero kicker={t("about.kicker")} title={t("about.title")} lead={DEFINITION_FR} />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12">
        <section>
          <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">CADRE JURIDIQUE</span>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-[#002D62] tracking-tight">{t("about.legal")}</h2>
          <ul className="mt-4 space-y-2.5 text-slate-700 text-sm">
            <li className="flex items-center gap-2"><span className="size-1.5 bg-[#EE7203] rounded-full inline-block"></span>{INSTITUTION.legalAct}</li>
            <li className="flex items-center gap-2"><span className="size-1.5 bg-[#EE7203] rounded-full inline-block"></span>{INSTITUTION.rriAct}</li>
            <li className="flex items-center gap-2"><span className="size-1.5 bg-[#EE7203] rounded-full inline-block"></span>{INSTITUTION.tutelle} — {INSTITUTION.minister}</li>
            <li className="flex items-center gap-2"><span className="size-1.5 bg-[#EE7203] rounded-full inline-block"></span>{t("about.reporting")}</li>
          </ul>
        </section>

        <section>
          <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">ROLES & OBJECTIFS</span>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-[#002D62] tracking-tight">{t("about.missions")}</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-2">
            {MISSIONS_FR.map((mission) => (
              <li key={mission} className="border-l-4 border-[#EE7203] bg-white p-5 border-y border-r border-slate-200 text-sm text-slate-700 leading-relaxed shadow-xs rounded-xs">
                {mission}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">ORGANISATION</span>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-[#002D62] tracking-tight">{t("about.governance")}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article className="bg-[#001a40] p-7 text-white border-t-4 border-[#EE7203] rounded-xs shadow-md">
              <h3 className="font-display text-2xl font-extrabold text-[#EE7203] tracking-tight">{t("about.copilTitle")}</h3>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">{t("about.copilLead")}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {copil.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#EE7203] font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="bg-white p-7 border border-slate-200 rounded-xs shadow-xs">
              <h3 className="font-display text-2xl font-extrabold text-[#002D62] tracking-tight">{t("about.coordTitle")}</h3>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{t("about.coordLead")}</p>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">{t("about.succession")}</p>
            </article>
          </div>
        </section>

        <section>
          <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">STRUCTURE TECH</span>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-[#002D62] tracking-tight">{t("about.sections")}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ORG_SECTIONS.map((section) => (
              <article key={section.slug} className="bg-white p-5 border border-slate-200 hover:border-[#EE7203] transition-colors rounded-xs">
                <h3 className="font-bold text-[#002D62]">{text(section.title)}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{text(section.summary)}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <span className="text-xs font-bold uppercase tracking-widest text-[#EE7203]">EFFECTIFS</span>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-[#002D62] tracking-tight">{t("about.posts")}</h2>
          <div className="mt-6 overflow-x-auto bg-white border border-slate-200 rounded-xs">
            <table className="table w-full text-left text-sm">
              <thead className="bg-[#001a40] text-white">
                <tr>
                  <th className="py-3 px-4 font-bold text-xs uppercase tracking-wider text-[#EE7203]">N°</th>
                  <th className="py-3 px-4 font-bold text-xs uppercase tracking-wider">Poste</th>
                  <th className="py-3 px-4 font-bold text-xs uppercase tracking-wider">Désignation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {ORG_POSTS.map((post) => (
                  <tr key={post.number} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-[#002D62]">{post.number}</td>
                    <td className="py-3 px-4 font-semibold text-[#002D62]">{text(post.title)}</td>
                    <td className="py-3 px-4 text-xs">{text(post.designation)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

