<script setup lang="ts">
import { useDark } from '@vueuse/core'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const isDark = useDark()

interface Particle {
  x: number
  y: number
  dx: number
  dy: number
  size: number
  color: string
}

const getParticleColor = () => {
  return isDark.value 
    ? `rgba(100, 149, 237, ${Math.random() * 0.5 + 0.1})` // Dark mode: CornflowerBlue
    : `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.1})`   // Light mode: Blue-500
}

const getLineColor = (opacity: number) => {
  return isDark.value
    ? `rgba(100, 149, 237, ${opacity})`
    : `rgba(59, 130, 246, ${opacity})`
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let animationFrameId: number
  let particles: Particle[] = []

  const resizeCanvas = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    initParticles()
  }

  const initParticles = () => {
    particles = []
    const particleCount = Math.min(window.innerWidth * 0.1, 100)
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: getParticleColor()
      })
    }
  }

  // Watch for theme changes to update particle colors
  watch(isDark, () => {
    initParticles()
  })

  const drawLines = () => {
    if (!ctx) return
    const maxDistance = 150
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < maxDistance) {
          ctx.beginPath()
          ctx.strokeStyle = getLineColor(1 - distance / maxDistance)
          ctx.lineWidth = 0.5
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.stroke()
        }
      }
    }
  }

  const animate = () => {
    if (!ctx || !canvas) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    particles.forEach(particle => {
      particle.x += particle.dx
      particle.y += particle.dy

      if (particle.x < 0 || particle.x > canvas.width) particle.dx *= -1
      if (particle.y < 0 || particle.y > canvas.height) particle.dy *= -1

      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fillStyle = particle.color
      ctx.fill()
    })

    drawLines()
    animationFrameId = requestAnimationFrame(animate)
  }

  window.addEventListener('resize', resizeCanvas)
  resizeCanvas()
  animate()

  onUnmounted(() => {
    window.removeEventListener('resize', resizeCanvas)
    cancelAnimationFrame(animationFrameId)
  })
})
</script>

<template>
  <canvas 
    ref="canvasRef" 
    class="particles-canvas"
    :class="{ 'is-light': !isDark }"
  ></canvas>
</template>

<style scoped>
.particles-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
  pointer-events: none;
  transition: background 0.5s ease;
}

.particles-canvas.is-light {
  background: radial-gradient(ellipse at bottom, #e0e7ff 0%, #f8fafc 100%);
}
</style>
