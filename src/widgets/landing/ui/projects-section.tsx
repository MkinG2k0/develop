import { projectItems } from "@/widgets/landing/model/content";
import { SectionTitle } from "@/widgets/landing/ui/section-title";

const PROJECT_CARD_CLASSNAME =
  "group rounded-2xl border border-white/5 bg-[#181816] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/15";
const PROJECT_LINK_CLASSNAME =
  "inline-flex items-center gap-2 text-sm font-semibold text-blue-500 transition-colors group-hover:text-blue-400";

const renderProjectCard = ({
  name,
  description,
  url,
}: (typeof projectItems)[number]) => {
  return (
    <article key={url} className={PROJECT_CARD_CLASSNAME}>
      <h3 className="mb-3 text-lg font-semibold text-white">{name}</h3>
      <p className="mb-6 text-sm leading-relaxed text-neutral-500">{description}</p>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className={PROJECT_LINK_CLASSNAME}
      >
        Смотреть проект <span aria-hidden>↗</span>
      </a>
    </article>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionTitle
          label="Мои проекты"
          title={"Проекты,\nкоторые уже запущены"}
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projectItems.map(renderProjectCard)}
        </div>
      </div>
    </section>
  );
};
