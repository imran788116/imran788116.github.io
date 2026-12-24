import tilt from '../hooks/useTilt.js'
export default function Card({ title, sub, children }) {
  return <article className="card tilt" {...tilt}><h3>{title}</h3>{sub && <small>{sub}</small>}{children}</article>
}
