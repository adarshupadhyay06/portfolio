import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/portfolio.js";

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading eyebrow="About" title="Focused on reliable backend systems and practical AI apps.">
          {profile.summary}
        </SectionHeading>
        <div className="surface p-6">
          <p className="muted-text">
            My work sits at the intersection of APIs, databases, and intelligent workflows. I enjoy designing systems that turn a rough idea into a usable product: clear authentication, predictable data models, grounded AI responses, and interfaces that stay simple under real use.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-zinc-500">Education</p>
              <p className="mt-1 font-semibold text-white">NIT Hamirpur, B.Tech ECE</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500">Graduation</p>
              <p className="mt-1 font-semibold text-white">2027</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
