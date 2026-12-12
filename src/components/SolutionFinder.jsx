import { useState } from 'react'

const recommendations = {
  heating: 'Our industrial ovens and integrated controls are a strong starting point for heat treatment, curing, and aging processes.',
  drying: 'Our industrial dryers are designed around repeatable moisture removal, product uniformity, and production throughput.',
  baking: 'Our food and specialty oven systems help create consistent, maintainable production lines for baking and cooking.',
}

export default function SolutionFinder() {
  const [process, setProcess] = useState('heating')

  return (
    <section className="finder" id="finder">
      <div>
        <p className="eyebrow">Start with your process</p>
        <h2>Not sure where to begin?</h2>
        <p>Tell us what your line needs to do. We will help you identify the right conversation to have with our engineering team.</p>
      </div>
      <div className="finder-panel">
        <label htmlFor="process">I need help with</label>
        <select id="process" value={process} onChange={(event) => setProcess(event.target.value)}>
          <option value="heating">Heating or heat treating</option>
          <option value="drying">Drying or moisture removal</option>
          <option value="baking">Baking or cooking</option>
        </select>
        <p className="finder-result">{recommendations[process]}</p>
        <a className="text-link" href="#quote">Discuss your application</a>
      </div>
    </section>
  )
}
