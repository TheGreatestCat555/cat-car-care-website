import { FormEvent, KeyboardEvent, useState } from 'react'
import { BrandLogo } from './components/BrandLogo'
import { Workshop } from './Workshop'
import { siteContent as content } from './content'
import { useIntroSequence } from './systems/useIntroSequence'

function App() {
  const intro = useIntroSequence()
  const [openService, setOpenService] = useState<string | null>(null)
  const [formState, setFormState] = useState<'idle' | 'ready'>('idle')
  const toggleService = (name: string) => setOpenService(current => current === name ? null : name)
  const handleCardKey = (event: KeyboardEvent<HTMLElement>, name: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleService(name)
    }
  }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormState('ready')
  }

  return <div className={`site phase-${intro.phase.toLowerCase()}`}>
    <a className="skip" href="#services">Skip intro</a>
    <header className="topbar" data-phase={intro.phase}>
      <a className="brand" href="#top" aria-label="Cat Car Care home">
        <BrandLogo priority />
      </a>
      <a className="book-top" href="#booking">Book Now <span aria-hidden="true">↗</span></a>
    </header>

    <main>
      <section className="hero" id="top" aria-label="Cat Car Care mobile detailing">
        <Workshop phase={intro.phase} />
        <div className="hero-copy">
          <p className="eyebrow">Mobile auto detailing · Greater Sacramento</p>
          <h1>Your car stays put. The care comes to it.</h1>
          <p className="service-area">Sacramento, Roseville, Rocklin and select surrounding communities.</p>
        </div>

        <div className="service-grid" id="services">
          {content.services.map(service => {
            const isOpen = openService === service.name
            return <article className={`service-card ${isOpen ? 'is-open' : ''}`} key={service.name}
              role="button" tabIndex={0} aria-expanded={isOpen}
              onClick={() => toggleService(service.name)}
              onKeyDown={event => handleCardKey(event, service.name)}>
              <div className="service-card-top">
                <span className="service-number">0{service.order}</span>
                <span className="service-price">From <strong>{service.price}</strong></span>
                <span className="service-chevron" aria-hidden="true">
                  <svg viewBox="0 0 18 18"><path d="m4 7 5 5 5-5" /></svg>
                </span>
              </div>
              <h2>{service.name}</h2>
              <p>{service.short}</p>
              <div className="service-actions">
                <a href="#booking" onClick={event => event.stopPropagation()}>Book Now</a>
                <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </div>
              <div className="service-details" aria-hidden={!isOpen}>
                <h3>What’s included</h3>
                <ul>{service.includes.map(item => <li key={item}>{item}</li>)}</ul>
                <small>{service.note}</small>
              </div>
            </article>
          })}
        </div>
      </section>

      <section className="booking" id="booking">
        <div className="booking-copy">
          <p className="eyebrow">Request your detail</p>
          <h2>Tell us about your car.</h2>
          <p>Choose a package and send the basics. We’ll confirm the scope, final price and appointment details before the visit.</p>
          <dl>
            <div><dt>Service area</dt><dd>Greater Sacramento</dd></div>
            <div><dt>At your location</dt><dd>Customer-provided water and standard outlet required</dd></div>
            <div><dt>Payment</dt><dd>Cash · Zelle · Venmo</dd></div>
          </dl>
        </div>

        <form onSubmit={submit} aria-describedby="booking-note">
          <div className="form-grid">
            <label>Name<input name="name" autoComplete="name" required placeholder="Your full name" /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" required placeholder="(555) 123-4567" /></label>
            <label>Vehicle<input name="vehicle" required placeholder="Year, make and model" /></label>
            <label>ZIP code<input name="zip" inputMode="numeric" autoComplete="postal-code" required placeholder="Service location ZIP" /></label>
            <label>Package<select name="package" defaultValue="" required><option value="" disabled>Select a package</option>{content.services.map(service => <option key={service.name}>{service.name}</option>)}</select></label>
            <label>Preferred date<input name="date" type="date" /></label>
            <label className="full">Anything we should know?<textarea name="notes" rows={4} placeholder="Vehicle condition, pet hair, stains or access details" /></label>
          </div>
          <button className="submit" type="submit">Request Appointment <span aria-hidden="true">↗</span></button>
          <p id="booking-note" className="form-note">Preview only — this form does not send or store information yet.</p>
          {formState === 'ready' && <p className="form-message" role="status">The test form works. Secure delivery will be connected before launch.</p>}
        </form>
      </section>
    </main>

    <footer>
      <a className="brand" href="#top"><BrandLogo /></a>
      <p>Greater Sacramento · Mobile auto detailing</p>
      <small>© {new Date().getFullYear()} Cat Car Care</small>
    </footer>
  </div>
}

export default App
