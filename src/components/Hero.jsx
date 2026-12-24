import { useState } from 'react'
import tilt from '../hooks/useTilt.js'
export default function Hero() {
  const [ok, setOk] = useState(true)
  return <section className="hero">
    <div><h1>Md Imran</h1>
      <p>Pre Final Year Computer science undergraduate at NIT Silchar.</p>
      <a className="btn" href="#work">See my projects</a><a className="btn" href="#contact">Contact me</a></div>
    <div className="photo tilt" {...tilt}><span>IL</span>
      {ok && <img src="./images/photo.jpg" alt="MdImranPic" onError={() => setOk(false)} />}<b>CGPA 8.35</b></div>
  </section>
}
