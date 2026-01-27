import React from 'react';

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');
    
    .bg-pattern {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0.03;
      background-image: 
        repeating-linear-gradient(0deg, transparent, transparent 2px, #00D9FF 2px, #00D9FF 4px),
        repeating-linear-gradient(90deg, transparent, transparent 2px, #00D9FF 2px, #00D9FF 4px);
      background-size: 50px 50px;
      animation: patternMove 20s linear infinite;
      pointer-events: none;
      z-index: 0;
    }

    @keyframes patternMove {
      0% { transform: translate(0, 0); }
      100% { transform: translate(50px, 50px); }
    }

    @keyframes glowPulse {
      0%, 100% { filter: drop-shadow(0 0 10px rgba(0, 217, 255, 0.3)); }
      50% { filter: drop-shadow(0 0 20px rgba(0, 217, 255, 0.6)); }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .logo {
      font-family: 'Syne', sans-serif;
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -1px;
      background: linear-gradient(135deg, #00D9FF, #00FF88);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: glowPulse 3s ease-in-out infinite;
    }

    .section-enter {
      animation: fadeIn 0.5s ease-out;
    }
  `}</style>
);

export default GlobalStyles;