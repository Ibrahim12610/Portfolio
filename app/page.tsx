import { Portrait } from "@/components/portrait";
import { ProjectList } from "@/components/project-list";
import { RichText } from "@/components/rich-text";
import { SectionLabel } from "@/components/section-label";
import { site } from "@/content/site";

export default function HomePage() {
  const greeting = site.profile.greeting.split("\n");

  return (
    <main>
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-8 sm:px-8 sm:pt-24 md:pt-28">
        <h1 className="max-w-5xl text-[clamp(2.15rem,10vw,5.5rem)] font-light uppercase leading-[0.95] tracking-[0.04em] sm:leading-[0.92] sm:tracking-[0.045em]">
          {greeting.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="block">
            {site.profile.name}
            <span className="text-mark">.</span>
          </span>
        </h1>

        <p className="mt-8 text-[clamp(1.15rem,3.6vw,1.55rem)] font-light leading-snug tracking-[0.04em] text-foreground sm:mt-10 sm:leading-none">
          {site.profile.role}
        </p>
        {site.profile.disciplines.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[clamp(0.9rem,3.2vw,1.1rem)] font-light uppercase leading-snug tracking-[0.08em] text-foreground sm:leading-none">
            {site.profile.disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        <section id="about" className="mt-16 scroll-mt-24 md:mt-32">
          <SectionLabel>About</SectionLabel>
          <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-center md:gap-16">
            <div className="flex justify-center md:order-2 md:justify-start">
              <Portrait src={site.profile.portrait} name={site.profile.name} />
            </div>
            <div className="flex w-full min-w-0 max-w-xl flex-col gap-5 md:order-1">
              {site.profile.about.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base font-light leading-7 sm:text-[17px] sm:leading-8 md:text-lg md:leading-9"
                >
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-24 md:mt-36">
          <ProjectList
            id="work"
            label="Work"
            projects={site.work}
            hrefBase="/work"
            empty="Work projects will show up here."
          />
        </div>

        <div className="mt-24 mb-8 md:mt-36 md:mb-16">
          <ProjectList
            id="lab"
            label="Lab"
            projects={site.lab}
            hrefBase="/lab"
            empty="Lab projects will show up here."
          />
        </div>
      </div>
    </main>
  );
}
