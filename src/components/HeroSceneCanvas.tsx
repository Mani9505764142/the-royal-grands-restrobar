import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile } from '../hooks/useIsMobile';

interface PointerTilt {
  x: number;
  y: number;
}

interface VideoBackdropProps {
  videoSrc: string;
  tiltRef: React.MutableRefObject<PointerTilt>;
}

function CurvedVideoBackdrop({ videoSrc, tiltRef }: VideoBackdropProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport, camera } = useThree();

  const { video, texture } = useMemo(() => {
    const vid = document.createElement('video');
    vid.src = videoSrc;
    vid.crossOrigin = 'anonymous';
    vid.loop = true;
    vid.muted = true;
    vid.playsInline = true;
    vid.autoplay = true;
    vid.preload = 'auto';

    const tex = new THREE.VideoTexture(vid);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;

    return { video: vid, texture: tex };
  }, [videoSrc]);

  useEffect(() => {
    const attemptPlay = () => {
      video.muted = true;
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          const resumeOnInteract = () => {
            video.play().catch(() => {});
          };
          window.addEventListener('pointerdown', resumeOnInteract, { once: true });
        });
      }
    };

    attemptPlay();

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      texture.dispose();
    };
  }, [video, texture]);

  // Curved cinema-screen plane geometry
  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(1, 1, 36, 18);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const curveZ = x * x * 0.24;
      pos.setZ(i, curveZ);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  // Scale plane to cover viewport with 1.14x overscan so edges never clip during 3D parallax
  const planeScale = useMemo<[number, number, number]>(() => {
    const overscan = 1.14;
    const targetAspect = viewport.width / viewport.height;
    const videoAspect = videoSrc.includes('mobile') ? 9 / 16 : 16 / 9;

    let width = viewport.width;
    let height = viewport.height;

    if (targetAspect > videoAspect) {
      width = viewport.width;
      height = viewport.width / videoAspect;
    } else {
      height = viewport.height;
      width = viewport.height * videoAspect;
    }

    return [width * overscan, height * overscan, 1];
  }, [viewport.width, viewport.height, videoSrc]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-5 * dt);

    const targetX = THREE.MathUtils.clamp(tiltRef.current.x, -1, 1);
    const targetY = THREE.MathUtils.clamp(tiltRef.current.y, -1, 1);

    // Enhanced camera parallax for rich 3D spatial depth
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX * 0.38, lerpFactor);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY * 0.25, lerpFactor);
    camera.lookAt(0, 0, 0);

    if (meshRef.current) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetX * 0.09,
        lerpFactor
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -targetY * 0.06,
        lerpFactor
      );
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        -targetX * 0.2,
        lerpFactor
      );
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        -targetY * 0.14,
        lerpFactor
      );
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} scale={planeScale} position={[0, 0, -0.4]}>
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function GoldenEmbers({ tiltRef }: { tiltRef: React.MutableRefObject<PointerTilt> }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-3.4 * dt);
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      tiltRef.current.x * 0.45,
      lerpFactor
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      tiltRef.current.y * 0.32,
      lerpFactor
    );
  });

  return (
    <group ref={groupRef} position={[0, 0, 1.3]}>
      {/* Fine 24K gold spice-dust embers */}
      <Sparkles
        count={85}
        scale={[10, 6, 3.2]}
        size={2.5}
        speed={0.38}
        opacity={0.78}
        color="#D4AF37"
      />
      {/* Warm champagne shimmer motes */}
      <Sparkles
        count={40}
        scale={[8.5, 5.5, 2.8]}
        size={3.8}
        speed={0.26}
        opacity={0.58}
        color="#F3E5AB"
      />
    </group>
  );
}

export function HeroSceneCanvas() {
  const isMobile = useIsMobile();
  const videoSrc = isMobile ? '/vid/hero mobile.mp4' : '/vid/hero pc.mp4';
  const tiltRef = useRef<PointerTilt>({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      tiltRef.current.x = nx;
      tiltRef.current.y = ny;
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
      const ny = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
      tiltRef.current.x = nx;
      tiltRef.current.y = -ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 h-full w-full bg-[#050507]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 50 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#050507']} />
        <CurvedVideoBackdrop videoSrc={videoSrc} tiltRef={tiltRef} />
        <GoldenEmbers tiltRef={tiltRef} />
      </Canvas>
    </div>
  );
}
