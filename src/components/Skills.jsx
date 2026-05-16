import SectionHeading from "./SectionHeading.jsx";
import { skills } from "../data/portfolio.js";

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading eyebrow="Skills" title="Tools I use to build and ship." />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((skillGroup) => (
          <article key={skillGroup.group} className="surface p-5">
            <h3 className="text-lg font-semibold text-white">{skillGroup.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
