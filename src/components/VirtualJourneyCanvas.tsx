"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface VirtualJourneyCanvasProps {
  targetZ: number;
  targetY: number;
  accentHex: string;
  activeIndex: number;
}

export default function VirtualJourneyCanvas({
  targetZ,
  targetY,
  accentHex,
  activeIndex,
}: VirtualJourneyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetZRef = useRef(targetZ);
  const targetYRef = useRef(targetY);
  const accentRef = useRef(new THREE.Color(accentHex));
  const activeIdxRef = useRef(activeIndex);

  useEffect(() => {
    targetZRef.current = targetZ;
    targetYRef.current = targetY;
    accentRef.current.set(accentHex);
    activeIdxRef.current = activeIndex;
  }, [targetZ, targetY, accentHex, activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.026);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 160);
    camera.position.set(0, targetYRef.current, targetZRef.current);

    // Nocturnal ambient & warm dashboard/streetlight illumination
    const ambientLight = new THREE.AmbientLight(0x3b82f6, 0.45);
    scene.add(ambientLight);

    const horizonLight = new THREE.PointLight(0x248acc, 4.5, 85);
    horizonLight.position.set(0, 7, -18);
    scene.add(horizonLight);

    const goldStreetLight = new THREE.PointLight(0xd9b97c, 3.0, 65);
    goldStreetLight.position.set(6, 5, 6);
    scene.add(goldStreetLight);

    // 1. Midnight undulating landscape / night horizon mesh
    const planeGeo = new THREE.PlaneGeometry(110, 110, 72, 72);
    planeGeo.rotateX(-Math.PI / 2);
    const basePositions = Float32Array.from(
      planeGeo.attributes.position.array as Float32Array
    );

    const planeMat = new THREE.MeshStandardMaterial({
      color: 0x011b6a,
      emissive: 0x0c2461,
      emissiveIntensity: 0.65,
      roughness: 0.35,
      metalness: 0.5,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const terrain = new THREE.Mesh(planeGeo, planeMat);
    terrain.position.y = -1.8;
    scene.add(terrain);

    // 2. Night Highway Dual Luminous Rails (Warm Gold + Cerulean)
    const centerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 24),
      new THREE.Vector3(-1.8, 0.55, 12),
      new THREE.Vector3(2.0, 0.75, 4),
      new THREE.Vector3(-1.6, 0.55, -4),
      new THREE.Vector3(1.5, 0.85, -12),
      new THREE.Vector3(0, 1.2, -26),
    ]);
    const roadGeo = new THREE.TubeGeometry(centerCurve, 140, 0.045, 8, false);
    const roadMat = new THREE.MeshBasicMaterial({
      color: 0xd9b97c,
      transparent: true,
      opacity: 0.72,
    });
    const roadTrail = new THREE.Mesh(roadGeo, roadMat);
    scene.add(roadTrail);

    // 3. Glowing Night Waypoint Monuments
    const beaconPositions = [
      new THREE.Vector3(-2.6, 2.0, 12),
      new THREE.Vector3(2.8, 2.4, 4),
      new THREE.Vector3(-2.4, 2.1, -4),
      new THREE.Vector3(2.2, 2.7, -12),
    ];

    const beacons: {
      group: THREE.Group;
      ring1: THREE.Mesh;
      ring2: THREE.Mesh;
      core: THREE.Mesh;
    }[] = [];

    beaconPositions.forEach((pos, idx) => {
      const group = new THREE.Group();
      group.position.copy(pos);

      const coreGeo = new THREE.IcosahedronGeometry(0.68, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: idx >= 2 ? 0xd9b97c : 0x248acc,
        emissive: idx >= 2 ? 0xa37c36 : 0x195083,
        emissiveIntensity: 1.0,
        roughness: 0.2,
        metalness: 0.7,
        wireframe: true,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      const ringGeo1 = new THREE.TorusGeometry(1.15, 0.028, 12, 48);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0xd9b97c,
        transparent: true,
        opacity: 0.55,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 2.3;
      group.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(1.48, 0.02, 12, 48);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.4,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.y = Math.PI / 3;
      group.add(ring2);

      scene.add(group);
      beacons.push({ group, ring1, ring2, core });
    });

    // 4. Starry Night Sky Particles (1,100 stars & city bokeh)
    const particleCount = 1100;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 80;
      particlePositions[i * 3 + 1] = Math.random() * 24 - 0.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 85;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 0.1,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = basePositions[i * 3];
        const bz = basePositions[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.14 + t * 0.45) * 0.5 +
          Math.cos(bz * 0.12 + t * 0.35) * 0.42;
        posAttr.setY(i, wave);
      }
      posAttr.needsUpdate = true;

      beacons.forEach((b, i) => {
        const isCurrent = i === activeIdxRef.current;
        const targetScale = isCurrent ? 1.3 : 0.9;
        b.group.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.06
        );
        b.core.rotation.y = t * 0.38 + i;
        b.core.rotation.x = t * 0.16;
        b.ring1.rotation.z = t * 0.45 * (i % 2 === 0 ? 1 : -1);
        b.ring2.rotation.x = t * 0.35;
      });

      particles.rotation.y = t * 0.012;

      const desiredX = mouse.x * 1.8;
      const desiredY = targetYRef.current - mouse.y * 0.65;
      const desiredZ = targetZRef.current;

      camera.position.x += (desiredX - camera.position.x) * 0.04;
      camera.position.y += (desiredY - camera.position.y) * 0.04;
      camera.position.z += (desiredZ - camera.position.z) * 0.045;

      camera.lookAt(mouse.x * 0.5, 1.3, camera.position.z - 12);
      horizonLight.color.lerp(accentRef.current, 0.04);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      planeGeo.dispose();
      planeMat.dispose();
      roadGeo.dispose();
      roadMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-100"
    />
  );
}
