"use client";

import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function PrivacyPolicyView() {
  const { t } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;
  const copy = t.privacy;

  return (
    <section className="section-pad bg-paper">
      <div className="container-site max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink md:text-4xl">
          {copy.title}
        </h1>
        <div className="prose-hala mt-8 space-y-6 text-base leading-relaxed text-muted">
          <p>{copy.intro}</p>
          <h2 className="font-display text-xl font-semibold text-ink">
            {copy.whatDataTitle}
          </h2>
          <p>{copy.whatDataBody}</p>
          <h2 className="font-display text-xl font-semibold text-ink">
            {copy.purposeTitle}
          </h2>
          <p>{copy.purposeBody}</p>
          <h2 className="font-display text-xl font-semibold text-ink">
            {copy.basisTitle}
          </h2>
          <p>{copy.basisBody}</p>
          <h2 className="font-display text-xl font-semibold text-ink">
            {copy.rightsTitle}
          </h2>
          <p>
            {copy.rightsBody}{" "}
            <a
              href={`mailto:${contact.email}`}
              className="font-medium text-amarant"
            >
              {contact.email}
            </a>
            .
          </p>
          <p className="text-sm">{copy.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
