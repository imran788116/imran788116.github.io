import { useState } from 'react'
import Section from './Section.jsx'
export default function Contact() {
  const [phone, setPhone] = useState('')
  return <Section id="contact" title="Contact">
    <p>Email is the quickest way to reach me.</p>
    <a className="btn" href="mailto:mdimran_ug_24@cse.nits.ac.in">Email me</a>
    <a className="btn" href="https://github.com/mdlmran" target="_blank" rel="noopener">GitHub</a>
    <a className="btn" href="https://linkedin.com/in/imranlaskar788116" target="_blank" rel="noopener">LinkedIn</a>
    {phone ? <a className="btn" href={'tel:' + phone}>{phone}</a>
      : <button className="btn" onClick={() => setPhone(atob('KzkxOTM5NTcwNTMwOA=='))}>Show phone number</button>}
  </Section>
}
