import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Code2, Globe2, Layers3, Menu, MessageCircle, ShieldCheck, Smartphone, Sparkles, X, Zap } from 'lucide-react'
import './App.css'
import './Premium.css'
import { siteConfig as config } from './config/site'
import { submitEnquiry } from './services/supabase'

const services = [
  ['01', Globe2, 'Digital foundations', 'Websites, stores and platforms built to turn first impressions into lasting business.', ['Business & e-commerce websites', 'Restaurant and ordering platforms', 'Hosting, domains & ongoing care']],
  ['02', ShieldCheck, 'Cybersecurity', 'Clear, practical security assessments that help you understand and reduce real risk.', ['Vulnerability assessment & testing', 'Hardening, malware removal & audits', 'OWASP testing and remediation reports']],
  ['03', Sparkles, 'Growth systems', 'Digital marketing that makes your next best customer easier to find and choose you.', ['Meta & Google Ads', 'Local marketing and basic SEO', 'Google Business Profile setup']],
  ['04', Smartphone, 'Business enablement', 'The technical support and registrations that keep your operation moving.', ['Android and custom mobile apps', 'GST, FSSAI & Udyam assistance', 'IT, LAN, Wi-Fi and remote support']],
]
const projects = [['Corporate websites', 'Digital presence', 'A sharper digital home for a growing company.'], ['E-commerce websites', 'Commerce', 'A focused storefront designed around conversion.'], ['Restaurant applications', 'Product', 'Ordering journeys that keep the menu at the centre.'], ['Course platforms', 'Education', 'A clear learning space for modern institutions.'], ['Cybersecurity assessments', 'Security', 'A practical view of vulnerabilities and next actions.'], ['Digital campaigns', 'Growth', 'Campaign foundations made for local discovery.']]
const pricing = [['Basic Business Website', '₹15,000', 'A credible, fast launch for small businesses.', ['Responsive design', 'Up to 5 pages', 'Enquiry form']], ['Premium Business Website', '₹25,000', 'A more considered digital presence for growth.', ['Custom UI direction', 'Up to 10 pages', 'SEO-ready setup']], ['E-commerce Website', '₹45,000', 'A considered storefront ready for your catalogue.', ['Product catalogue', 'Payments integration', 'Order management']]]

function EnquiryForm({ onSuccess }) {
  const [status, setStatus] = useState('idle')
  async function submit(event) {
    event.preventDefault()
    setStatus('loading')
    const form = new FormData(event.currentTarget)
    const enquiry = { full_name: form.get('name'), business_name: form.get('business'), email: form.get('email'), phone: form.get('phone'), city: form.get('city'), service: form.get('service'), description: form.get('description'), lead_source: 'Website' }
    const result = await submitEnquiry(enquiry)
    if (result.error) {
      if (result.error.message === 'Supabase is not configured') {
        const message = `New enquiry from ${enquiry.full_name}\nBusiness: ${enquiry.business_name || 'Not provided'}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone}\nCity: ${enquiry.city}\nService: ${enquiry.service}\nDetails: ${enquiry.description}`
        window.open(`${config.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
        setStatus('fallback')
      } else setStatus('error')
      return
    }
    setStatus('success'); onSuccess?.(); event.currentTarget.reset()
  }
  if (status === 'success') return <div className="form-success"><Check size={22} /><b>Thanks. We’ll be in touch shortly.</b></div>
  if (status === 'fallback') return <div className="form-success"><MessageCircle size={22} /><b>Your enquiry is ready in WhatsApp. Press send to contact us.</b></div>
  return <form className="enquiry-form" onSubmit={submit}><div className="form-row"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Business name<input name="business" placeholder="Company or brand" /></label></div><div className="form-row"><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label><label>Phone<input name="phone" required placeholder="+91 93479 49128" /></label></div><div className="form-row"><label>City<input name="city" required placeholder="Your city" /></label><label>Service<select name="service" required><option value="">Choose a service</option>{services.map(([, , title]) => <option key={title}>{title}</option>)}</select></label></div><label>Tell us about your project<textarea name="description" required rows="4" placeholder="What are you looking to build, protect or grow?" /></label><label className="consent"><input type="checkbox" required /> I agree to be contacted about this enquiry.</label><button className="button primary" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send enquiry'} <ArrowUpRight size={17} /></button>{status === 'error' && <small className="form-error">Could not save this enquiry. Please try again or use WhatsApp.</small>}</form>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const filters = ['All work', 'Digital presence', 'Commerce', 'Product', 'Education', 'Security', 'Growth']
  const [filter, setFilter] = useState('All work')
  const visualRef = useRef(null)
  const shownProjects = filter === 'All work' ? projects : projects.filter(([, category]) => category === filter)
  function moveVisual(event) {
    if (!visualRef.current) return
    const rect = visualRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    visualRef.current.style.setProperty('--rx', `${-y * 9}deg`)
    visualRef.current.style.setProperty('--ry', `${x * 11}deg`)
  }
  function resetVisual() {
    visualRef.current?.style.setProperty('--rx', '0deg')
    visualRef.current?.style.setProperty('--ry', '0deg')
  }
  return <div className="site-shell"><header className="nav"><a className="brand" href="#top"><span className="brand-mark">IS</span><span>IMRAN<br /><b>SOLUTIONS</b></span></a><nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{['About', 'Services', 'Work', 'Pricing', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}</nav><button className="nav-cta" onClick={() => setQuoteOpen(true)}>Start a project <ArrowUpRight size={16} /></button><button className="menu-btn" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></header><main id="top">
  <section className="hero section-pad"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> TECHNOLOGY / SECURITY / GROWTH</p><h1>Build with clarity.<br /><em>Grow with confidence.</em></h1><p className="hero-lede">Premium websites, secure digital systems and growth solutions—built for ambitious businesses.</p><div className="hero-actions"><button className="button primary" onClick={() => setQuoteOpen(true)}>Start a project <ArrowUpRight size={18} /></button><a className="button ghost" href="#work">Explore our work</a></div><div className="hero-proof"><span><b>4+</b> Core capabilities</span><span><b>100%</b> Custom approach</span><span><b>3</b> Regions served</span></div></div><div className="hero-visual-wrap" ref={visualRef} onMouseMove={moveVisual} onMouseLeave={resetVisual}><div className="hero-visual"><div className="visual-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="visual-core"><span className="core-ring"><ShieldCheck size={46} /></span><span>SECURE<br />BY DESIGN</span></div><div className="visual-panel panel-left"><small>CAPABILITY</small><b>Digital<br />foundations</b><span>01 / 04</span></div><div className="visual-panel panel-right"><small>LIVE SIGNAL</small><b>Systems<br />ready</b><span className="signal"><i /> Protected</span></div><div className="visual-panel panel-code"><Code2 size={17}/><small>BUILD STATUS</small><b>Production ready</b></div><div className="visual-label label-top">INTERACTIVE DIGITAL SYSTEM</div><div className="visual-label label-bottom">BENGALURU · HYDERABAD · AP</div></div></div></section>
  <div className="capability-marquee" aria-label="Capabilities"><div>{['WEB DEVELOPMENT','CYBERSECURITY','MOBILE APPS','DIGITAL MARKETING','BUSINESS SUPPORT','WEB DEVELOPMENT','CYBERSECURITY'].map((item,index)=><span key={`${item}-${index}`}><i />{item}</span>)}</div></div>
  <div className="trust-row section-pad"><span>ONE PARTNER, FOUR CAPABILITIES</span><div><b>Custom solutions</b><b>Security-minded</b><b>Built for growth</b></div></div>
  <section id="about" className="intro section-pad"><div className="section-kicker">/ 01 — THE APPROACH</div><div><h2>Make your next move<br /><em>make more sense.</em></h2><p>Imran Solutions helps businesses establish, grow and secure their digital presence. We bring practical technology, cybersecurity, marketing and registration support together, shaped around your requirements and budget.</p><a className="text-link" href="#contact">Meet your digital partner <ArrowUpRight size={16} /></a></div></section>
  <section className="value-strip section-pad"><article><Layers3/><span><b>One connected partner</b>Strategy, design, development and support.</span></article><article><ShieldCheck/><span><b>Security built in</b>Best practices considered from day one.</span></article><article><Zap/><span><b>Made to perform</b>Fast, responsive and conversion-focused.</span></article></section>
  <section id="services" className="dark-section section-pad"><div className="section-heading"><div className="section-kicker">/ 02 — WHAT WE DO</div><h2>Everything your business<br /><em>needs next.</em></h2><p>Focused expertise, without the runaround.</p></div><div className="service-grid">{services.map(([number, Icon, title, text, items]) => <article className="service-card" key={number}><div className="card-top"><Icon size={22} /><span>{number}</span></div><h3>{title}</h3><p>{text}</p><ul>{items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul></article>)}</div></section>
  <section id="work" className="work section-pad"><div className="section-heading split"><div><div className="section-kicker">/ 03 — SELECTED WORK</div><h2>Ideas into <em>infrastructure.</em></h2></div><p>Sample project directions for work we can shape together.</p></div><div className="filters">{filters.map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="project-grid">{shownProjects.map(([title, category, text], index) => <article className={`project project-${index + 1}`} key={title}><span>0{index + 1}</span><div><small>{category}</small><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={20} /></article>)}</div></section>
  <section id="pricing" className="pricing dark-section section-pad"><div className="section-heading split"><div><div className="section-kicker">/ 04 — STARTING POINTS</div><h2>Clear scope.<br /><em>Honest pricing.</em></h2></div><p>Every business is different. These starting points make the conversation easier.</p></div><div className="price-grid">{pricing.map(([name, price, text, items], index) => <article className={index === 1 ? 'price-card featured' : 'price-card'} key={name}>{index === 1 && <span className="popular">MOST REQUESTED</span>}<h3>{name}</h3><p>{text}</p><strong>{price}</strong><small>starting from</small><ul>{items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul><button className="outline-button" onClick={() => setQuoteOpen(true)}>Discuss your scope <ArrowUpRight size={15} /></button></article>)}</div></section>
  <section className="process section-pad"><div className="section-kicker">/ 05 — HOW WE WORK</div><h2>A better process makes<br /><em>better work.</em></h2><div className="process-grid">{['Requirement discussion', 'Planning & quotation', 'Design & development', 'Testing & review', 'Deployment', 'Support & maintenance'].map((step, index) => <div key={step}><span>0{index + 1}</span><b>{step}</b></div>)}</div></section>
  <section id="contact" className="contact section-pad"><div><div className="section-kicker">/ LET’S TALK</div><h2>Have a good<br /><em>idea?</em></h2><p>Tell us what you are building, fixing or growing. We’ll get back with a clear next step.</p></div><div className="contact-details"><a href={`mailto:${config.email}`}><span>EMAIL</span>{config.email}</a><a href={config.whatsapp} target="_blank" rel="noreferrer"><span>WHATSAPP</span>{config.phone}</a><span><span>WORKING ACROSS</span>{config.location}</span><button className="button primary" onClick={() => setQuoteOpen(true)}>Start a conversation <ArrowUpRight size={18} /></button></div></section></main><footer><a className="brand" href="#top"><span className="brand-mark">IS</span><span>IMRAN<br /><b>SOLUTIONS</b></span></a><p>Digital systems for businesses with somewhere to go.</p><div className="footer-links"><a href="#services">Services</a><a href="#work">Work</a><a href="#contact">Contact</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Imran Solutions</span><span className="socials"><a href={config.whatsapp} aria-label="WhatsApp"><MessageCircle size={17} /></a><a href={config.instagram} aria-label="Instagram">IG</a><a href={config.linkedin} aria-label="LinkedIn">in</a></span></div></footer><a className="whatsapp" href={config.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23} /></a>{quoteOpen && <div className="modal-backdrop" onClick={() => setQuoteOpen(false)}><div className="modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setQuoteOpen(false)} aria-label="Close form"><X size={20} /></button><div className="section-kicker">/ START A PROJECT</div><h2>Let’s make it<br /><em>real.</em></h2><EnquiryForm onSuccess={() => {}} /></div></div>}</div>
}

export default App
