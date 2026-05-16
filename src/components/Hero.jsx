import ButtonLink from "./ButtonLink.jsx";
import { profile } from "../data/portfolio.js";

export default function Hero() {
  return (
    <section id="home" className="section-shell flex min-h-screen items-center pt-28">
      <div className="grid w-full gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-xl font-medium text-sky-200 sm:text-2xl">{profile.role}</p>
          <p className="muted-text mt-6 max-w-2xl">
            600+ LeetCode problems solved and building backend, full stack, and GenAI projects with clean APIs and practical user flows.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={profile.resume}>Resume</ButtonLink>
            <ButtonLink href={profile.links.github} variant="secondary">
              GitHub
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact
            </ButtonLink>
          </div>
        </div>

        <div className="surface p-6">
          <div className="grid gap-4">
            {[
              ["Current", "B.Tech ECE, NIT Hamirpur"],
              ["Focus", "Backend, Cloud, DSA"],
              ["CGPA", "8.79"],
              ["Practice", "600+ DSA problems"]
            ].map(([label, value]) => (
              <div key={label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{label}</p>
                <p className="mt-1 text-lg font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
