import { Formik, Form, Field, ErrorMessage } from "formik";
import { useSearchParams, useLocation } from "react-router-dom";
import * as yup from "yup";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  User,
  Mail,
  Send,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  MapPin,
  Clock,
  Lock,
  Loader2,
  Building2,
} from "lucide-react";
import { INSTITUTION } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { postContact } from "@/lib/api";

const schema = yup.object({
  name: yup.string().trim().min(2, "Le nom doit comporter au moins 2 caractères").max(180).required("Ce champ est obligatoire"),
  email: yup.string().trim().email("Adresse e-mail invalide").required("L'adresse e-mail est obligatoire"),
  topic: yup.string().oneOf(["information", "marche", "integrite", "presse", "autre"]).required("Veuillez sélectionner un motif"),
  message: yup.string().trim().min(12, "Le message doit comporter au moins 12 caractères").max(4000).required("Veuillez saisir votre message"),
  website: yup.string().max(0),
});

const TOPICS = ["information", "marche", "integrite", "presse", "autre"] as const;

export function ContactPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const location = useLocation();
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  const isSignalement = location.hash === "#signalement" || params.get("topic") === "integrite";
  const initialTopic = isSignalement
    ? "integrite"
    : (TOPICS.find((item) => item === params.get("topic")) ?? "information");

  useEffect(() => {
    if (location.hash === "#signalement") {
      const el = document.getElementById("signalement");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <PageHero
        kicker={isSignalement ? "Intégrité & Transparence Douanière" : t("contact.kicker")}
        title={isSignalement ? "Signalement d'Irrégularité & Contact Officiel" : t("contact.title")}
        lead={
          isSignalement
            ? "Signalez toute anomalie, fraude ou entrave constatée sur la chaîne douanière. Votre démarche est traitée avec la plus stricte confidentialité."
            : t("contact.lead")
        }
      />

      <div id="signalement" className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* LEFT COLUMN: INSTITUTIONAL RECEPTION & CONFIDENTIALITY (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            {/* OFFICIAL CONTACT CARD */}
            <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-sm border border-slate-200/80">
              <div className="flex items-center gap-3 mb-5 pb-5 border-b border-slate-100">
                <div className="size-11 rounded-xl bg-[#002D62] text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0">
                  <Building2 className="size-5 text-[#93C5FD]" />
                </div>
                <div>
                  <h3 className="font-display text-base font-black text-[#0B2559]">
                    {INSTITUTION.legalName}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    {INSTITUTION.tutelle}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="size-4.5 text-[#0077D4] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold mb-0.5">Adresse physique</strong>
                    <span>{INSTITUTION.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="size-4.5 text-[#0077D4] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold mb-0.5">Courriel officiel</strong>
                    <a
                      href={`mailto:${INSTITUTION.email}`}
                      className="text-[#0077D4] hover:underline font-medium"
                    >
                      {INSTITUTION.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="size-4.5 text-[#0077D4] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold mb-0.5">Permanence & Accueil</strong>
                    <span>Du lundi au vendredi, de 08h30 à 16h30</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CONFIDENTIALITY & INTEGRITY COMMITMENT CARD */}
            <div className="rounded-2xl bg-gradient-to-br from-[#06173B] to-[#0A2254] p-6 text-white shadow-md border border-blue-900">
              <div className="flex items-center gap-2.5 mb-3">
                <ShieldCheck className="size-5 text-[#F59E0B]" />
                <h4 className="text-xs font-black uppercase tracking-wider text-[#F59E0B]">
                  Garantie d'intégrité & anonymat
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
                Les signalements transmis via ce canal technique sont cryptés et traités sous habilitation spéciale, en coordination avec le Comité de pilotage et l'Inspection des Finances.
              </p>
              <div className="flex items-center gap-2 text-[11px] text-sky-200 font-medium">
                <Lock className="size-3.5 text-[#F59E0B]" />
                <span>Protection stricte de l'informateur et des données.</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: MODERN ALIGNED FORM (7 COLS) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 sm:p-8 lg:p-9 shadow-sm border border-slate-200/80">
              {/* FORM HEADER */}
              <div className="mb-6 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0077D4] mb-1">
                  <span>✦ Formulaire de Transmission Sécurisée</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#0B2559]">
                  Transmettre un message ou un signalement
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tous les champs marqués d'un astérisque (<span className="text-red-500 font-bold">*</span>) sont requis.
                </p>
              </div>

              {/* SIGNALEMENT ALERT NOTICE */}
              {isSignalement && (
                <div className="mb-6 rounded-xl bg-amber-50 p-4 border border-amber-200 flex items-start gap-3">
                  <AlertTriangle className="size-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-950 leading-relaxed">
                    <strong className="block font-bold mb-0.5">Objet présélectionné : Signalement / Intégrité</strong>
                    Vous vous apprêtez à signaler une non-conformité ou une pratique suspecte. Merci d'apporter le maximum de précisions (dates, lieux, postes douaniers, véhicules ou conteneurs concernés).
                  </div>
                </div>
              )}

              <Formik
                initialValues={{ name: "", email: "", topic: initialTopic, message: "", website: "" }}
                validationSchema={schema}
                enableReinitialize
                onSubmit={async (values, helpers) => {
                  setStatus("idle");
                  const ok = await postContact(values);
                  setStatus(ok ? "ok" : "err");
                  if (ok) {
                    helpers.resetForm();
                  }
                  helpers.setSubmitting(false);
                }}
              >
                {({ isSubmitting, errors, touched }) => (
                  <Form className="space-y-5">
                    {/* ROW 1: RESPONSIVE 2-COLUMN (NAME & EMAIL) */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* FIELD: NAME */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          <span>{t("contact.name")}</span>
                          <span className="text-red-500 ml-1">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <User className="size-4" />
                          </div>
                          <Field
                            id="contact-name"
                            name="name"
                            placeholder="Ex: Jean-Baptiste Lumumba"
                            className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-xs ${
                              touched.name && errors.name
                                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                : "border-slate-300 focus:border-[#0077D4] focus:ring-2 focus:ring-[#0077D4]/20"
                            }`}
                          />
                        </div>
                        <ErrorMessage
                          name="name"
                          component="p"
                          className="mt-1 text-xs font-medium text-red-600"
                        />
                      </div>

                      {/* FIELD: EMAIL */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          <span>{t("contact.email")}</span>
                          <span className="text-red-500 ml-1">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <Mail className="size-4" />
                          </div>
                          <Field
                            id="contact-email"
                            name="email"
                            type="email"
                            placeholder="nom@domaine.cd"
                            className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-xs ${
                              touched.email && errors.email
                                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                : "border-slate-300 focus:border-[#0077D4] focus:ring-2 focus:ring-[#0077D4]/20"
                            }`}
                          />
                        </div>
                        <ErrorMessage
                          name="email"
                          component="p"
                          className="mt-1 text-xs font-medium text-red-600"
                        />
                      </div>
                    </div>

                    {/* ROW 2: TOPIC SELECTOR */}
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        <span>{t("contact.topic")}</span>
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <Field
                        as="select"
                        id="contact-topic"
                        name="topic"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:border-[#0077D4] focus:ring-2 focus:ring-[#0077D4]/20 focus:outline-none transition-all shadow-xs cursor-pointer"
                      >
                        {TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {t(`contact.topics.${topic}`)}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage
                        name="topic"
                        component="p"
                        className="mt-1 text-xs font-medium text-red-600"
                      />
                    </div>

                    {/* ROW 3: MESSAGE TEXTAREA */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        <span>{t("contact.message")}</span>
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <Field
                        as="textarea"
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="Rédigez ici votre message ou décrivez précisément la situation observée..."
                        className={`w-full rounded-xl border bg-white p-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-xs resize-y min-h-[140px] ${
                          touched.message && errors.message
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-slate-300 focus:border-[#0077D4] focus:ring-2 focus:ring-[#0077D4]/20"
                        }`}
                      />
                      <ErrorMessage
                        name="message"
                        component="p"
                        className="mt-1 text-xs font-medium text-red-600"
                      />
                    </div>

                    {/* HONEYPOT ANTI-SPAM (HIDDEN) */}
                    <div className="hidden" aria-hidden="true">
                      <Field name="website" tabIndex={-1} autoComplete="off" />
                    </div>

                    {/* STATUS NOTIFICATIONS */}
                    {status === "ok" && (
                      <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 flex items-start gap-3">
                        <CheckCircle2 className="size-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-xs font-bold text-emerald-900">
                            Transmission confirmée !
                          </strong>
                          <p className="text-xs text-emerald-800 mt-0.5">
                            {t("contact.success")}
                          </p>
                        </div>
                      </div>
                    )}

                    {status === "err" && (
                      <div className="rounded-xl bg-red-50 p-4 border border-red-200 flex items-start gap-3">
                        <AlertTriangle className="size-5 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-xs font-bold text-red-900">
                            Erreur de transmission
                          </strong>
                          <p className="text-xs text-red-800 mt-0.5">
                            {t("contact.error")}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* SUBMIT BUTTON */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-[11px] text-slate-400">
                        Vos informations restent confidentielles et sécurisées.
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#002D62] hover:bg-[#001F4D] active:scale-[0.98] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            <span>Envoi en cours...</span>
                          </>
                        ) : (
                          <>
                            <Send className="size-4" />
                            <span>{t("contact.submit")}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

