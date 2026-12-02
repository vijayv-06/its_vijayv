export default function BackgroundAnimation() {
  return (
    <>
      {/* Inline CSS */}
      <style>
        {`
          .lines-bg {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 100%;
            margin: auto;
            width: 90vw;
            display: flex;
            justify-content: space-between;
            pointer-events: none;
            z-index: 0;
          }

          .line {
            position: relative;
            width: 1px;
            height: 100%;
            overflow: hidden;
          }

          .line::after {
            content: '';
            position: absolute;
            height: 15vh;
            width: 100%;
            top: 0;
            left: 0;
            will-change: transform;
            animation: drop 7s linear infinite;
          }

          /* Colorful gradients with delays */
          .line:nth-child(1)::after {
            background: linear-gradient(to bottom, transparent 0%, #FF4500 70%);
            animation-delay: 0.5s;
          }
          .line:nth-child(2)::after {
            background: linear-gradient(to bottom, transparent 0%, #32CD32 70%);
            animation-delay: 1s;
          }
          .line:nth-child(3)::after {
            background: linear-gradient(to bottom, transparent 0%, #1E90FF 70%);
            animation-delay: 1.5s;
          }
          .line:nth-child(4)::after {
            background: linear-gradient(to bottom, transparent 0%, #FFD700 70%);
            animation-delay: 2s;
          }
          .line:nth-child(5)::after {
            background: linear-gradient(to bottom, transparent 0%, #8A2BE2 70%);
            animation-delay: 2.5s;
          }
          .line:nth-child(6)::after {
            background: linear-gradient(to bottom, transparent 0%, #20B2AA 70%);
            animation-delay: 3s;
          }
          .line:nth-child(7)::after {
            background: linear-gradient(to bottom, transparent 0%, #DC143C 70%);
            animation-delay: 3.5s;
          }
          .line:nth-child(8)::after {
            background: linear-gradient(to bottom, transparent 0%, #00FA9A 70%);
            animation-delay: 4s;
          }
          .line:nth-child(9)::after {
            background: linear-gradient(to bottom, transparent 0%, #FF1493 70%);
            animation-delay: 4.5s;
          }
          .line:nth-child(10)::after {
            background: linear-gradient(to bottom, transparent 0%, #00BFFF 70%);
            animation-delay: 5s;
          }

          @keyframes drop {
            0% { transform: translate3d(0, -100%, 0); }
            100% { transform: translate3d(0, 110vh, 0); }
          }
        `}
      </style>

      {/* Background Lines */}
      <div className="lines-bg">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="line"></div>
        ))}
      </div>
    </>
  );
}
