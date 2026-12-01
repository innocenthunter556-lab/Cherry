import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Three.js hero: three slowly waving silk-like ribbons plus a drifting particle
// field, parallaxed to the pointer. Loaded lazily from App.jsx so the three.js
// bundle stays out of the main chunk.

function Hero3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff2d9, 0.6));
    const key = new THREE.PointLight(0xffd77a, 3.0, 60);
    key.position.set(6, 5, 6);
    scene.add(key);
    const fillLight = new THREE.PointLight(0xffffff, 0.9, 60);
    fillLight.position.set(-6, -2, 5);
    scene.add(fillLight);
    const rim = new THREE.PointLight(0xffcf80, 1.4, 60);
    rim.position.set(0, -4, -5);
    scene.add(rim);

    const group = new THREE.Group();

    const ribbonConfigs = [
      { color: 0xc9a227, y: 0.9, z: -0.6, rotX: 0.25, phase: 0 },
      { color: 0xe8d9b0, y: -0.2, z: 0.4, rotX: -0.15, phase: 2.1 },
      { color: 0xc79a82, y: -1.2, z: -1.1, rotX: 0.35, phase: 4.2 },
    ];

    const ribbons = ribbonConfigs.map((cfg) => {
      const geo = new THREE.PlaneGeometry(7.5, 1.5, 64, 10);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        metalness: 0.5,
        roughness: 0.4,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, cfg.y, cfg.z);
      mesh.rotation.x = cfg.rotX;
      mesh.userData.phase = cfg.phase;
      group.add(mesh);
      return mesh;
    });

    scene.add(group);

    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe8d9b0,
      size: 0.032,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const handlePointerMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      mouseX = (cx / window.innerWidth) * 2 - 1;
      mouseY = (cy / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      ribbons.forEach((ribbon) => {
        const posAttr = ribbon.geometry.attributes.position;
        const phase = ribbon.userData.phase;
        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          const wave = Math.sin(x * 0.85 + t * 1.0 + phase) * 0.32 + Math.sin(y * 1.5 + t * 0.5 + phase) * 0.07;
          posAttr.setZ(i, wave);
        }
        posAttr.needsUpdate = true;
        ribbon.geometry.computeVertexNormals();
        ribbon.rotation.z = Math.sin(t * 0.12 + phase) * 0.06;
      });

      group.rotation.y = mouseX * 0.35 + Math.sin(t * 0.08) * 0.08;
      group.rotation.x = mouseY * 0.15;
      particles.rotation.y = t * 0.015;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      ribbons.forEach((ribbon) => {
        ribbon.geometry.dispose();
        ribbon.material.dispose();
      });
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
}

export default Hero3D;
