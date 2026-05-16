import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

export const AnimatedBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear previous particles on re-render
    container.innerHTML = '';

    // Smart Performance Check
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 80; 

    const colors = ['#00D9FF', '#8B5CF6']; // Cyan and Fuchsia

    // Generate DOM elements
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      
      // Random styling
      const size = Math.random() * 4 + 1; // 1px to 5px
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = color;
      particle.style.position = 'absolute';
      particle.style.borderRadius = '50%';
      particle.style.top = `${Math.random() * 100}vh`;
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.opacity = '0';
      particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
      
      // Hardware acceleration class
      particle.classList.add('anime-particle', 'will-change-transform');
      
      container.appendChild(particle);
    }

    // Anime.js Magic
    anime({
      targets: '.anime-particle',
      translateX: () => anime.random(-150, 150),
      translateY: () => anime.random(-150, 150),
      scale: () => anime.random(0.5, 2),
      opacity: [
        { value: () => Math.random() * 0.5 + 0.2, duration: () => anime.random(1000, 3000) },
        { value: 0, duration: () => anime.random(1000, 3000) }
      ],
      duration: () => anime.random(4000, 8000),
      delay: () => anime.random(0, 2000),
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine'
    });
    
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed top-0 left-0 w-screen h-screen pointer-events-none -z-10 overflow-hidden"
    />
  );
};
