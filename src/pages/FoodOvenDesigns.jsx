import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { foodOvenDesigns } from '../data/foodOvenDesigns'

const designsImage = 'http://lanly.com/wp-content/uploads/2014/03/7503-Griller-300x157.jpg'

const controlSystems = [
  'Temperature Controllers',
  'Overtemperature Controllers',
  'Combustion Controls',
  'Fan Controls',
  'Conveyor Controls',
  'Pushbuttons, Selector Switches, Potentiometers & Meters',
  'Chart Recorders',
  'Humidity Control',
  'Graphical Machine Overview',
  'Recipe Management Systems',
  'Alarms, Tending & Reports',
  'Ladder Logic Display',
  'Diagnostics & Troubleshooting',
  'Pop Up Help Display Boxes',
]

const additionalData = [
  ['Process Control Monitoring & Control Systems', 'http://lanly.com/wp-content/uploads/2014/03/Process_Control_3.pdf'],
  ['Lanscan – First Event Annunciator', 'http://lanly.com/wp-content/uploads/2014/03/Lanscan_-_First_Event_Annunciator.pdf'],
  ['Lanly Automation Solutions – Introduction', 'http://lanly.com/wp-content/uploads/2014/03/Lanly-Automation-Solutions-Introduction.pdf'],
  ['Lanly Automation Solutions – Project Experience', 'http://lanly.com/wp-content/uploads/2014/03/Lanly-Automation-Solutions-Project-Experience.pdf'],
  ['Control Cabinet Door Mounted Flame Relay Keypad', 'http://lanly.com/wp-content/uploads/2014/03/Control-Cabinet-Door-Mounted-Flame-Relay-Keypad.pdf'],
]

export default function FoodOvenDesigns() {
  return (
    <div className="page-shell designs-page">
      <Navbar />
      <main>
        <section className="designs-hero">
          <div className="designs-hero-copy">
            <p className="eyebrow">Food Oven Designs</p>
            <h1>Food Oven Designs</h1>
          </div>
          <div className="designs-hero-media">
            <img src={designsImage} alt="food processing ovens and dryers" />
            <span>food processing ovens and dryers</span>
          </div>
        </section>

        <section className="designs-intro">
          <div>
            <p className="eyebrow">Food Oven Designs</p>
            <h2>FOOD PROCESSING OVEN DESIGNS</h2>
          </div>
          <p>The Lanly Company has built a reputation for innovative engineering designs for food processing ovens and dryers. We have successfully applied forced-convection ovens and dryers to many processes. Decades of design engineering expertise help us provide the right solution for each food-processing requirement. From standard snack food dryers to custom multi-zone convection baking ovens, Lanly designs systems for consistent, efficient food production.</p>
        </section>

        <section className="designs-list-section">
          <div className="designs-list">
            {foodOvenDesigns.map((design, index) => (
              <article id={design.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')} className={`design-tile design-tile-${index + 1}`} key={design.name}>
                <h3>{design.name}</h3>
                <strong>{design.process}</strong>
                <p>{design.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="control-section control-intro">
          <div>
            <p className="eyebrow">CUSTOM DESIGNED INDUSTRIAL CONTROLS AND HMI SYSTEMS FOR OPTIMUM MACHINE PERFORMANCE</p>
            <h2>CUSTOM DESIGNED INDUSTRIAL CONTROLS AND HMI SYSTEMS FOR OPTIMUM MACHINE PERFORMANCE</h2>
          </div>
          <p>The Lanly Company’s in-house electrical controls group designs, builds, commissions and services all of the control systems provided with our industrial ovens &amp; dryers. Lanly’s electrical design team has many years of heat processing design experience so you can be sure the control system selected is proper for machine operation and will meet or exceed the latest control standards. Each control system is completely tested on the machine prior to shipment to ensure quick and trouble-free start up.</p>
        </section>

        <section className="control-section control-list-section">
          <div>
            <p className="eyebrow">TYPICAL CONTROLS SYSTEMS INCLUDE</p>
            <h2>TYPICAL CONTROLS SYSTEMS INCLUDE</h2>
          </div>
          <ul className="control-list">
            {controlSystems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="control-section control-data-section appendix-section">
          <div>
            <h2>ADDITIONAL DATA</h2>
          </div>
          <ul className="control-data-list">
            {additionalData.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
