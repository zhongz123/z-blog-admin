<script setup lang="ts">
import { computed } from 'vue'
import { useDark } from '@vueuse/core'

const isDark = useDark()

const deviceFill = computed(() => isDark.value ? '#1e293b' : '#ffffff')
const screenFill = computed(() => isDark.value ? '#0f172a' : '#f1f5f9')
const uiElementFill = computed(() => isDark.value ? '#334155' : '#cbd5e1')
const iconBgFill = computed(() => isDark.value ? '#1e293b' : '#ffffff')
const strokeOpacity = computed(() => isDark.value ? '0.3' : '0.2')
</script>

<template>
  <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" class="login-illustration">
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
      </linearGradient>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:1" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    <!-- Abstract Background Shapes -->
    <circle cx="250" cy="250" r="200" fill="url(#grad1)" opacity="0.1" class="shape-pulse" />
    <circle cx="250" cy="250" r="150" fill="url(#grad2)" opacity="0.1" class="shape-pulse-delayed" />
    
    <!-- Main Device/Screen -->
    <rect x="100" y="120" width="300" height="200" rx="15" :fill="deviceFill" fill-opacity="0.8" stroke="#3b82f6" stroke-width="2" class="device-float" />
    <rect x="120" y="140" width="260" height="160" rx="5" :fill="screenFill" class="device-float" />
    
    <!-- UI Elements -->
    <rect x="140" y="160" width="100" height="10" rx="5" :fill="uiElementFill" class="ui-element" />
    <rect x="140" y="180" width="180" height="10" rx="5" :fill="uiElementFill" class="ui-element" />
    
    <!-- Floating Charts/Data -->
    <g class="chart-float">
      <rect x="150" y="220" width="20" height="60" rx="2" fill="#3b82f6" filter="url(#glow)" />
      <rect x="180" y="200" width="20" height="80" rx="2" fill="#06b6d4" filter="url(#glow)" />
      <rect x="210" y="240" width="20" height="40" rx="2" fill="#8b5cf6" filter="url(#glow)" />
      <rect x="240" y="190" width="20" height="90" rx="2" fill="#6366f1" filter="url(#glow)" />
    </g>
    
    <!-- Connecting Lines/Nodes -->
    <g class="nodes">
      <circle cx="380" cy="100" r="6" :fill="deviceFill" stroke="#3b82f6" stroke-width="2" />
      <circle cx="420" cy="160" r="4" :fill="deviceFill" stroke="#06b6d4" stroke-width="2" />
      <circle cx="350" cy="350" r="8" :fill="deviceFill" stroke="#8b5cf6" stroke-width="2" />
      <line x1="380" y1="100" x2="250" y2="220" stroke="#3b82f6" stroke-width="1" :opacity="strokeOpacity" />
      <line x1="420" y1="160" x2="250" y2="220" stroke="#06b6d4" stroke-width="1" :opacity="strokeOpacity" />
      <line x1="350" y1="350" x2="250" y2="220" stroke="#8b5cf6" stroke-width="1" :opacity="strokeOpacity" />
    </g>
    
    <!-- Floating Icons -->
    <circle cx="100" cy="350" r="25" :fill="iconBgFill" stroke="#3b82f6" stroke-width="2" class="icon-float-1" />
    <path d="M90 350 L110 350 M100 340 L100 360" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" class="icon-float-1" />
    
    <circle cx="400" cy="400" r="20" :fill="iconBgFill" stroke="#8b5cf6" stroke-width="2" class="icon-float-2" />
    <path d="M390 400 L410 400" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round" class="icon-float-2" />

  </svg>
</template>

<style scoped>
.login-illustration {
  width: 100%;
  height: 100%;
  max-width: 600px;
}

.shape-pulse {
  animation: pulse 4s infinite alternate;
}
.shape-pulse-delayed {
  animation: pulse 4s infinite alternate-reverse;
}

.device-float {
  animation: float 6s ease-in-out infinite;
}

.chart-float rect {
  animation: grow 2s ease-out forwards;
  transform-origin: bottom;
}

.icon-float-1 {
  animation: float 5s ease-in-out infinite;
}
.icon-float-2 {
  animation: float 7s ease-in-out infinite 1s;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 0.1; }
  100% { transform: scale(1.1); opacity: 0.2; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes grow {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
</style>
