"use client";

import { useIntl } from "react-intl";

export default function Hero() {
  const intl = useIntl();

  return (
    <section className="relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.3fr_.7fr] lg:items-center lg:gap-16 lg:py-28" id="hero">
      <div className="order-2 flex flex-col items-start gap-7 lg:order-1">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-primary sm:text-sm">
          <span className="h-px w-8 bg-primary" />
          {intl.formatMessage({ id: "hero_title" })}
        </div>
        <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[.98] tracking-[-.05em] text-text sm:text-7xl lg:text-8xl">
          {intl.formatMessage({ id: "hero_h1" })}
        </h1>
        <h2 className="max-w-xl text-lg leading-relaxed text-text/65 sm:text-xl">
          {intl.formatMessage({ id: "hero_h2" })}
        </h2>
        <a className="terminal-button" href="#projects">
          <span className="truncate">{intl.formatMessage({ id: "header_projects" })} <span aria-hidden="true">↗</span></span>
        </a>
      </div>
      <div className="relative order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
        <div
          className="aspect-[4/5] w-full bg-cover bg-center grayscale-[15%]"
          role="img"
          aria-label={intl.formatMessage({ id: "hero_img_alt" })}
          style={{ backgroundImage: 'url("/me.jpg")' }}
        />
        <div className="absolute -bottom-5 -left-5 border border-text/15 bg-background px-5 py-4 sm:-left-8">
          <p className="text-xs uppercase tracking-[.18em] text-text/50">{intl.formatMessage({ id: "hero_role_label" })}</p>
          <p className="mt-1 font-serif text-xl">{intl.formatMessage({ id: "hero_role" })}</p>
        </div>
      </div>
    </section>
  );
}
