"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight Three.js hero backdrop: a gently waving banana-leaf field
 * rendered as a custom-shader plane. ~14 KB of code, no textures — pure math.
 * Pauses when offscreen or when prefers-reduced-motion is set.
 */
export function LeafCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: import("three").WebGLRenderer | null = null;
    let frame = 0;
    let disposed = false;

    async function init() {
      const THREE = await import("three");
      if (disposed || !mount) return;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        42,
        mount.clientWidth / mount.clientHeight,
        0.1,
        100,
      );
      camera.position.set(0, 0.4, 7.5);

      const uniforms = {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color("#647747") }, // leaf
        uColorB: { value: new THREE.Color("#34452e") }, // forest
        uGold: { value: new THREE.Color("#b89552") },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        side: THREE.DoubleSide,
        vertexShader: /* glsl */ `
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;
          void main() {
            vUv = uv;
            vec3 p = position;
            float wave = sin(p.x * 1.4 + uTime * 0.6) * 0.22
                       + sin(p.y * 2.1 + uTime * 0.4) * 0.14;
            p.z += wave * (0.4 + uv.y);
            p.x += sin(uTime * 0.25 + uv.y * 3.14159) * 0.08;
            vWave = wave;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uGold;
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;

          // stylised banana-leaf veins
          float vein(vec2 uv) {
            float mid = smoothstep(0.012, 0.0, abs(uv.x - 0.5));
            float side = 0.0;
            for (int i = 1; i <= 6; i++) {
              float fi = float(i) / 7.0;
              vec2 c = vec2(0.5, fi);
              float d = length(vec2((uv.x - 0.5) * 1.6, (uv.y - fi) * 3.0));
              side += smoothstep(0.06, 0.0, d) * 0.5;
            }
            return clamp(mid * 0.9 + side * 0.4, 0.0, 1.0);
          }

          void main() {
            // leaf silhouette mask
            vec2 q = vec2((vUv.x - 0.5) * 2.0, vUv.y);
            float width = 0.92 * sin(vUv.y * 3.14159);
            width = max(width, 0.0);
            float mask = smoothstep(width, width - 0.08, abs(q.x));
            if (mask < 0.01) discard;

            vec3 base = mix(uColorB, uColorA, vUv.y * 0.8 + vWave * 0.5 + 0.2);
            float v = vein(vUv);
            base = mix(base, uGold, v * 0.35);
            float sheen = 0.12 * sin(uTime * 0.8 + vUv.y * 8.0);
            gl_FragColor = vec4(base + sheen, mask * 0.94);
          }
        `,
      });

      const leaves: import("three").Mesh[] = [];
      const geometry = new THREE.PlaneGeometry(3.2, 5.2, 24, 32);
      const placements: Array<[number, number, number, number, number]> = [
        // x, y, z, rotZ, scale
        [-3.4, 0.4, -2.5, 0.5, 1.05],
        [3.6, 0.9, -3.0, -0.5, 1.2],
        [0.4, -0.6, -4.2, 0.15, 1.5],
        [-1.8, 1.4, -5.0, -0.2, 0.9],
        [2.0, -1.6, -5.6, 0.4, 0.8],
      ];
      for (const [x, y, z, rot, s] of placements) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.rotation.z = rot;
        mesh.scale.setScalar(1);
        mesh.userData = { rot, scale: 1 };
        leaves.push(mesh);
        scene.add(mesh);
        void s;
      }

      // floating gold dust particles
      const particleCount = 90;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        positions[i * 3 + 2] = -Math.random() * 6;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: new THREE.Color("#d6bc86"),
        size: 0.035,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      let pointerX = 0;
      const onPointer = (e: PointerEvent) => {
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const onResize = () => {
        if (!mount || !renderer) return;
        camera.aspect = mount.clientWidth / mount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
      };
      window.addEventListener("resize", onResize);

      let visible = true;
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { threshold: 0 },
      );
      io.observe(mount);

      const clock = new THREE.Clock();
      function tick() {
        if (disposed) return;
        frame = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        uniforms.uTime.value = reduceMotion ? 0 : t;
        particles.rotation.y = t * 0.02;
        camera.position.x += (pointerX * 0.35 - camera.position.x) * 0.04;
        camera.lookAt(0, 0, -3);
        renderer?.render(scene, camera);
      }
      tick();

      return () => {
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("resize", onResize);
        io.disconnect();
      };
    }

    let cleanup: (() => void) | undefined;
    void init().then((fn) => {
      cleanup = fn;
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cleanup?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
