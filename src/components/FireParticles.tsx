import { useEffect, useRef } from 'react';

export default function FireParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      life: number;
      maxLife: number;
      color: string;
      alpha: number;
    }

    const particles: Particle[] = [];
    const maxParticles = 60; // Keep it low for fast load and low CPU use

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width || window.innerWidth;
        height = canvas.height = entry.contentRect.height || window.innerHeight;
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Helper colors for burning embers
    const colors = [
      'rgba(234, 29, 44, ', // game-red
      'rgba(255, 67, 67, ',  // game-accent
      'rgba(255, 140, 0, ',  // Fire orange
      'rgba(255, 215, 0, ',   // Gold sparks
    ];

    function createParticle(): Particle {
      const maxLife = 100 + Math.random() * 120;
      return {
        x: Math.random() * width,
        y: height + Math.random() * 20,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: -(Math.random() * 1.5 + 0.5),
        life: 0,
        maxLife,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.3,
      };
    }

    // Initialize particles
    for (let i = 0; i < maxParticles / 2; i++) {
      const p = createParticle();
      p.y = Math.random() * height; // scatter them initially
      particles.push(p);
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);

      // Generate particles
      if (particles.length < maxParticles && Math.random() < 0.15) {
        particles.push(createParticle());
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Update positions
        p.x += p.speedX;
        p.y += p.speedY;

        // Flicker effect
        const currentAlpha = p.alpha * (1 - p.life / p.maxLife);

        ctx.beginPath();
        // Draws soft glowing fire ember
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        gradient.addColorStop(0, `${p.color}${currentAlpha})`);
        gradient.addColorStop(1, `${p.color}0)`);
        
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Remove dead particles
        if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > width + 10) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      id="fire-particles-canvas"
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 w-full h-full mix-blend-screen opacity-70"
    />
  );
}
