import { useTranslation } from "react-i18next";
import { AXES, FINANCE_YEARS, formatUsd, TOTAL_BUDGET_USD } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";

export function ProgrammePage() {
  const { t } = useTranslation();
  const text = useT();
  const maxDisbursement = Math.max(...FINANCE_YEARS.map((row) => Math.max(row.rriRevenue, row.totalDisbursement)));

  return (
    <div>
      <PageHero kicker={t("programme.kicker")} title={t("programme.title")} lead={t("programme.lead")} />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="border-l-4 border-gold bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">Phase accélérée</p>
            <p className="mt-2 text-sm leading-relaxed">{t("programme.phase1")}</p>
          </article>
          <article className="border-l-4 border-rdc-blue bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-rdc-blue">Partenariat</p>
            <p className="mt-2 text-sm leading-relaxed">{t("programme.phase2")}</p>
          </article>
        </div>

        <section>
          <h2 className="font-display text-2xl text-navy">{t("programme.budget")}</h2>
          <p className="mt-1 text-sm text-base-content/60">{formatUsd(TOTAL_BUDGET_USD)}</p>
          <div className="mt-6 overflow-x-auto bg-white">
            <table className="table">
              <thead>
                <tr>
                  <th>Axe</th>
                  <th>{t("common.period")}</th>
                  <th>{t("programme.projects")}</th>
                  <th>Budget</th>
                  <th>{t("common.share")}</th>
                </tr>
              </thead>
              <tbody>
                {AXES.map((axis) => (
                  <tr key={axis.code}>
                    <td>
                      <span className="font-semibold text-navy">{axis.code}</span> {text(axis.name)}
                      <div className="mt-2 h-1.5 max-w-xs bg-base-300">
                        <div className="h-full bg-navy" style={{ width: `${Math.max(axis.share, 1.2)}%` }} />
                      </div>
                    </td>
                    <td>{axis.period}</td>
                    <td>{axis.projects}</td>
                    <td>{formatUsd(axis.budgetUsd)}</td>
                    <td>{axis.share} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl text-navy">{t("programme.finance")}</h2>
          <div className="mt-6 space-y-5 bg-white p-6">
            {FINANCE_YEARS.map((row) => (
              <div key={row.year}>
                <p className="mb-2 text-sm font-semibold">{row.year}</p>
                <Bar label={t("programme.rri")} value={row.rriRevenue} max={maxDisbursement} tone="gold" />
                <Bar label={t("programme.disbursed")} value={row.totalDisbursement} max={maxDisbursement} tone="navy" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Bar({
  label,
  value,
  max,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  tone: "gold" | "navy";
}) {
  return (
    <div className="mb-2">
      <div className="mb-1 flex justify-between text-xs">
        <span>{label}</span>
        <span>{formatUsd(value)}</span>
      </div>
      <div className="h-3 bg-base-300">
        <div className={tone === "gold" ? "h-full bg-gold" : "h-full bg-navy"} style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}
