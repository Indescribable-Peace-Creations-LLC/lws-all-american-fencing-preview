import { business } from '../data'

export function Header() {
  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="font-serif text-[1.35rem] leading-none text-forest no-underline">
            {business.name}
          </a>
          <a className="btn btn-cedar md:hidden" href={business.phoneHref}>
            Call
          </a>
        </div>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a className="nav-link" href="#work">
            Fence work
          </a>
          <a className="nav-link" href="#area">
            Service area
          </a>
          <a className="nav-link" href="#estimate">
            Estimate
          </a>
          <a className="btn btn-cedar hidden md:inline-flex" href={business.phoneHref}>
            Call {business.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  )
}
