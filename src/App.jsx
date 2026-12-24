import data from './data/resume.js'
import Background from './components/Background.jsx'
import Hero from './components/Hero.jsx'
import Section from './components/Section.jsx'
import Card from './components/Card.jsx'
import Contact from './components/Contact.jsx'
const list = items => <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>
export default function App() {
  return <>
    <Background />
    <nav>{[['about','About'],['work','Projects'],['skills','Skills'],['education','Education'],['contact','Contact']].map(([h, t]) => <a key={h} href={'#' + h}>{t}</a>)}</nav>
    <Hero />
    <Section id="about" title="About"><p>I have strong fundamentals in data structures and algorithms, OOP, DBMS, operating systems and computer networks.</p></Section>
    <Section id="work" title="Projects">
      <div className="grid">{data.projects.map(([t, s, p]) => <Card key={t} title={t} sub={s}>{list(p)}</Card>)}</div>
      <h2 className="gap">Systems coursework</h2>{list(data.coursework)}
    </Section>
    <Section id="skills" title="Skills"><div className="grid">{Object.entries(data.skills).map(([k, v]) =>
      <Card key={k} title={k}><div className="chips">{v.split(',').map(s => <span key={s}>{s}</span>)}</div></Card>)}</div></Section>
    <Section id="education" title="Education and achievements"><div className="grid">{data.education.map(([t, s, p]) => <Card key={t} title={t} sub={s}><p>{p}</p></Card>)}</div></Section>
    <Contact />
    <footer>MdImran, Silchar, Assam</footer>
  </>
}
