import { business } from '../data'

export function Footer() {
  return (
    <footer className="bg-forest text-stone">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-serif text-[1.45rem]">{business.name}</p>
          <p className="mt-3 text-stone-deep">
            Fence contractor for residential and commercial installation and
            repair.
          </p>
          <p className="mt-4 text-stone-deep">
            {business.street}
            <br />
            {business.cityLine}
          </p>
        </div>
        <div>
          <p>
            <a className="text-stone underline" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
          </p>
          <p className="mt-2">
            <a className="contact-email text-stone underline" href={business.emailHref}>
              {business.email}
            </a>
          </p>
          <p className="mt-6 text-[0.98rem] text-stone-deep">
            This is a working website preview prepared for All American Fencing.
          </p>
        </div>
      </div>
    </footer>
  )
}
