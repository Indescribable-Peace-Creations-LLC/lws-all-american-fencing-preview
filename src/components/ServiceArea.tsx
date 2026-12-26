import { business, serviceCities } from '../data'

export function ServiceArea() {
  return (
    <section id="area" className="bg-stone-deep">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:px-8 md:py-24">
        <div>
          <p className="font-serif text-[4.4rem] leading-none text-cedar md:text-[5.6rem]">
            {business.rating}
          </p>
          <h2 className="mt-4 font-serif text-[2rem] leading-tight font-medium text-forest">
            {business.rating} stars across {business.reviewCount} Google Maps
            reviews
          </h2>
          <p className="mt-4 max-w-sm text-bark">
            All American Fencing, Milton, Washington.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-[1.7rem] font-medium text-forest">
            Milton and nearby South Sound communities
          </h3>
          <p className="mt-4 max-w-xl text-bark">
            The shop is at {business.street}, {business.cityLine}. Work is done
            in Milton, Puyallup, Federal Way, Tacoma, Fife, and surrounding
            Pierce and South King County communities.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {serviceCities.map((city) => (
              <li key={city} className="text-[1.05rem] text-forest">
                {city}
              </li>
            ))}
            <li className="text-[1.05rem] text-forest sm:col-span-2">
              Surrounding Pierce and South King County
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
