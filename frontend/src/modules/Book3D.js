import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import { useDrag } from '@use-gesture/react';
import { Howl } from 'howler';

const FRONT_IMG = '/images/imagen-frontal-a4.png';
const BACK_IMG = '/images/imagen-trasera-a4.png';
const SFX_PATH = '/audio/page-turn.mp3';

export default function Book3D({ onFlip }) {
  const group = useRef();
  const [front, back] = useLoader(TextureLoader, [FRONT_IMG, BACK_IMG]);
  const [progress, setProgress] = useState(0);
  const target = useRef(0);
  const sfxRef = useRef(null);
  const lastProgress = useRef(0);

  useEffect(() => {
    sfxRef.current = new Howl({ src: [SFX_PATH], volume: 0.7 });
    return () => {
      if (sfxRef.current) sfxRef.current.unload();
    };
  }, []);

  const handleFlip = (newProgress) => {
    const diff = Math.abs(newProgress - lastProgress.current);
    if (diff > 0.4 && sfxRef.current) {
      sfxRef.current.play();
    }
    lastProgress.current = newProgress;
    setProgress(newProgress);
    if (onFlip) onFlip(newProgress);
  };

  const bind = useDrag(
    ({ movement: [mx], first }) => {
      if (first) {
        target.current = progress;
      }
      const delta = Math.max(0, Math.min(1, target.current + mx / 300));
      handleFlip(delta);
    },
    { axis: 'x' }
  );

  useFrame((_, dt) => {
    if (!group.current) return;
    const cur = group.current.rotation.y;
    const next = -Math.PI * progress;
    group.current.rotation.y = cur + (next - cur) * Math.min(1, dt * 8);
    
    // Slight curvature effect
    const bend = Math.sin(progress * Math.PI) * 0.04;
    group.current.scale.x = 1 - bend;
  });

  const handleClick = () => {
    const newProgress = progress < 0.5 ? 1 : 0;
    handleFlip(newProgress);
  };

  return (
    <group
      ref={group}
      {...bind()}
      onClick={handleClick}
      data-testid="book-mesh"
    >
      {/* Front page (right half when closed) */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, 0]} data-testid="page-frontal-image">
        <planeGeometry args={[1, 1.414]} />
        <meshBasicMaterial map={front} toneMapped={false} />
      </mesh>
      
      {/* Back page (interior when opened) */}
      <mesh position={[-0.5, 0, 0]} rotation={[0, Math.PI, 0]} data-testid="page-back-image">
        <planeGeometry args={[1, 1.414]} />
        <meshBasicMaterial map={back} toneMapped={false} />
      </mesh>
    </group>
  );
}