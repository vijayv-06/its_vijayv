import  { useState, useEffect, useCallback, useRef } from 'react';

interface Sparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  rotation: number;
}

interface MousePosition {
  x: number;
  y: number;
}

function Cursor() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const lastSparkleTime = useRef<number>(0);

  const createSparkle = useCallback((x: number, y: number): Sparkle => {
    return {
      id: Math.random().toString(36).substr(2, 9),
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 30,
      size: Math.random() * 8 + 4,
      opacity: Math.random() * 0.8 + 0.2,
      rotation: Math.random() * 360,
    };
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const now = Date.now();
    setMousePosition({ x: e.clientX, y: e.clientY });

    // Throttle sparkle creation to ~60fps
    if (now - lastSparkleTime.current > 16) {
      const newSparkle = createSparkle(e.clientX, e.clientY);
      setSparkles(prev => [...prev, newSparkle]);
      lastSparkleTime.current = now;

      // Remove sparkle after animation
      setTimeout(() => {
        setSparkles(prev => prev.filter(sparkle => sparkle.id !== newSparkle.id));
      }, 1000);
    }
  }, [createSparkle]);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <div className="hidden md:block">
       {/* Custom cursor pointer */}
      <div 
        className="fixed w-6 h-6 pointer-events-none z-50 transition-transform duration-75 ease-out"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-full h-full bg-white rounded-full shadow-lg border-2 border-purple-400 animate-pulse">
          <div className="w-2 h-2 bg-purple-500 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
      
      {/* Sparkle particles */}
      <div className="fixed inset-0 pointer-events-none z-40">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute pointer-events-none"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              width: sparkle.size,
              height: sparkle.size,
              opacity: sparkle.opacity,
              transform: `translate(-50%, -50%) rotate(${sparkle.rotation}deg)`,
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full shadow-lg animate-sparkle-fade">
              <div className="w-full h-full bg-gradient-to-br from-white/60 to-transparent rounded-full animate-pulse" />
            </div>
          </div>
        ))}
      </div>
      {/* Ambient particles */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Cursor;