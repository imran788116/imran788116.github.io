import { useEffect, useRef } from 'react'
import * as THREE from 'three'
export default function Background() {
  const ref = useRef(null)
  useEffect(() => {
    const renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: true })
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    camera.position.z = 6
    const geo = new THREE.IcosahedronGeometry(3.2, 3)
    const globe = new THREE.Group()
    globe.add(new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0x6f8cff, transparent: true, opacity: 0.3 })))
    globe.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffc46b, size: 0.04 })))
    scene.add(globe)
    let mx = 0, my = 0, frame
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const move = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
    const size = () => {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      renderer.setSize(innerWidth, innerHeight, false)
      camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }
    const loop = t => {
      globe.rotation.y = t * 0.00008 + mx * 0.6 + scrollY * 0.0004
      globe.rotation.x += (my * 0.5 - globe.rotation.x) * 0.04
      renderer.render(scene, camera); frame = requestAnimationFrame(loop)
    }
    addEventListener('resize', size); addEventListener('pointermove', move); size()
    if (!still) frame = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); removeEventListener('pointermove', move); renderer.dispose() }
  }, [])
  return <canvas ref={ref} aria-hidden="true" />
}
