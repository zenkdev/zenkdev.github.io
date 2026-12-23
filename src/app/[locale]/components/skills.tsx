"use client";

import Image from "next/image";
import config from "@/app.config";
import { useIntl } from "react-intl";

export default function Skills() {
  const intl = useIntl();

  return (
    <section className="border-t border-text/15 py-16 sm:py-24" id="skills">
      <div className="grid gap-8 md:grid-cols-[.65fr_1.35fr] md:gap-16">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          {intl.formatMessage({ id: "skills_title" })}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {config.skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 rounded-sm border border-text/10 bg-white/50 px-3 py-3 sm:px-4"
            >
              <Image
                alt={skill.name}
                className="h-8 w-8 object-contain"
                data-alt={skill.name}
                width={16}
                height={16}
                src={skill.image}
              />
              <span className="text-xs font-medium text-text sm:text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
