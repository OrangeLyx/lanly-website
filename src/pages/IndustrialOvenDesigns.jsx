import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ovenGroups = [
  { title: 'BATCH OVENS', items: ['Cabinet', 'Car Bottom', 'Drop Bottom'], imageLabel: 'batch ovens' },
  { title: 'CONTINUOUS OVENS', items: ['Roller Conveyor', 'Industrial', 'Monorail', 'Textiles & Converting'], imageLabel: 'continuous ovens' },
  { title: 'CUSTOM DESIGNS', items: ['Over 7500 Systems installed worldwide'], imageLabel: 'custom industrial ovens' },
]

export default function IndustrialOvenDesigns() {
  return (
    <div className="page-shell industrial-designs-page">
      <Navbar />
      <main>
        <section className="industrial-designs-hero"><h1>Industrial Oven Designs</h1></section>
        <section className="industrial-designs-intro">
          <h2>STANDARD OR CUSTOM DESIGNS</h2>
          <p>The Lanly Company builds batch, continuous and custom industrial ovens, industrial dryers and heat processing equipment. Field service, start up supervision, on site construction project management, and safety audits are provided to ensure that your Lanly equipment is installed properly, starts up smoothly and operates safely for many years to come.</p>
        </section>
        <section className="industrial-oven-groups">
          {ovenGroups.map((group) => (
            <article className="industrial-oven-group" id={group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')} key={group.title}>
              <h2>{group.title}</h2>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="industrial-oven-image-label">{group.imageLabel}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}
