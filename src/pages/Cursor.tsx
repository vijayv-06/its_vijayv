import { useState, useEffect, useCallback, useRef, useMemo } from 'react';

interface Sparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  rotation: number;
}

function Cursor() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastSparkleTime = useRef<number>(0);

  const ambientParticles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        delay: `${(i % 5) * 0.6}s`,
        duration: `${2.5 + (i % 4) * 0.8}s`,
      })),
    []
  );

  const createSparkle = useCallback((x: number, y: number): Sparkle => {
    return {
      id: Math.random().toString(36).slice(2, 11),
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 30,
      size: Math.random() * 8 + 4,
      opacity: Math.random() * 0.8 + 0.2,
      rotation: Math.random() * 360,
    };
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }

    const now = performance.now();
    // Throttle sparkle creation to avoid frequent React re-renders during scroll/pointer move
    if (now - lastSparkleTime.current > 45) {
      const newSparkle = createSparkle(e.clientX, e.clientY);
      setSparkles(prev => [...prev.slice(-14), newSparkle]);
      lastSparkleTime.current = now;

      setTimeout(() => {
        setSparkles(prev => prev.filter(sparkle => sparkle.id !== newSparkle.id));
      }, 900);
    }
  }, [createSparkle]);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <div className="hidden md:block pointer-events-none">
       {/* Custom cursor pointer */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-50 will-change-transform"
        style={{
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
        }}
      >
        <div className="w-full h-full bg-white rounded-full shadow-lg border-2 border-purple-400">
          <div className="w-2 h-2 bg-purple-500 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
      
      {/* Sparkle particles */}
      <div className="fixed inset-0 pointer-events-none z-40">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="fixed top-0 left-0 pointer-events-none will-change-transform"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              opacity: sparkle.opacity,
              transform: `translate3d(${sparkle.x}px, ${sparkle.y}px, 0) translate(-50%, -50%) rotate(${sparkle.rotation}deg)`,
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full shadow-lg animate-sparkle-fade">
              <div className="w-full h-full bg-gradient-to-br from-white/60 to-transparent rounded-full" />
            </div>
          </div>
        ))}
      </div>
      {/* Ambient particles */}
      <div className="fixed inset-0 opacity-25 pointer-events-none">
        {ambientParticles.map((p) => (
          <div
            key={p.id}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Cursor;