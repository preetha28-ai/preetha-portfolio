import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from './components/Hero.jsx';

const projects = [
  { name: 'HeyZack', category: 'Smart Home Product Marketing', description: 'Growth campaigns, SEO, paid acquisition and marketing automation for smart home products.', visual: 'smart-home', tag: 'PRODUCT GROWTH' },
  { name: 'Fitcheck', category: 'AI Virtual Try-On SaaS', description: 'SaaS positioning, e-commerce audience research and go-to-market support.', visual: 'fitcheck', tag: 'SAAS & AI' },
  { name: 'Dental SEO', category: 'Local Search & Lead Generation', description: 'Local SEO, Google Business Profile and organic visibility for dental practices.', visual: 'dental', tag: 'LOCAL SEO' },
  { name: 'Wonderland Montessori', category: 'SEO & Organic Growth', description: 'Content and search optimization supporting stronger organic visibility.', visual: 'education', tag: 'ORGANIC GROWTH' }
];

export default function App() {
  const [entered, setEntered] = useState(false);
  return <>
    <Hero onEnter={() => { setEntered(true); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }); }} />
    <main id="portfolio" className="portfolio-content">
      <nav className="nav"><a className="brand" href="#top">M.P<span>.</span></a><div><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#work">Selected Work</a><a href="#contact">Contact</a></div></nav>
      <AnimatePresence>{entered && <motion.div className="welcome-note" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>Welcome to my portfolio — strategy, performance and growth.</motion.div>}</AnimatePresence>
      <section id="about" className="content-section about-section"><p className="eyebrow">THE PERSON BEHIND THE PERFORMANCE</p><h2>Marketing is more than visibility.<br/><span>It's measurable growth.</span></h2><p className="body-copy">I'm M. Preetha, a Growth Marketing and Performance Marketing Specialist with 4+ years of experience connecting acquisition, conversion, SEO, analytics and marketing automation.</p></section>
      <section id="expertise" className="content-section"><p className="eyebrow">WHAT I BRING TO THE TABLE</p><h2>Strategy meets execution.</h2><div className="expertise-grid"><article><b>01 / GROWTH STRATEGY</b><h3>Find the opportunity.</h3><p>Market research, audience insights, acquisition funnels and customer journeys.</p></article><article><b>02 / PERFORMANCE</b><h3>Make every move count.</h3><p>Google Ads, Meta Ads, SEO, lead generation, CRO and experimentation.</p></article><article><b>03 / MARKETING TECHNOLOGY</b><h3>Build smarter systems.</h3><p>AI-powered workflows, n8n, CRM integrations, analytics and automation.</p></article></div></section>
      <section id="work" className="content-section work-section"><p className="eyebrow">SELECTED ORIGINALS</p><h2>Work that moves the needle.</h2><div className="project-grid">{projects.map((p,i)=><article className={`project-card ${p.visual}`} key={p.name}><div className="project-art"><span>{p.tag}</span><strong>{p.name}</strong><small>{p.category}</small></div><div className="project-info"><h3>{p.name}</h3><p>{p.description}</p><span className="case-note">Case study details coming soon ↗</span></div></article>)}</div><p className="disclaimer">Project descriptions are summaries. Detailed case studies and supporting visuals will be added after review.</p></section>
      <section id="contact" className="content-section contact-section"><p className="eyebrow">THE NEXT CHAPTER</p><h2>Let's build something<br/><span>impactful.</span></h2><p className="body-copy">Have a growth challenge or an opportunity to collaborate?</p><div className="contact-links"><a href="mailto:preethamanickam28@gmail.com">Email me ↗</a><a href="https://www.linkedin.com/in/preethamanickam/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/preetha28-ai" target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
      <footer>© {new Date().getFullYear()} M. Preetha · Built for measurable growth.</footer>
    </main>
  </>;
}
