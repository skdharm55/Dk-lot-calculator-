import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View } from './types';
import { APP_NAME } from './constants';
import LotCalculator from './components/LotCalculator';
import SimpleCalculator from './components/SimpleCalculator';
import Notes from './components/Notes';
import Password from './components/Password';

const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef<{ x: number | undefined; y: number | undefined }>({ x: undefined, y: undefined });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particlesArray: { x: number; y: number; directionX: number; directionY: number; size: number; color: string; }[] = [];
    const colors = ['#00d4ff', '#a855f7', '#e0e7ff', '#67e8f9'];

    const setupCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    const initParticles = () => {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 12000;
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            let color = colors[Math.floor(Math.random() * colors.length)];
            particlesArray.push({ x, y, directionX, directionY, size, color });
        }
    };
    
    const connectLines = () => {
        let opacityValue = 1;
        const maxDistanceSquared = (window.innerWidth < 768 ? 120 : 200) * (window.innerWidth < 768 ? 120 : 200);
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                const dx = particlesArray[a].x - particlesArray[b].x;
                const dy = particlesArray[a].y - particlesArray[b].y;
                const distanceSquared = dx * dx + dy * dy;
                
                if (distanceSquared < maxDistanceSquared) {
                    opacityValue = 1 - (distanceSquared / maxDistanceSquared);
                    ctx.strokeStyle = `rgba(173, 216, 230, ${opacityValue * 0.5})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    };

    const animate = () => {
      requestAnimationFrame(animate);
      ctx.clearRect(0,0,innerWidth, innerHeight);

      for (let i = 0; i < particlesArray.length; i++) {
        let particle = particlesArray[i];
        
        // Wall collision
        if (particle.x + particle.size > canvas.width || particle.x - particle.size < 0) {
            particle.directionX = -particle.directionX;
        }
        if (particle.y + particle.size > canvas.height || particle.y - particle.size < 0) {
            particle.directionY = -particle.directionY;
        }

        // Mouse interaction
        if (mouse.current.x !== undefined && mouse.current.y !== undefined) {
            let dx = particle.x - mouse.current.x;
            let dy = particle.y - mouse.current.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 120) {
                particle.x += dx / distance * 0.5;
                particle.y += dy / distance * 0.5;
            }
        }
        
        particle.x += particle.directionX;
        particle.y += particle.directionY;
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2, false);
        ctx.fillStyle = particle.color;
        ctx.fill();
      }
      connectLines();
    };
    
    setupCanvas();
    initParticles();
    animate();
    
    const handleResize = () => {
        setupCanvas();
        initParticles();
    };
    
    const handleMouseMove = (event: MouseEvent) => {
        mouse.current.x = event.clientX;
        mouse.current.y = event.clientY;
    };
    
    const handleMouseOut = () => {
        mouse.current.x = undefined;
        mouse.current.y = undefined;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseout', handleMouseOut);
    };

  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};


const Intro = ({ onFinished }: { onFinished: () => void }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setVisible(true), 100);
    const timer2 = setTimeout(() => setVisible(false), 3000);
    const timer3 = setTimeout(onFinished, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onFinished]);

  return (
    <div className={`fixed inset-0 flex items-center justify-center bg-black transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-center text-gradient animate-pulse-glow-strong px-4">
        {APP_NAME}
      </h1>
    </div>
  );
};

const MainMenu = ({ setView }: { setView: (view: View) => void }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white p-4">
      <div className="flex-grow flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient text-glow mb-12 text-center">
          {APP_NAME}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-sm md:max-w-4xl">
          <div 
            onClick={() => setView(View.LOT_CALCULATOR)}
            className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-300 hover:bg-purple-500/10 hover:box-glow transform hover:-translate-y-2">
            <i className="fas fa-chart-line text-4xl sm:text-5xl text-cyan-400 mb-4"></i>
            <h2 className="text-xl sm:text-2xl font-semibold">Lot Calculator</h2>
          </div>
          <div 
            onClick={() => setView(View.SIMPLE_CALCULATOR)}
            className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-300 hover:bg-cyan-500/10 hover:box-glow transform hover:-translate-y-2">
            <i className="fas fa-calculator text-4xl sm:text-5xl text-purple-400 mb-4"></i>
            <h2 className="text-xl sm:text-2xl font-semibold">Simple Calculator</h2>
          </div>
          <div 
            onClick={() => setView(View.NOTES)}
            className="bg-gray-900/50 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-300 hover:bg-yellow-500/10 hover:box-glow transform hover:-translate-y-2">
            <i className="fas fa-book-open text-4xl sm:text-5xl text-yellow-400 mb-4"></i>
            <h2 className="text-xl sm:text-2xl font-semibold">Notes</h2>
          </div>
        </div>
      </div>
       <footer className="w-full text-center py-4">
        <p className="text-gray-500 text-sm">© 2025 | Designed by Dharmesh Bhai</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.PASSWORD);

  const renderMainView = () => {
    switch (currentView) {
      case View.PASSWORD:
        return <Password onSuccess={() => setCurrentView(View.INTRO)} />;
      case View.MAIN_MENU:
        return <MainMenu setView={setCurrentView} />;
      case View.LOT_CALCULATOR:
        return <LotCalculator onBack={() => setCurrentView(View.MAIN_MENU)} />;
      case View.SIMPLE_CALCULATOR:
        return <SimpleCalculator onBack={() => setCurrentView(View.MAIN_MENU)} />;
      case View.NOTES:
        return <Notes onBack={() => setCurrentView(View.MAIN_MENU)} />;
      default:
        return <MainMenu setView={setCurrentView} />;
    }
  };
  
  const isMainViewVisible = currentView !== View.INTRO;

  return (
    <div className="min-h-screen w-full bg-black text-gray-200 relative overflow-x-hidden">
      <Particles />
      {currentView === View.INTRO && <Intro onFinished={() => setCurrentView(View.MAIN_MENU)} />}
      <main className={`min-h-screen transition-opacity duration-500 ${isMainViewVisible ? 'opacity-100' : 'opacity-0'}`}>
        {isMainViewVisible && renderMainView()}
      </main>
    </div>
  );
};

export default App;
