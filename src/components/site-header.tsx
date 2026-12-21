import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { publicNav, site } from "#/lib/site";

const outlinePill =
  "rounded-full border border-black px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-neutral-100";
const solidPill =
  "rounded-full bg-black px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-neutral-800";

function SearchForm({
  id,
  onSubmitDone,
  className = "",
}: {
  id: string;
  onSubmitDone?: () => void;
  className?: string;
}) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const search = q.trim();
    void navigate({
      to: "/services",
      search: search ? { search } : {},
    } as never);
    onSubmitDone?.();
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={`flex overflow-hidden rounded-full border border-neutral-300 bg-white focus-within:border-black ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        Search site
      </label>
      <input
        id={id}
        name="search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search site"
        className="w-full min-w-0 flex-1 px-4 py-2 text-sm outline-none placeholder:text-neutral-500"
      />
      <button
        type="submit"
        className="shrink-0 bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        Search
      </button>
    </form>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
      {/* Row 1: logo, search, account CTAs */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 xl:py-4">
        <Link
          to="/"
          aria-label={`${site.name} — home`}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src="/images/logos/logo-mark.png"
            alt=""
            className="h-11 w-11 rounded-md object-cover"
          />
          <span className="font-serif text-base leading-tight font-bold tracking-wide text-black uppercase sm:text-lg">
            Guardmaster
            <span className="block">Securityhaus</span>
          </span>
        </Link>

        {/* Primary navigation inline with logo (xl+) */}
        <nav
          className="hidden items-center gap-8 xl:flex"
          aria-label="Primary"
        >
          {publicNav.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              className="text-sm whitespace-nowrap hover:underline hover:underline-offset-4"
              activeProps={{
                className: "font-semibold underline underline-offset-4",
              }}
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <SearchForm id="site-search" className="w-56 xl:hidden 2xl:block 2xl:w-48" />
          <Link to="/register/guard" className={outlinePill}>
            Register As A Guard
          </Link>
          <Link to="/register/client" className={outlinePill}>
            Register As A Client
          </Link>
          <Link to="/login" className={solidPill}>
            Log In
          </Link>
        </div>

        <button
          className="lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Row 2: primary navigation (below xl) */}
      <nav
        className="mx-auto hidden max-w-7xl items-center justify-end gap-8 px-4 pt-2 pb-3 lg:flex xl:hidden"
        aria-label="Primary"
      >
        {publicNav.map((i) => (
          <Link
            key={i.to}
            to={i.to}
            className="text-sm  whitespace-nowrap hover:underline hover:underline-offset-4"
            activeProps={{
              className: "font-semibold underline underline-offset-4",
            }}
          >
            {i.label}
          </Link>
        ))}
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t lg:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-sm"
            aria-label="Mobile"
          >
            <SearchForm
              id="site-search-mobile"
              onSubmitDone={() => setOpen(false)}
              className="w-full"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/register/guard"
                className={outlinePill}
                onClick={() => setOpen(false)}
              >
                Register As A Guard
              </Link>
              <Link
                to="/register/client"
                className={outlinePill}
                onClick={() => setOpen(false)}
              >
                Register As A Client
              </Link>
              <Link
                to="/login"
                className={solidPill}
                onClick={() => setOpen(false)}
              >
                Log In
              </Link>
              <Link
                to="/book-guard"
                className={outlinePill}
                onClick={() => setOpen(false)}
              >
                Book a Guard
              </Link>
            </div>
            {publicNav.map((i) => (
              <Link
                key={i.to}
                to={i.to}
                onClick={() => setOpen(false)}
                className="py-1"
                activeProps={{ className: "font-semibold" }}
              >
                {i.label}
              </Link>
            ))}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="pt-1 font-medium"
            >
              {site.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
