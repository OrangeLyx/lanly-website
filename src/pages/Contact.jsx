import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const companyImage = 'http://lanly.com/wp-content/uploads/2014/03/The-Lanly-Company-Cleveland-OH-2-300x131.jpg'
const mapUrl = 'http://maps.google.com/maps?f=q&source=s_q&hl=en&geocode=&q=26201+Tungsten+Road,+Euclid,+OH&aq=0&sll=37.0625,-95.677068&sspn=32.197599,77.080078&ie=UTF8&hq=&hnear=26201+Tungsten+Rd,+Euclid,+Ohio+44132&ll=41.608383,-81.495552&spn=0.038505,0.051498&z=13&iwloc=A&output=embed'
const mapLink = 'http://maps.google.com/maps?f=q&source=embed&hl=en&geocode=&q=26201+Tungsten+Road,+Euclid,+OH&aq=0&sll=37.0625,-95.677068&sspn=32.197599,77.080078&ie=UTF8&hq=&hnear=26201+Tungsten+Rd,+Euclid,+Ohio+44132&ll=41.608383,-81.495552&spn=0.038505,0.051498&z=13&iwloc=A'

export default function Contact() {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())
    payload.processes = formData.getAll('process')
    payload.utilities = formData.getAll('utilities')
    delete payload.process
    delete payload.lineSpeeds
    delete payload.cycleTimes
    payload.lineSpeeds = formData.get('line-speeds') || ''
    payload.cycleTimes = formData.get('cycle-times') || ''

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()

      if (!response.ok) throw new Error(result.error || 'Unable to save your request.')

      form.reset()
      setStatus({ type: 'success', message: 'Thanks — your request was saved successfully.' })
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page-shell contact-page">
      <Navbar />
      <main>
        <section className="contact-hero">
          <h1>Contact Us</h1>
        </section>

        <section className="contact-layout">
          <div className="contact-sidebar">
            <div className="contact-company-card">
              <img src={companyImage} alt="The Lanly Company - Cleveland OH-2" />
              <h2>The Lanly Company</h2>
              <address>
                26201 Tungsten Road<br />
                Cleveland, Ohio 44132-2997<br />
                Phone: <a href="tel:+12167311115">(216) 731-1115</a><br />
                Fax: (216) 731-7900<br />
                Email: <a href="mailto:sales@lanly.com">sales@lanly.com</a>
              </address>
            </div>

            <div className="contact-map">
              <iframe title="The Lanly Company" src={mapUrl} loading="lazy" />
              <a href={mapLink}>View Larger Map</a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>Name (required)<input type="text" name="name" required /></label>
              <label>Company Name<input type="text" name="company" /></label>
            </div>
            <div className="contact-form-row">
              <label>Email (required)<input type="email" name="email" required /></label>
              <label>Phone<input type="tel" name="phone" /></label>
            </div>
            <label>Address<input type="text" name="address" /></label>
            <div className="contact-form-row three-columns">
              <label>City<input type="text" name="city" /></label>
              <label>State<input type="text" name="state" /></label>
              <label>Zip<input type="text" name="zip" /></label>
            </div>
            <label>What is your product?<input type="text" name="product" /></label>
            <fieldset>
              <legend>What is your process?</legend>
              <div className="contact-checks">
                {['Heating', 'Drying', 'Curing', 'Baking'].map((item) => <label key={item}><input type="checkbox" name="process" value={item} />{item}</label>)}
              </div>
            </fieldset>
            <label>Maximum temperature product allows:<input type="text" name="temperature" /></label>
            <label>Moisture to be removed:<input type="text" name="moisture" /></label>
            <div className="contact-form-row">
              <label>Line Speeds:<input type="text" name="line-speeds" /></label>
              <label>Cycle Times:<input type="text" name="cycle-times" /></label>
            </div>
            <fieldset>
              <legend>Utilities Available:</legend>
              <div className="contact-checks">
                {['Gas', 'Oil', 'Steam', 'Other'].map((item) => <label key={item}><input type="checkbox" name="utilities" value={item} />{item}</label>)}
              </div>
            </fieldset>
            <label>Overall Description and Special Notes:<textarea name="notes" rows="6" /></label>
            {status.message && <p className={`form-status form-status-${status.type}`} role="status">{status.message}</p>}
            <button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Contact Us'}</button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}
