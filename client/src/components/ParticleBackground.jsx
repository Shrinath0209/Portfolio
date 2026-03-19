import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ParticleBackground = () => {
  const mountRef = useRef(null)

  useEffect(() => {
    if (!mountRef.current) return

    const container = mountRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    // ── Scene setup ───────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.z = 30

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x0f172a, 0)
    container.appendChild(renderer.domElement)

    // ── Colors ────────────────────────────────────────────────
    const colors = {
      primary: new THREE.Color(0x818cf8),    // indigo-400
      secondary: new THREE.Color(0xc084fc),  // purple-400
      accent: new THREE.Color(0x38bdf8),     // sky-400
      soft: new THREE.Color(0xf472b6),        // pink-400
    }

    const geometryMaterials = [
      new THREE.MeshBasicMaterial({ color: colors.primary, wireframe: true, transparent: true, opacity: 0.2 }),
      new THREE.MeshBasicMaterial({ color: colors.secondary, wireframe: true, transparent: true, opacity: 0.18 }),
      new THREE.MeshBasicMaterial({ color: colors.accent, wireframe: true, transparent: true, opacity: 0.15 }),
      new THREE.MeshBasicMaterial({ color: colors.soft, wireframe: true, transparent: true, opacity: 0.12 }),
    ]

    // ── Floating geometric shapes ─────────────────────────────
    const shapes = []
    const geometries = [
      new THREE.IcosahedronGeometry(2, 0),
      new THREE.OctahedronGeometry(1.8, 0),
      new THREE.DodecahedronGeometry(1.5, 0),
      new THREE.TetrahedronGeometry(1.6, 0),
      new THREE.TorusGeometry(1.2, 0.4, 8, 16),
      new THREE.TorusKnotGeometry(1, 0.3, 64, 8),
    ]

    for (let i = 0; i < 12; i++) {
      const geo = geometries[i % geometries.length]
      const mat = geometryMaterials[i % geometryMaterials.length]
      const mesh = new THREE.Mesh(geo, mat)

      mesh.position.set(
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30
      )

      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )

      mesh.userData = {
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.008,
          y: (Math.random() - 0.5) * 0.008,
          z: (Math.random() - 0.5) * 0.005,
        },
        floatSpeed: 0.3 + Math.random() * 0.5,
        floatOffset: Math.random() * Math.PI * 2,
        originalY: mesh.position.y,
      }

      scene.add(mesh)
      shapes.push(mesh)
    }

    // ── Particle field ────────────────────────────────────────
    const particleCount = 200
    const particleGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40

      const colorChoice = [colors.primary, colors.secondary, colors.accent, colors.soft]
      const c = colorChoice[Math.floor(Math.random() * colorChoice.length)]
      particleColors[i * 3] = c.r
      particleColors[i * 3 + 1] = c.g
      particleColors[i * 3 + 2] = c.b
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))

    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ── Connecting lines (constellation effect) ───────────────
    const linesMat = new THREE.LineBasicMaterial({
      color: colors.primary,
      transparent: true,
      opacity: 0.04,
    })

    const linesGeo = new THREE.BufferGeometry()
    const linePositions = []
    const connectionDistance = 8

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (dist < connectionDistance) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          )
        }
      }
    }

    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    const lines = new THREE.LineSegments(linesGeo, linesMat)
    scene.add(lines)

    // ── Mouse interaction ─────────────────────────────────────
    const mouse = { x: 0, y: 0 }
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)

    // ── Animation loop ────────────────────────────────────────
    let animationId
    const clock = new THREE.Clock()

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      // Rotate & float geometric shapes
      shapes.forEach((mesh) => {
        const { rotSpeed, floatSpeed, floatOffset, originalY } = mesh.userData
        mesh.rotation.x += rotSpeed.x
        mesh.rotation.y += rotSpeed.y
        mesh.rotation.z += rotSpeed.z
        mesh.position.y = originalY + Math.sin(elapsed * floatSpeed + floatOffset) * 2
      })

      // Gently rotate particle field
      particles.rotation.y = elapsed * 0.02
      particles.rotation.x = Math.sin(elapsed * 0.01) * 0.1

      // Rotate constellation lines
      lines.rotation.y = elapsed * 0.02
      lines.rotation.x = Math.sin(elapsed * 0.01) * 0.1

      // Subtle camera sway following mouse
      camera.position.x += (mouse.x * 3 - camera.position.x) * 0.01
      camera.position.y += (mouse.y * 2 - camera.position.y) * 0.01
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }

    animate()

    // ── Resize handling ───────────────────────────────────────
    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    // ── Cleanup ───────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)

      shapes.forEach((m) => {
        m.geometry.dispose()
        m.material.dispose()
      })
      particleGeo.dispose()
      particleMat.dispose()
      linesGeo.dispose()
      linesMat.dispose()
      geometries.forEach((g) => g.dispose())
      geometryMaterials.forEach((m) => m.dispose())

      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="particle-bg" />
}

export default ParticleBackground
