"use client";

import config from "@/app.config";
import { useIntl } from "react-intl";

export default function Projects() {
  const intl = useIntl();
  const locale = intl.locale as "ru" | "en";

  return (
    <section className="border-t border-text/15 py-16 sm:py-24 lg:py-28" id="projects">
      <div className="terminal-block">
        <div className="mb-10 flex items-end justify-between gap-5 sm:mb-14">
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-text sm:text-6xl">
            {intl.formatMessage({ id: "projects_title" })}
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {config.projects.map((project, index) => (
            <article key={project.name} className={`project-card flex flex-col ${index === 0 ? "lg:col-span-4" : index === 1 ? "lg:col-span-2 lg:mt-16" : "lg:col-span-3"}`}>
              <div
                className={`w-full bg-center bg-no-repeat bg-cover ${index === 0 ? "aspect-[16/9]" : "aspect-[16/10]"}`}
                data-alt={project.image_alt}
                style={{ backgroundImage: `url(${project.image_url})` }}
              ></div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-2xl font-semibold leading-tight text-text sm:text-3xl">
                  {locale === "en" && "title_en" in project
                    ? project.title_en
                    : locale === "ru" && "title_ru" in project
                      ? project.title_ru
                      : project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-text/65 sm:text-base">
                  {locale === "en" && "description_en" in project ? project.description_en : project.description}
                </p>
                <div className="mt-5 border-l-2 border-primary/60 bg-background/70 py-3 pl-4 pr-3">
                  <h4 className="text-xs font-semibold uppercase tracking-[.16em] text-primary">
                    {intl.formatMessage({ id: "project_contribution" })}
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-text/70">
                    {project.contribution[locale].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-5 border-t border-text/10 pt-4">
                  {project.github_repo ? (
                    <a
                      className="text-sm font-medium text-text hover:text-primary"
                      href={project.github_repo}
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  <a
                    className="text-sm font-medium text-text hover:text-primary"
                    href={project.web_site}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {intl.formatMessage({ id: "project_visit" })} ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
