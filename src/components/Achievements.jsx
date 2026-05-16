import SectionHeading from "./SectionHeading.jsx";
import { achievements, profile } from "../data/portfolio.js";

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading eyebrow="DSA / Achievements" title="Consistent problem solving with product-minded execution." />
        <div className="surface p-6">
          <ol className="grid gap-4">
            {achievements.map((achievement, index) => (
              <li key={achievement} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-sky-300/40 bg-sky-300/10 text-sm font-semibold text-sky-200">
                  {index + 1}
                </span>
                <p className="muted-text">{achievement}</p>
              </li>
            ))}
          </ol>
          <a
            href={profile.links.leetcode}
            className="mt-6 inline-flex text-sm font-semibold text-sky-200 transition hover:text-white"
          >
            View LeetCode profile
          </a>
        </div>
      </div>
    </section>
  );
}
