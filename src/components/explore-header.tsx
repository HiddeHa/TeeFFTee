import Link from "next/link";

export function ExploreHeader({ status, title, description, action, href }: {
  status: string;
  title: string;
  description: string;
  action: string;
  href: string;
}) {
  return (
    <header className="pt-5 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">{status}</p>
          <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{title}</h1>
        </div>
        <Link href={href} className="btn btn-primary">{action}</Link>
      </div>
      <p className="mt-2 text-sm text-muted">{description}</p>
    </header>
  );
}
