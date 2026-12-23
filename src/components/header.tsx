import getIntl from "@/app/intl";

export default async function Header({ locale }: { locale: string }) {
  const intl = await getIntl(locale, "common");

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-text/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:gap-5 sm:px-8 lg:px-12">
        <a href="#hero" className="min-w-0 text-sm font-semibold tracking-tight text-text sm:text-base">
          {intl.formatMessage({ id: "header_title" })}
          <span className="ml-2 hidden font-normal text-text/50 sm:inline">/ {intl.formatMessage({ id: "header_title2" })}</span>
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-3 overflow-x-auto sm:gap-6">
          <a
            className="whitespace-nowrap text-xs font-medium text-text/65 hover:text-primary transition-colors sm:text-sm"
            href="#about"
          >
            {intl.formatMessage({ id: "header_about" })}
          </a>
          <a
            className="whitespace-nowrap text-xs font-medium text-text/65 hover:text-primary transition-colors sm:text-sm"
            href="#projects"
          >
            {intl.formatMessage({ id: "header_projects" })}
          </a>
          <a
            className="whitespace-nowrap text-xs font-medium text-text/65 hover:text-primary transition-colors sm:text-sm"
            href="#skills"
          >
            {intl.formatMessage({ id: "header_skills" })}
          </a>
          <a
            className="whitespace-nowrap text-xs font-medium text-text/65 hover:text-primary transition-colors sm:text-sm"
            href="#contact"
          >
            {intl.formatMessage({ id: "header_contact" })}
          </a>
        </nav>
        <a
          href={`/${locale === "ru" ? "en" : "ru"}`}
          lang={locale === "ru" ? "en" : "ru"}
          aria-label={locale === "ru" ? "Switch language to English" : "Переключить язык на русский"}
          className="shrink-0 rounded-full border border-text/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-text/70 transition-colors hover:border-primary hover:text-primary"
        >
          {locale === "ru" ? "EN" : "RU"}
        </a>
      </div>
    </header>
  );
}
