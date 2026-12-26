import { type FormEvent, useState } from 'react'
import { business } from '../data'

type FormStatus = 'idle' | 'sent'

export function EstimateForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setStatus('sent')
  }

  return (
    <section id="estimate" className="bg-stone">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:px-8 md:py-24">
        <div>
          <h2
            id="estimate-heading"
            className="font-serif text-[2rem] leading-tight font-medium text-forest md:text-[2.5rem]"
          >
            Request an estimate
          </h2>
          <p className="mt-4 max-w-md text-bark">
            Share the property type, fence material, and a short note about the
            job. This page is a preview, so the form does not send the request.
          </p>
          <p className="mt-6 text-bark">
            Call{' '}
            <a className="text-cedar-deep underline" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>{' '}
            or email{' '}
            <a className="contact-email text-cedar-deep underline" href={business.emailHref}>
              {business.email}
            </a>
            .
          </p>
        </div>

        {status === 'sent' ? (
          <div
            className="border border-line bg-[#fffdf9] p-6 md:p-8"
            role="status"
            aria-live="polite"
          >
            <h3 className="font-serif text-[1.6rem] font-medium text-forest">
              Preview request recorded on this page
            </h3>
            <p className="mt-3 text-bark">
              This form is a client-side preview and did not send your details.
              Call {business.phoneDisplay} or email {business.email} to reach All
              American Fencing directly.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a className="btn btn-cedar" href={business.phoneHref}>
                Call {business.phoneDisplay}
              </a>
              <a className="btn btn-ghost" href={business.emailHref}>
                Email the shop
              </a>
            </div>
          </div>
        ) : (
          <form
            className="grid gap-5 border border-line bg-[#fffdf9] p-5 md:p-8"
            aria-labelledby="estimate-heading"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                enterKeyHint="next"
              />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  enterKeyHint="next"
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                enterKeyHint="next"
              />
            </div>
            <fieldset className="choice">
              <legend>Property</legend>
              <div className="choice-row mt-1">
                <label>
                  <input type="radio" name="property" value="residential" defaultChecked />
                  Residential
                </label>
                <label>
                  <input type="radio" name="property" value="commercial" />
                  Commercial
                </label>
              </div>
            </fieldset>
            <fieldset className="choice">
              <legend>Work needed</legend>
              <div className="choice-row mt-1">
                <label>
                  <input type="radio" name="work" value="installation" defaultChecked />
                  Installation
                </label>
                <label>
                  <input type="radio" name="work" value="repair" />
                  Repair
                </label>
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="material">Fence material</label>
              <select id="material" name="material" defaultValue="cedar">
                <option value="cedar">Cedar wood</option>
                <option value="chain-link">Chain link</option>
                <option value="vinyl">Vinyl</option>
                <option value="ornamental">Ornamental or metal</option>
                <option value="gate">Gate</option>
                <option value="unsure">Not sure yet</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="details">Job details</label>
              <textarea
                id="details"
                name="details"
                rows={5}
                enterKeyHint="done"
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button className="btn btn-cedar" type="submit">
                Preview Request
              </button>
              <p className="contact-email text-[0.98rem] text-muted">
                This form is a client-side preview. Call {business.phoneDisplay}{' '}
                or email {business.email} directly.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
