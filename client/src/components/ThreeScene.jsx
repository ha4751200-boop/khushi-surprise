import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.035);

    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(1.2, 0.26, 180, 18);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xff7bcf,
      emissive: 0x221033,
      metalness: 0.3,
      roughness: 0.2,
      transmission: 0.25,
      thickness: 0.8,
    });
    const torus = new THREE.Mesh(geometry, material);
    torus.rotation.x = 1;
    torus.rotation.y = 0.8;
    scene.add(torus);

    const points = new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 220 }, () => {
          const vector = new THREE.Vector3(
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14,
          );
          return vector;
        }),
      ),
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.7 }),
    );
    scene.add(points);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const pointLight = new THREE.PointLight(0xff66b3, 18, 20);
    pointLight.position.set(0, 3, 4);
    scene.add(ambient, pointLight);

    const animate = () => {
      requestAnimationFrame(animate);
      torus.rotation.y += 0.002;
      torus.rotation.x += 0.0015;
      points.rotation.y -= 0.0004;
      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="three-scene" aria-hidden="true" />;
}
