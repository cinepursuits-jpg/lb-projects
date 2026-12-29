import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const wa = (msg) => 'https://wa.me/919847441149?text=' + encodeURIComponent(msg)
const go = (id) => document.getElementById(id).scrollIntoView({ behavior: 'smooth' })

const MENU = [['home','Home'],['about','About Us'],['properties','Properties'],['properties','Land & Plots','Land'],['properties','Houses & Villas','House'],['construction','Construction & Projects'],['gallery','Gallery'],['contact','Contact Us']]

// Demo data only. Real listings will come from Supabase.
const DEMO = [
  { title: 'Sample residential plot', type: 'Land', detail: 'Area and price shown here' },
  { title: 'Sample family house', type: 'House', detail: 'Area and price shown here' },
  { title: 'Sample garden villa', type: 'House', detail: 'Area and price shown here' },
]

function App() {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const pick = (id, type) => { setOpen(false); if (id === 'properties') setFilter(type || 'All'); go(id) }
  return (<>
    <header>
      <b>LB PROJECTS<small>Builders &amp; Developers</small></b>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav className={open ? 'open' : ''}>
        {MENU.map(([id, label, type]) => <button key={label} onClick={() => pick(id, type)}>{label}</button>)}
      </nav>
    </header>

    <section id="home" className="green hero">
      <div>
        <h1>Land, homes and building, handled with care</h1>
        <p>Buying, selling and construction through one trusted contact.</p>
        <a className="btn" href={wa('Hello LB Projects, I have a property enquiry.')} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
        <button className="btn line" onClick={() => go('properties')}>View properties</button>
      </div>
      <div className="arch">Your best property photo goes here</div>
    </section>

    <section id="about">
      <h2>About us</h2>
      <p>LB Projects – Builders &amp; Developers is led by Harilal. We help with buying, selling, land, plots, houses, villas, construction and development.</p>
    </section>

    <section id="properties">
      <h2>Properties</h2>
      <div className="tabs">
        {[['All','All'],['Land','Land & Plots'],['House','Houses & Villas']].map(([v, l]) =>
          <button key={v} className={filter === v ? 'on' : ''} onClick={() => setFilter(v)}>{l}</button>)}
      </div>
      <div className="grid">
        {DEMO.filter(p => filter === 'All' || p.type === filter).map(p =>
          <article key={p.title}>
            <div className={'photo ' + p.type}><span>Demo listing</span></div>
            <h3>{p.title}</h3>
            <p>{p.detail}</p>
            <a href={wa('I am interested in: ' + p.title + ' (demo)')} target="_blank" rel="noreferrer">Ask about this property</a>
          </article>)}
      </div>
    </section>

    <section id="construction" className="green">
      <h2>Construction and projects</h2>
      <ul>
        <li><h3>House and villa construction</h3><p>Tell us your plot, budget and the home you want.</p></li>
        <li><h3>Land development</h3><p>Plot layout and development enquiries.</p></li>
        <li><h3>Buying and selling</h3><p>Support for owners and buyers of property.</p></li>
      </ul>
    </section>

    <section id="gallery">
      <h2>Gallery</h2>
      <p>Photos of real properties and projects will appear here.</p>
      <div className="gallery"><div className="photo House"/><div className="photo Land"/><div className="photo"/></div>
    </section>

    <section id="contact" className="green">
      <h2>Contact Harilal</h2>
      <p><a href="tel:+919847441149">98474 41149</a><br/><a href="tel:+919895737972">98957 37972</a></p>
      <a className="btn" href={wa('Hello Harilal, I would like to talk about a property.')} target="_blank" rel="noreferrer">Message on WhatsApp</a>
    </section>
    <footer>LB Projects – Builders &amp; Developers</footer>
  </>)
}

createRoot(document.getElementById('root')).render(<App />)
