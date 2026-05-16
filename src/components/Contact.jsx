import SectionHeading from "./SectionHeading.jsx";
import ButtonLink from "./ButtonLink.jsx";
import { profile } from "../data/portfolio.js";

export default function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="surface p-6 sm:p-8">
        <SectionHeading eyebrow="Contact" title="Let’s build something useful." />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="muted-text">
              Open to backend, cloud, full stack, and applied AI opportunities where strong fundamentals and clean execution matter.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`mailto:${profile.email}`}>Email Me</ButtonLink>
              <ButtonLink href={profile.links.linkedin} variant="secondary">
                LinkedIn
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 text-sm">
            <div>
              <p className="text-zinc-500">Email</p>
              <a href={`mailto:${profile.email}`} className="mt-1 block font-semibold text-white transition hover:text-sky-200">
                {profile.email}
              </a>
            </div>
            <div>
              <p className="text-zinc-500">Phone</p>
              <a href={`tel:${profile.phone}`} className="mt-1 block font-semibold text-white transition hover:text-sky-200">
                {profile.phone}
              </a>
            </div>
            <div>
              <p className="text-zinc-500">GitHub</p>
              <a href={profile.links.github} className="mt-1 block font-semibold text-white transition hover:text-sky-200">
                github.com/adarshupadhyay06
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
