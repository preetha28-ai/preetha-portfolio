import { useState } from 'react';
import { motion } from 'framer-motion';
import poster from '../assets/preetha-hero-poster.png';

export default function Hero({ onEnter }) {
  const [showIntro, setShowIntro] = useState(false);
  return <>
    <section className="hero" id="top" style={{'--hero-poster': `url(${poster})`}}>
      <div className="hero-shade" />
      <div className="hero-top"><a className="brand" href="#top">M.P<span>.</span></a><span className="availability"><i/> OPEN TO GROWTH OPPORTUNITIES</span></div>
      <motion.div className="hero-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
        <p className="eyebrow">GROWTH MARKETING · PERFORMANCE · AI AUTOMATION</p>
        <h1>I BUILD GROWTH.<br/><em>I DRIVE PERFORMANCE.</em></h1>
        <p className="hero-subtitle">Turning ideas, data and technology into measurable business growth.</p>
        <div className="hero-actions"><button className="primary-button" onClick={()=>setShowIntro(true)}>▶ &nbsp; WATCH MY STORY</button><button className="text-button" onClick={onEnter}>ENTER PORTFOLIO <span>↘</span></button></div>
        <div className="hero-meta"><span>4+ YEARS EXPERIENCE</span><span>SEO · PAID MEDIA · AUTOMATION</span></div>
      </motion.div>
      <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
    </section>
    {showIntro && <div className="video-overlay" role="dialog" aria-modal="true" aria-label="Introduction video" onClick={()=>setShowIntro(false)}><div className="video-panel" onClick={e=>e.stopPropagation()}><button className="close-button" onClick={()=>setShowIntro(false)}>✕</button><video controls autoPlay playsInline poster={poster} src="/videos/preetha-intro.mp4">Your browser does not support video.</video><p>When your Google Flow introduction is ready, save it as <b>preetha-intro.mp4</b> inside the public/videos folder.</p></div></div>}
  </>;
}
