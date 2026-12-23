"use client";

import { useIntl } from "react-intl";

export default function About() {
  const intl = useIntl();

  return (
    <section className="border-t border-text/15 py-16 sm:py-24 lg:py-28" id="about">
      <div className="grid gap-8 md:grid-cols-[.65fr_1.35fr] md:gap-16">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          {intl.formatMessage({ id: "about_title" })}
        </h2>
        <p className="max-w-3xl text-xl leading-relaxed text-text/75 sm:text-2xl">
          {intl.formatMessage({ id: "about_text" })}
        </p>
      </div>
    </section>
  );
}
