import { useState } from 'react'
import BarChart from '../../component/chart/BarChart'
import MapChart from '../../component/chart/MapChart'
import { countries, countryMapData } from '../../mock-data/overview'

export default function SessionsByCountryCard() {
  const [selected, setSelected] = useState('United States')

  return <section className="dashboard-card min-w-0" aria-labelledby="country-title">
    <h2 id="country-title" className="section-title">{selected}</h2>
    <p className="text-label text-text-muted">Sessions by country</p>

    <div className="h-51 min-w-0 tablet:h-66"><MapChart data={countryMapData} selected={selected} onSelect={name => { if (name) setSelected(name) }} height="100%" /></div>
    <div className="relative">
      <BarChart categories={countries.map(country => country.name)} series={[{ name: 'Sessions', data: countries.map(country => country.value) }]}
        orientation="horizontal" height={164} selected={selected} showAxes={false} onSelect={setSelected} />
      
      <div className="pointer-events-none absolute inset-y-0 left-0 grid w-28 grid-rows-6 pt-[5px]">{countries.map(({ name, flag: Flag }) =>
        <button type="button" key={name} onClick={() => setSelected(name)} aria-pressed={selected === name}
          className="pointer-events-auto flex items-center gap-1 rounded-control text-left text-label hover:bg-surface-hover aria-pressed:font-semibold aria-pressed:text-primary">
          <Flag aria-hidden="true" className="h-3 w-4 shrink-0 rounded-sm" />
          {name}
        </button>)}</div>
    </div>
  </section>
}
