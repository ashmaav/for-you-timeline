import React, { useEffect, useRef } from 'react';

class Particle {
  constructor(canvas) {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.size = Math.random() * 2 + 1;
  }

  update(canvas) {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw(ctx) {
    ctx.fillStyle = 'rgba(29, 155, 240, 0.5)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

// Moved out to fix lint error but still used inside
// Particle class will now take canvas as arguments where needed or be defined outside with canvas passed

    const init = () => {
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle(canvas));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update(canvas);
        particle.draw(ctx);
      });

      // Draw connections
      particles.forEach((a, index) => {
        for (let j = index + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(29, 155, 240, ${1 - distance / 150})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      />
      <div style={{
        position: 'relative',
        zIndex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        background: 'radial-gradient(circle at center, transparent 0%, var(--bg-primary) 100%)',
        pointerEvents: 'none' // Allow clicks to pass through if needed, but text should be selectable? Maybe remove this if buttons are added.
      }}>
        <h1 style={{
          fontSize: '4rem',
          fontWeight: '800',
          letterSpacing: '-0.02em',
          marginBottom: '1rem',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: '0 0 30px rgba(29, 155, 240, 0.3)'
        }}>
          Demystifying the Algorithm
        </h1>
        <p style={{
          fontSize: '1.5rem',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          lineHeight: '1.6'
        }}>
          An interactive deep dive into X's Open Source Recommendation Pipeline.
        </p>
        <div style={{ marginTop: '3rem' }}>
          <span style={{
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            color: 'var(--text-accent)',
            border: '1px solid var(--text-accent)',
            padding: '12px 24px',
            borderRadius: '30px',
            background: 'rgba(29, 155, 240, 0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            Scroll to Explore
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
