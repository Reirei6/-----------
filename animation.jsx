import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParticleAnimation = () => {
  const particlesRef = useRef([]);

  const logoPositions = [
    { x: 100, y: 100 }, { x: 140, y: 100 }, { x: 180, y: 100 }, { x: 220, y: 100 },
    { x: 260, y: 100 }, { x: 300, y: 100 }, { x: 340, y: 100 },
    
    { x: 100, y: 140 }, { x: 340, y: 140 },
    { x: 100, y: 180 }, { x: 340, y: 180 },
    { x: 100, y: 220 }, { x: 340, y: 220 },
    { x: 100, y: 260 }, { x: 340, y: 260 },
    
    { x: 140, y: 300 }, { x: 180, y: 300 }, { x: 220, y: 300 }, 
    { x: 260, y: 300 }, { x: 300, y: 300 },
    
    { x: 180, y: 180 }, { x: 260, y: 180 },
    { x: 220, y: 220 },
    { x: 180, y: 260 }, { x: 260, y: 260 }
  ];

  useEffect(() => {
    const particles = particlesRef.current;

    const fly = gsap.timeline({ 
      repeat: -1,
      defaults: { duration: 3, ease: "sine.inOut" } 
    });

    fly.to(particles, {
      x: () => (Math.random() - 0.5) * 800,
      y: () => (Math.random() - 0.5) * 800,
      rotation: () => (Math.random() - 0.5) * 720,
      scale: () => 0.5 + Math.random() * 0.7
    });

    fly.to(particles, {
      x: () => (Math.random() - 0.5) * 800,
      y: () => (Math.random() - 0.5) * 800,
      rotation: () => (Math.random() - 0.5) * 720,
      scale: () => 0.5 + Math.random() * 0.7
    });

    gsap.to(particles, {
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "top+=100%",
        scrub: true,
        onEnter: () => fly.pause(),
        onLeaveBack: () => fly.play(),
        markers: false
      },
      x: (i) => logoPositions[i].x,
      y: (i) => logoPositions[i].y,
      rotation: 0,
      scale: 1,
      opacity: 1,
      backgroundColor: "#61dafb",
      borderRadius: "50%"
    });

  }, []);

  const addToRefs = (el) => {
    if (el) particlesRef.current.push(el);
  };

  return (
    <>
      <style>
        {`
          body {
            margin: 0;
            height: 800vh;
            background: #282c34;
            font-family: sans-serif;
            overflow-x: hidden;
          }
          .container {
            position: sticky;
            top: 10%;
            width: 500px;
            height: 500px;
            margin: 0 auto;
            background: rgba(40, 44, 52, 0.9);
            border-radius: 20px;
          }
          .particle {
            position: absolute;
            width: 20px;
            height: 20px;
            background: #ff6b6b;
            border-radius: 50%;
            opacity: 0.8;
          }
          .info {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            text-align: center;
            z-index: 100;
          }
        `}
      </style>

      <div className="info">
        <h3>Прокрутите вниз</h3>
        <p>Частицы соберутся в логотип</p>
      </div>

      <div className="container">
        {logoPositions.map((pos, i) => (
          <div
            key={i}
            ref={addToRefs}
            className="particle"
            style={{ 
              left: (Math.random() - 0.5) * 400 + 200,
              top: (Math.random() - 0.5) * 400 + 200
            }}
          />
        ))}
      </div>
    </>
  );
};

export default ParticleAnimation;