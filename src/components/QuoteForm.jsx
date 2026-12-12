export default function QuoteForm() {
  return (
    <section className="quote-section" id="quote">
      <div className="quote-copy">
        <p className="eyebrow">Make the next step practical</p>
        <h2>Let’s talk about your process.</h2>
        <p>
          Share a few details about your product, production line, or heat-processing challenge. This prototype does not submit data, but the interaction shows the intended path for a future inquiry flow.
        </p>
        <div className="contact-details">
          <a href="tel:+12167311115">(216) 731-1115</a>
          <a href="mailto:sales@lanly.com">sales@lanly.com</a>
        </div>
      </div>
      <form className="quote-form" onSubmit={(event) => event.preventDefault()}>
        <div className="form-row">
          <label>Name<input type="text" name="name" placeholder="Your name" /></label>
          <label>Company<input type="text" name="company" placeholder="Company name" /></label>
        </div>
        <label>Email<input type="email" name="email" placeholder="you@company.com" /></label>
        <label>What are you trying to process?<textarea name="message" rows="4" placeholder="Tell us about your product or process" /></label>
        <button className="button button-primary" type="submit">Start a conversation</button>
      </form>
    </section>
  )
}
