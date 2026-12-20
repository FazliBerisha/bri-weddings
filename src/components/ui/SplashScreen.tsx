'use client';

import { useEffect, useState } from 'react';
import { STUDIO_NAME } from '@/content/site';

type Phase = 'in' | 'visible' | 'out' | 'done';

export function SplashScreen() {
  const [phase, setPhase] = useState<Phase>('in');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('visible'), 100);
    const t2 = setTimeout(() => setPhase('out'), 2000);
    const t3 = setTimeout(() => setPhase('done'), 3100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (phase === 'done') return null;

  const leaving = phase === 'out';

  return (
    <div
      className="fixed inset-0 z-50 bg-cream flex flex-col items-center justify-center"
      style={{
        opacity: leaving ? 0 : 1,
        transition: leaving ? 'opacity 1.1s ease' : 'none',
        pointerEvents: leaving ? 'none' : 'auto',
      }}
    >
      <p
        className="font-serif italic text-ink text-center"
        style={{
          fontSize: 'clamp(28px, 4vw, 56px)',
          letterSpacing: '-0.01em',
          opacity: phase === 'in' ? 0 : 1,
          transform: phase === 'in' ? 'translateY(16px)' : 'translateY(0)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}
      >
        {STUDIO_NAME}
      </p>

      {/* Sage line grows out from center */}
      <div
        style={{
          marginTop: '18px',
          height: '1px',
          width: '72px',
          backgroundColor: '#4F6149',
          transform: phase === 'in' ? 'scaleX(0)' : 'scaleX(1)',
          transformOrigin: 'center',
          transition: 'transform 0.7s ease 0.5s',
        }}
      />
    </div>
  );
}
