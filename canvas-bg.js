/**
 * SCHWARZSCHILD BLACK HOLE ACCRETION DISK & GRAVITATIONAL LENSING SIMULATION
 * Inspired by Aditya's (SyncodeX7) Event-Horizon Relativistic Raytracer
 * High-performance 60fps HTML5 Canvas implementation
 */

(function () {
  const canvas = document.getElementById('hero-blackhole-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animId = null;
  let isVisible = true;

  // Simulation Parameters
  let time = 0;
  let mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

  // Starfield Particles with Gravitational Lensing
  const STAR_COUNT = 180;
  const stars = [];

  // Disk Particles
  const DISK_PARTICLE_COUNT = 320;
  const diskParticles = [];

  function initParticles() {
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        size: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        color: Math.random() > 0.8 ? '#7dd3fc' : (Math.random() > 0.6 ? '#fcd34d' : '#f8fafc')
      });
    }

    diskParticles.length = 0;
    for (let i = 0; i < DISK_PARTICLE_COUNT; i++) {
      const radius = Math.random() * 0.28 + 0.12; // Normalized accretion disk radius
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.012 / Math.sqrt(radius)) * (Math.random() * 0.2 + 0.9); // Keplerian rotation
      diskParticles.push({
        r: radius,
        theta: angle,
        speed: speed,
        size: Math.random() * 2.2 + 0.6,
        turb: Math.random() * 0.04,
        alphaOffset: Math.random() * Math.PI * 2
      });
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.scale(dpr, dpr);
  }

  // Smooth mouse tracking
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    if (e.clientY <= rect.bottom && e.clientY >= rect.top) {
      mouse.targetX = (e.clientX - rect.left) / width;
      mouse.targetY = (e.clientY - rect.top) / height;
    }
  });

  // Optimize when scrolled out of view
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
    if (isVisible && !animId) {
      animId = requestAnimationFrame(render);
    }
  }, { threshold: 0.05 });
  observer.observe(canvas);

  function render() {
    if (!isVisible) {
      animId = null;
      return;
    }

    time += 0.016;

    // Smooth mouse lerping
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    ctx.clearRect(0, 0, width, height);

    const cx = width * (0.5 + (mouse.x - 0.5) * 0.08);
    const cy = height * (0.48 + (mouse.y - 0.5) * 0.08);
    const minDim = Math.min(width, height);
    const rs = minDim * 0.11; // Schwarzschild radius in pixels

    // 1. Draw Starfield with Gravitational Deflection
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      let sx = cx + s.x * width * 0.6;
      let sy = cy + s.y * height * 0.6;

      const dx = sx - cx;
      const dy = sy - cy;
      const dist = Math.hypot(dx, dy);

      // Einstein gravitational deflection approximation
      if (dist < rs * 3.5 && dist > rs * 0.8) {
        const factor = (rs * 1.3) / dist;
        sx += (dx / dist) * factor * 14;
        sy += (dy / dist) * factor * 14;
      }

      if (dist > rs * 0.95) {
        const twinkle = Math.sin(time * 2 + s.twinkleSpeed * 100) * 0.25 + 0.75;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha * twinkle * 0.7;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Relativistic Outer Lensing Glow Ring (Photon Sphere ~ 1.5 * rs)
    const photonSphereRadius = rs * 1.5;
    const photonGrad = ctx.createRadialGradient(cx, cy, rs * 0.85, cx, cy, photonSphereRadius * 1.8);
    photonGrad.addColorStop(0, 'rgba(0, 0, 0, 1)');
    photonGrad.addColorStop(0.35, 'rgba(56, 189, 248, 0.45)');
    photonGrad.addColorStop(0.55, 'rgba(245, 158, 11, 0.35)');
    photonGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.globalAlpha = 0.85;
    ctx.fillStyle = photonGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, photonSphereRadius * 1.8, 0, Math.PI * 2);
    ctx.fill();

    // 3. Draw Relativistic Accretion Disk Ellipse (Tilted Angle)
    const diskTilt = 0.28 + (mouse.y - 0.5) * 0.08;
    const diskRotate = -0.15 + (mouse.x - 0.5) * 0.1;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(diskRotate);
    ctx.scale(1, diskTilt);

    // Accretion Disk Gradient Layers with Doppler Beaming:
    // Left side is blueshifted (moving towards observer) -> brighter cyan/white
    // Right side is redshifted (moving away) -> dimmer amber/deep red
    for (let rStep = 0.14; rStep <= 0.38; rStep += 0.05) {
      const diskRadiusPx = minDim * rStep;
      const diskGrad = ctx.createLinearGradient(-diskRadiusPx, 0, diskRadiusPx, 0);
      
      // Doppler Beaming Gradient:
      diskGrad.addColorStop(0.0, 'rgba(125, 211, 252, 0.55)'); // Approaching blueshift
      diskGrad.addColorStop(0.25, 'rgba(255, 255, 255, 0.7)'); // Extreme Doppler hotspot
      diskGrad.addColorStop(0.55, 'rgba(245, 158, 11, 0.45)'); // Rest frequency amber
      diskGrad.addColorStop(1.0, 'rgba(180, 50, 20, 0.15)');  // Receding redshift

      ctx.beginPath();
      ctx.arc(0, 0, diskRadiusPx, 0, Math.PI * 2);
      ctx.lineWidth = minDim * 0.038;
      ctx.strokeStyle = diskGrad;
      ctx.globalAlpha = 0.38;
      ctx.stroke();
    }

    // 4. Dynamic Accretion Gas Flow Particles
    for (let i = 0; i < diskParticles.length; i++) {
      const p = diskParticles[i];
      p.theta += p.speed;

      const px = Math.cos(p.theta) * (minDim * p.r);
      const py = Math.sin(p.theta) * (minDim * p.r);

      // Relativistic Doppler boosting factor based on X velocity component
      // In rotating frame: -sin(theta) is velocity along line of sight
      const doppler = (-Math.sin(p.theta) + 1.1) * 0.55;

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      
      if (px < 0) {
        // Approaching limb: hot cyan/white
        ctx.fillStyle = doppler > 0.7 ? '#ffffff' : '#38bdf8';
        ctx.globalAlpha = Math.min(1, doppler * 0.9);
      } else {
        // Receding limb: warm amber/red
        ctx.fillStyle = '#f59e0b';
        ctx.globalAlpha = Math.min(0.6, doppler * 0.45);
      }
      ctx.fill();
    }

    ctx.restore();

    // 5. The Event Horizon Shadow (Pure Black Singularity Occlusion)
    ctx.save();
    ctx.fillStyle = '#050608';
    ctx.globalAlpha = 1.0;
    ctx.beginPath();
    ctx.arc(cx, cy, rs * 0.98, 0, Math.PI * 2);
    ctx.fill();

    // Hairline Event Horizon boundary glow
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    animId = requestAnimationFrame(render);
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  // Initialization
  resize();
  initParticles();
  animId = requestAnimationFrame(render);
})();
