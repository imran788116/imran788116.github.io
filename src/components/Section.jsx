import { useEffect, useRef, useState } from 'react'
export default function Section({ id, title, children }) {
  const ref = useRef(null), [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.05 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <section id={id} ref={ref} className={seen ? 'rise in' : 'rise'}><h2>{title}</h2>{children}</section>
}
