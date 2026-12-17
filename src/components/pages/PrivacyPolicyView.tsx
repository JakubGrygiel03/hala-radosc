"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export function PrivacyPolicyView() {
  const { t } = useLanguage();
  const copy = t.privacy;

  return (
    <section className="section-pad bg-paper">
      <div className="container-site max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink md:text-4xl">
          {copy.title}
        </h1>
        <div className="prose-hala mt-8 space-y-8 text-base leading-relaxed text-muted">
          {copy.sections.map((section) => (
            <section key={section.id} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-ink">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.id}-${index}`} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <p className="rounded-[2px] border border-border-light bg-warm-white px-4 py-3 text-sm text-muted">
            {copy.draftNote}
          </p>
        </div>
      </div>
    </section>
  );
}
