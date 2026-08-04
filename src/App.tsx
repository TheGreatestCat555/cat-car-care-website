import { FormEvent, useState } from 'react'
import { siteContent as content } from './content'
import { Workshop } from './Workshop'

const nav = [['Services','services'],['How it works','process'],['About','about'],['FAQ','faq']] as const

function Mark() { return <span className="mark" aria-hidden="true"><i/><i/><b/></span> }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formState, setFormState] = useState<'idle'|'ready'>('idle')
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setFormState('ready') }
  const closeMenu = () => setMenuOpen(false)

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Cat Car Care home"><Mark/><span>CAT CAR <strong>CARE</strong></span></a>
      <button className="menu-button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}><span className="sr-only">Toggle navigation</span><i/><i/></button>
      <nav id="site-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="button button-small" href="#contact" onClick={closeMenu}>Request a quote</a>
      </nav>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span/> Mobile detailing · Sacramento area</p>
          <h1>Your car, cared for <em>where you are.</em></h1>
          <p className="lede">Cat Car Care brings thoughtful automotive detailing to your driveway—so keeping your vehicle clean doesn’t have to take over your day.</p>
          <div className="actions"><a className="button" href="#contact">Request a quote <span>↗</span></a><a className="text-link" href="#services">Explore proposed services <span>↓</span></a></div>
          <p className="fine-print">Package details and booking availability are being finalized.</p>
        </div>
        <Workshop/>
      </section>

      <section className="value-strip" aria-label="What to expect">
        <div><span>01</span><h2>We come to you</h2><p>Mobile care designed around your location and schedule.</p></div>
        <div><span>02</span><h2>Careful by default</h2><p>A measured approach built around the vehicle’s needs.</p></div>
        <div><span>03</span><h2>Clear communication</h2><p>Vehicle, location, and scope confirmed before service.</p></div>
      </section>

      <section className="section services" id="services">
        <div className="section-heading"><div><p className="eyebrow">Proposed service menu</p><h2>Care for the whole car.</h2></div><p>We’re building flexible service options for different vehicles and priorities. Final package names, inclusions, and pricing remain editable.</p></div>
        <div className="service-grid">{content.services.map((service,index) => <article className="service-card" key={service.name}><span className={`service-icon ${service.icon}`}>{String(index+1).padStart(2,'0')}</span><h3>{service.name}</h3><p>{service.description}</p><small>{service.status}</small></article>)}</div>
      </section>

      <section className="dark-section" id="process">
        <div className="section-heading light"><div><p className="eyebrow">How it can work</p><h2>From inquiry to clean.</h2></div><p>A straightforward proposed process. Scheduling and confirmation details will be finalized before launch.</p></div>
        <ol className="steps"><li><b>01</b><div><h3>Tell us about the car</h3><p>Share the vehicle, location, condition, and care you’re looking for.</p></div></li><li><b>02</b><div><h3>Confirm the details</h3><p>Review the scope, requirements, timing, and quote before booking.</p></div></li><li><b>03</b><div><h3>We come to you</h3><p>Meet at the confirmed service location in the Sacramento area.</p></div></li><li><b>04</b><div><h3>Review the work</h3><p>Walk through the completed service together.</p></div></li></ol>
      </section>

      <section className="section split" id="about">
        <div className="mobile-why"><p className="eyebrow">Why mobile detailing</p><h2>More care. Less rearranging your day.</h2><p>Driving to a shop, arranging a ride, and waiting around can turn vehicle care into a project. A mobile service brings the work to an agreed location—making it easier to fit car care into real life.</p><div className="location-card"><span className="pin">⌖</span><div><small>Central market</small><strong>{content.location}</strong><p>{content.serviceArea}</p></div></div></div>
        <div className="story-card"><Mark/><p className="eyebrow">The brand idea</p><h2>A sharp eye for the details.</h2><p>Cat Car Care is being built as a thoughtful mobile car-care brand: practical, polished, and a little more memorable than the usual wash-and-go experience.</p><p>Our watchful workshop cat represents the mindset—observant, composed, and always noticing the small stuff.</p><small>Brand story and mascot are proposed direction, pending final approval.</small></div>
      </section>

      <section className="section faq" id="faq"><div><p className="eyebrow">Good to know</p><h2>Questions before we get rolling.</h2><p>These provisional answers avoid promises while operating details are finalized.</p></div><div className="accordion">{content.faqs.map((item,i) => <details key={item.q} open={i===0}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div></section>

      <section className="contact" id="contact">
        <div className="contact-intro"><p className="eyebrow">Start an inquiry</p><h2>Tell us what your car needs.</h2><p>This preview form demonstrates the intended inquiry flow. It does not send or store your information yet.</p><div className="contact-status"><span>Contact details</span><strong>{content.email ?? 'To be confirmed'}</strong><span>Hours</span><strong>{content.hours}</strong></div></div>
        <form onSubmit={submit} aria-describedby="form-note">
          <div className="form-grid"><label>Full name<input name="name" autoComplete="name" required placeholder="Your name"/></label><label>Phone or email<input name="contact" required placeholder="How should we reach you?"/></label><label>Vehicle year<input name="year" inputMode="numeric" placeholder="e.g. 2022"/></label><label>Make and model<input name="vehicle" placeholder="e.g. Toyota Camry"/></label><label>Vehicle type<select name="type" defaultValue=""><option value="" disabled>Select one</option><option>Sedan / coupe</option><option>SUV / crossover</option><option>Truck</option><option>Van</option><option>Other</option></select></label><label>Service interest<select name="service" defaultValue=""><option value="" disabled>Select one</option>{content.services.map(s=><option key={s.name}>{s.name}</option>)}<option>Not sure yet</option></select></label><label>Approximate ZIP code<input name="zip" inputMode="numeric" autoComplete="postal-code" placeholder="Sacramento-area ZIP"/></label><label>Preferred date<input name="date" type="date"/></label><label className="full">Vehicle condition and additional details<textarea name="details" rows={4} placeholder="What would you like us to know?"/></label></div>
          <button className="button submit" type="submit">Review inquiry <span>↗</span></button>
          <p className="form-note" id="form-note">No information is transmitted in this preview. A secure form provider or backend must be connected before launch.</p>
          {formState === 'ready' && <p className="form-message" role="status">The form layout is working. Submission is intentionally disabled until a secure delivery method is chosen.</p>}
        </form>
      </section>
    </main>
    <footer><a className="brand" href="#top"><Mark/><span>CAT CAR <strong>CARE</strong></span></a><p>Mobile automotive care · Sacramento area</p><nav aria-label="Footer navigation">{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}<span>Privacy · coming soon</span><span>Terms · coming soon</span></nav><small>© {new Date().getFullYear()} Cat Car Care. Business details are being finalized.</small></footer>
  </>
}
export default App
