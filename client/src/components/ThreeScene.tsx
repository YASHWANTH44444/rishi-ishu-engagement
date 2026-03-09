import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let renderer: THREE.WebGLRenderer;
    try {
      // Scene setup
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0xf8e5e5, 0.002); // Blush fog

      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mountRef.current.appendChild(renderer.domElement);

      // Particles (Hearts / Petals)
      const particleCount = 200;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20; // x
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5; // z
        velocities.push({
          y: Math.random() * 0.02 + 0.01,
          x: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01,
        });
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      // Simple heart shape for red heart particles
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ff0000'; // Pure Red
        ctx.beginPath();
        const x = 5, y = 5;
        ctx.moveTo(x, y + 10);
        ctx.bezierCurveTo(x, y + 10, x - 20, y - 10, x - 20, y - 25);
        ctx.bezierCurveTo(x - 20, y - 45, x, y - 45, x, y - 25);
        ctx.bezierCurveTo(x, y - 45, x + 20, y - 45, x + 20, y - 25);
        ctx.bezierCurveTo(x + 20, y - 10, x, y + 10, x, y + 10);
        ctx.fill();
      }
      const particleTexture = new THREE.CanvasTexture(canvas);

      const material = new THREE.PointsMaterial({
        size: 0.5,
        map: particleTexture,
        transparent: true,
        blending: THREE.NormalBlending,
        depthWrite: false,
        color: 0xffffff
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      const pointLight = new THREE.PointLight(0xd4af37, 2, 50); // Gold light
      pointLight.position.set(0, 5, 5);
      scene.add(pointLight);

      const pointLight2 = new THREE.PointLight(0xffb6c1, 1.5, 50); // Pink light
      pointLight2.position.set(-5, -2, 2);
      scene.add(pointLight2);

      // Rings (Joining Animation)
      const ringGroup = new THREE.Group();
      scene.add(ringGroup);

      const ringGeometry = new THREE.TorusGeometry(1.5, 0.15, 32, 100);
      const ringMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xd4af37, // Gold
        metalness: 0.1,
        roughness: 0.1,
        envMapIntensity: 2
      });

      const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
      const ring2 = new THREE.Mesh(ringGeometry, ringMaterial);

      // Initial positions (separated)
      ring1.position.set(-8, 0, 0);
      ring2.position.set(8, 0, 0);
      
      // Rotate rings for aesthetic
      ring1.rotation.x = Math.PI / 4;
      ring2.rotation.x = Math.PI / 4;
      ring1.rotation.y = Math.PI / 6;
      ring2.rotation.y = -Math.PI / 6;

      ringGroup.add(ring1);
      ringGroup.add(ring2);
      
      // Move ring group back slightly
      ringGroup.position.z = -5;
      ringGroup.position.y = 1;

      camera.position.z = 5;

      // Animation Loop
      let time = 0;
      let animationFrameId: number;

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        time += 0.01;

        // Particle movement
        const positions = particles.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          positions[i * 3 + 1] -= velocities[i].y;
          positions[i * 3] += velocities[i].x;
          
          // Reset if too low
          if (positions[i * 3 + 1] < -10) {
            positions[i * 3 + 1] = 10;
          }
        }
        particles.geometry.attributes.position.needsUpdate = true;

        // Parallax effect on particles based on mouse (simulate smooth camera)
        particles.rotation.y = Math.sin(time * 0.2) * 0.1;
        particles.rotation.x = Math.cos(time * 0.3) * 0.05;

        // Ring joining animation
        // Move towards center until they intersect like interlocking rings
        if (ring1.position.x < -0.8) {
          ring1.position.x += 0.01;
          ring2.position.x -= 0.01;
        }
        
        // Slow rotation of rings
        ring1.rotation.z += 0.005;
        ring2.rotation.z -= 0.005;

        renderer.render(scene, camera);
      };

      animate();

      // Handle resize
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (mountRef.current && renderer.domElement) {
          mountRef.current.removeChild(renderer.domElement);
        }
        geometry.dispose();
        material.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        renderer.dispose();
      };
    } catch (error) {
      console.warn("WebGL not supported or initialization failed. Gracefully falling back.", error);
      return;
    }
  }, []);

  return <div ref={mountRef} id="canvas-container" className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FAF9F6] to-[#F8E5E5]" />;
}
