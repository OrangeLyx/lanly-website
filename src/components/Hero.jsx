const heroImage = 'https://lanly.com/wp-content/uploads/simple_photo_gallery/1/7005-Aluminum_Age_Hardening-400x230.jpg'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow">Ovens &amp; dryers for industry</p>
        <h1>Turnkey experts in <span>heat processing.</span></h1>
        <p className="hero-lede">
          From the first process question to the final production line, Lanly designs systems that make heat, drying, and control work together.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#solutions">Explore solutions</a>
          <a className="button button-ghost" href="#approach">Why Lanly</a>
        </div>
        <div className="hero-proof" aria-label="Lanly company highlights">
          <div><strong>1938</strong><span>Founded</span></div>
          <div><strong>80+</strong><span>Years of innovation</span></div>
          <div><strong>13</strong><span>Industries served</span></div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-frame">
          <img src={heroImage} alt="Aluminum age hardening oven inside an industrial facility" />
        </div>
        <div className="hero-caption">
          <span className="caption-dot" aria-hidden="true" />
          <span>Built around your process</span>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">Scroll to explore</div>
    </section>
  )
}
