export default function ButtonLink({ href, children, variant = "primary" }) {
  const styles =
    variant === "primary"
      ? "border-sky-300/80 bg-sky-300 text-zinc-950 hover:bg-sky-200"
      : "border-white/15 bg-white/[0.03] text-white hover:border-sky-300/70 hover:text-sky-200";

  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-md border px-5 text-sm font-semibold transition duration-200 ${styles}`}
    >
      {children}
    </a>
  );
}
