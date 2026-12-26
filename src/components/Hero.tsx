import { business } from '../data'
import { CedarFenceDrawing } from './FenceDrawings'

export function Hero() {
  return (
    <section id="top" className="bg-stone">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-14 md:px-8 md:py-20">
        <div>
          <h1
            id="content"
            tabIndex={-1}
            className="max-w-xl font-serif text-[2.35rem] leading-[1.12] font-medium text-forest md:text-[3.35rem]"
          >
            Fence installation and repair in Milton
          </h1>
          <p className="mt-5 max-w-xl text-[1.125rem] leading-relaxed text-bark">
            All American Fencing installs and repairs residential and commercial
            fences, including cedar wood, chain link, vinyl, ornamental metal, and
            gates.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-cedar" href={business.phoneHref}>
              Call {business.phoneDisplay}
            </a>
            <a className="btn btn-ghost" href="#estimate">
              Request an estimate
            </a>
          </div>
          <p className="mt-6 text-muted">
            {business.street}, {business.cityLine}
          </p>
          <p className="mt-3 max-w-xl text-[0.98rem] text-muted">
            Working website preview prepared for All American Fencing.
          </p>
        </div>
        <CedarFenceDrawing
          className="h-auto w-full"
          title="Illustration of a cedar privacy fence"
        />
      </div>
    </section>
  )
}
