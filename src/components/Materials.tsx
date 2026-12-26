import {
  CedarFenceDrawing,
  ChainLinkDrawing,
  GateDrawing,
  OrnamentalDrawing,
  VinylFenceDrawing,
} from './FenceDrawings'

export function Materials() {
  return (
    <section id="work" className="bg-forest text-stone">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="max-w-2xl font-serif text-[2rem] leading-tight font-medium md:text-[2.6rem]">
          Cedar, chain link, vinyl, metal, and gates
        </h2>
        <p className="mt-4 max-w-2xl text-[1.075rem] leading-relaxed text-stone-deep">
          The work covers new fence installation and repair for homes and
          commercial properties.
        </p>

        <article className="mt-12 grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center">
          <CedarFenceDrawing
            className="h-auto w-full"
            title="Illustration of a cedar privacy fence"
          />
          <div>
            <h3 className="font-serif text-[1.85rem] font-medium">Cedar wood</h3>
            <p className="mt-3 max-w-lg text-stone-deep">
              Cedar fencing for yards that need privacy and a wood finish.
              Installation and repair are both available for residential and
              commercial properties.
            </p>
          </div>
        </article>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <article>
            <ChainLinkDrawing
              className="h-auto w-full"
              title="Illustration of chain link fencing"
            />
            <h3 className="mt-4 font-serif text-[1.55rem] font-medium">Chain link</h3>
            <p className="mt-2 text-stone-deep">
              Chain link fencing for residential yards and commercial lots,
              including installation and repair.
            </p>
          </article>
          <article className="md:mt-12">
            <VinylFenceDrawing
              className="h-auto w-full"
              title="Illustration of vinyl fencing"
            />
            <h3 className="mt-4 font-serif text-[1.55rem] font-medium">Vinyl</h3>
            <p className="mt-2 text-stone-deep">
              Vinyl panel fencing for properties that want a uniform look and
              straightforward upkeep.
            </p>
          </article>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
          <div>
            <h3 className="font-serif text-[1.55rem] font-medium">
              Ornamental and metal fencing
            </h3>
            <p className="mt-3 text-stone-deep">
              Metal fencing for homes and businesses, installed or repaired to
              suit the opening and the property line.
            </p>
            <h3 className="mt-8 font-serif text-[1.55rem] font-medium">Gates</h3>
            <p className="mt-3 text-stone-deep">
              Gates for walkways and driveways, planned with the fence so people
              and vehicles can get in and out.
            </p>
          </div>
          <div className="grid gap-4">
            <OrnamentalDrawing
              className="h-auto w-full"
              title="Illustration of ornamental metal fencing"
            />
            <GateDrawing
              className="h-auto w-full"
              title="Illustration of a double fence gate"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
