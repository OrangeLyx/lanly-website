import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Service() {
  return (
    <div className="page-shell service-page">
      <Navbar />
      <main>
        <section className="service-hero">
          <p className="eyebrow">Service</p>
          <h1>Service</h1>
        </section>

        <section className="service-content">
          <article id="custom-services" className="service-section">
            <div><p className="eyebrow">CUSTOM SERVICES</p><h2>CUSTOM SERVICES</h2></div>
            <p>Look to The Lanly Company for assistance with the tough issues your manufacturing plant faces today. Whether it is a straightforward service call, retrofit, machine upgrade, or project that requires custom engineering, Lanly can offer professional assistance.</p>
          </article>

          <article id="field-service" className="service-section">
            <div><p className="eyebrow">FIELD SERVICE</p><h2>FIELD SERVICE</h2></div>
            <p>Lanly field service engineers are available to troubleshoot and solve operational problems. We offer engineers on an hourly, per diem, or service-contract basis. Our engineers are proficient in electrical and mechanical systems.</p>
          </article>

          <article id="installation-start-up" className="service-section">
            <div><p className="eyebrow">INSTALLATION SUPERVISION AND START UP</p><h2>INSTALLATION SUPERVISION AND START UP</h2></div>
            <p>Lanly field service engineers are often hired to assist our customers during the installation of our original equipment. We work with your maintenance team or your general contractor to ensure a smooth installation of your new equipment. Often times, the same engineer returns for the actual commissioning of the equipment.</p>
          </article>

          <article id="equipment-retrofits" className="service-section">
            <div><p className="eyebrow">EQUIPMENT RETROFITS AND UPGRADES</p><h2>EQUIPMENT RETROFITS AND UPGRADES</h2></div>
            <p>Lanly field service engineers will install upgrades and assist with equipment retrofits.</p>
          </article>

          <article id="safety-audits" className="service-section">
            <div><p className="eyebrow">SAFETY AUDITS</p><h2>SAFETY AUDITS</h2></div>
            <p>Even though Lanly heat processing equipment will run trouble free for many years, the equipment is often installed in harsh environments and sometimes in difficult areas of the plant to reach to receive consistent maintenance. Lanly engineers are available to perform safety audits on your heat processing equipment to ensure it is operating efficiently, safely and is up to current codes. Our audits include a written report as well as a proposal for any work or upgrades required to keep your plant operating safely and in compliance with current code.</p>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  )
}
