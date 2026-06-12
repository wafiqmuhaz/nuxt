<template>
  <div class="container">
    <div class="logo">💚</div>
    <h1>Nuxt on AfiaCloud</h1>
    <p class="subtitle">
      This Nuxt 3 application was statically generated and deployed
      to AfiaCloud Hosting. Edit <code>pages/index.vue</code> to get started.
    </p>
    <div class="badge">
      <span class="dot" />
      Live on AfiaCloud
    </div>
    <div class="tech">
      <span v-for="t in techStack" :key="t">{{ t }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const techStack = ['Nuxt 3', 'Vue 3', 'Nitro', 'Static Generation'];
</script>

<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{-webkit-font-smoothing:antialiased}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:#0a0e1a;color:#e2e8f0;min-height:100vh;display:flex;align-items:center;justify-content:center}
.container{text-align:center;padding:2rem;max-width:640px}
.logo{font-size:3rem;margin-bottom:1rem}
h1{font-size:2.5rem;font-weight:800;background:linear-gradient(135deg,#00dc82,#36e4da,#0047e1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:0.75rem}
.subtitle{font-size:1.125rem;color:#94a3b8;margin-bottom:2rem;line-height:1.6}
.subtitle code{background:rgba(255,255,255,0.1);padding:0.15rem 0.4rem;border-radius:4px;font-size:0.9em}
.badge{display:inline-flex;align-items:center;gap:0.5rem;background:rgba(0,220,130,0.1);border:1px solid rgba(0,220,130,0.2);color:#00dc82;padding:0.5rem 1.25rem;border-radius:9999px;font-size:0.875rem;font-weight:600}
.badge .dot{width:8px;height:8px;background:#10b981;border-radius:50%;animation:pulse 2s ease-in-out infinite}
.tech{margin-top:2rem;display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap}
.tech span{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);padding:0.375rem 0.875rem;border-radius:8px;font-size:0.8rem;color:#cbd5e1}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
</style>
