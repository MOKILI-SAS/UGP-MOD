import { Formik, Form, Field, ErrorMessage } from "formik";
import { useSearchParams } from "react-router-dom";
import * as yup from "yup";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { INSTITUTION } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { postContact } from "@/lib/api";

const schema = yup.object({
  name: yup.string().trim().min(2).max(180).required(),
  email: yup.string().trim().email().required(),
  topic: yup.string().oneOf(["information", "marche", "integrite", "presse", "autre"]).required(),
  message: yup.string().trim().min(12).max(4000).required(),
  website: yup.string().max(0),
});

const TOPICS = ["information", "marche", "integrite", "presse", "autre"] as const;

export function ContactPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const initialTopic = TOPICS.find((item) => item === params.get("topic")) ?? "information";

  return (
    <div>
      <PageHero kicker={t("contact.kicker")} title={t("contact.title")} lead={t("contact.lead")} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2">
        <div className="bg-white p-6 ring-1 ring-base-300">
          <p className="font-semibold text-navy">{INSTITUTION.legalName}</p>
          <p className="mt-3 text-sm leading-relaxed text-base-content/75">
            {INSTITUTION.address}
            <br />
            {INSTITUTION.email}
            <br />
            {INSTITUTION.parentSite.replace("https://", "")}
          </p>
        </div>
        <Formik
          initialValues={{ name: "", email: "", topic: initialTopic, message: "", website: "" }}
          validationSchema={schema}
          onSubmit={async (values, helpers) => {
            const ok = await postContact(values);
            setStatus(ok ? "ok" : "err");
            if (ok) helpers.resetForm();
            helpers.setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4 bg-white p-6 ring-1 ring-base-300">
              <label className="form-control">
                <span className="label-text">{t("contact.name")}</span>
                <Field name="name" className="input input-bordered rounded-sm" />
                <ErrorMessage name="name" component="span" className="text-sm text-error" />
              </label>
              <label className="form-control">
                <span className="label-text">{t("contact.email")}</span>
                <Field name="email" type="email" className="input input-bordered rounded-sm" />
                <ErrorMessage name="email" component="span" className="text-sm text-error" />
              </label>
              <label className="form-control">
                <span className="label-text">{t("contact.topic")}</span>
                <Field as="select" name="topic" className="select select-bordered rounded-sm">
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {t(`contact.topics.${topic}`)}
                    </option>
                  ))}
                </Field>
              </label>
              <label className="form-control">
                <span className="label-text">{t("contact.message")}</span>
                <Field as="textarea" name="message" className="textarea textarea-bordered h-32 rounded-sm" />
                <ErrorMessage name="message" component="span" className="text-sm text-error" />
              </label>
              <div className="hidden" aria-hidden>
                <Field name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <button type="submit" className="btn rounded-sm bg-navy text-white" disabled={isSubmitting}>
                {t("contact.submit")}
              </button>
              {status === "ok" ? <p className="text-success">{t("contact.success")}</p> : null}
              {status === "err" ? <p className="text-error">{t("contact.error")}</p> : null}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
