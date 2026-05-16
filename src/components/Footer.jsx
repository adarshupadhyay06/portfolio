import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-zinc-500">
      <p>{profile.name} · Backend, Cloud, DSA</p>
    </footer>
  );
}
