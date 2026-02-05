import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Environment, Html } from '@react-three/drei';
import { AspectRatio } from './components/ui/aspect-ratio';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Separator } from './components/ui/separator';
import AudioTray from './modules/AudioTray';
import Book3D from './modules/Book3D';
import SacredGeometry from './components/SacredGeometry';
import { RotateCw, Share2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import './App.css';

const CanvasLoader = () => (
  <Html center>
    <div className="flex flex-col items-center gap-3 text-[color:var(--ink-soft)]">
      <Loader2 className="h-8 w-8 animate-spin text-[color:var(--gold-500)]" />
      <p className="text-sm">Cargando invitación...</p>
    </div>
  </Html>
);

function App() {
  const [bookProgress, setBookProgress] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleReplay = () => {
    window.location.reload();
    toast.info('Reiniciando', { description: 'Recargando la invitación...' });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Invitación de Boda - Liezl & Jordi',
          text: '¡Estás cordialmente invitado a nuestra boda civil!',
          url: window.location.href
        });
        toast.success('¡Compartido!', { description: 'Gracias por compartir nuestra invitación' });
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboard();
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Enlace copiado', { 
      description: 'El enlace se ha copiado al portapapeles' 
    });
  };

  const handleCanvasClick = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[color:var(--paper)] text-[color:var(--ink)] relative overflow-hidden">
      {/* Sacred Geometry Background */}
      <SacredGeometry />

      {/* Header */}
      <header className="relative z-10 px-4 sm:px-6 pt-8 pb-4 text-center" data-testid="header">
        <h1 
          className="font-display text-4xl sm:text-5xl lg:text-6xl text-[color:var(--gold-500)] tracking-tight mb-2" 
          data-testid="header-title"
        >
          Liezl & Jordi
        </h1>
        <p 
          className="text-sm sm:text-base text-[color:var(--ink-soft)] font-medium" 
          data-testid="header-date"
        >
          26 de febrero de 2026
        </p>
        <Separator className="mt-4 max-w-xs mx-auto bg-[color:var(--gold-200)]" />
      </header>

      {/* Main Canvas */}
      <main className="relative z-10 px-4 sm:px-6 py-6">
        <div className="max-w-2xl mx-auto">
          {/* Instruction hint */}
          <div className="text-center mb-4 animate-pulse">
            <p className="text-xs sm:text-sm text-[color:var(--ink-soft)] font-medium">
              {bookProgress < 0.5 ? '👆 Toca o arrastra para abrir la tarjeta' : '👆 Toca para cerrar'}
            </p>
          </div>

          <AspectRatio 
            ratio={1 / 1.414} 
            className="relative rounded-xl overflow-hidden shadow-[var(--elev-2)] bg-white/80 backdrop-blur-sm border border-[color:var(--gold-100)]"
          >
            <Canvas 
              dpr={[1, 2]} 
              camera={{ position: [0, 0, 2.6], fov: 45 }}
              data-testid="book-canvas"
              onClick={handleCanvasClick}
              className="cursor-pointer"
            >
              <ambientLight intensity={0.95} />
              <Environment preset="city" />
              
              <Suspense fallback={<CanvasLoader />}>
                <Float 
                  rotationIntensity={0.05} 
                  floatIntensity={0.3}
                  speed={2}
                >
                  <Book3D onFlip={setBookProgress} />
                </Float>
              </Suspense>
            </Canvas>

            {/* Subtle overlay gradient */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 50%, transparent 40%, rgba(250, 246, 244, 0.15) 100%)'
              }}
            />
          </AspectRatio>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center mt-6">
            <Button
              onClick={handleReplay}
              variant="secondary"
              size="md"
              className="rounded-[var(--btn-radius)] bg-white/70 border border-[color:var(--gold-100)] hover:bg-white transition-colors duration-200"
              data-testid="replay-button"
            >
              <RotateCw className="mr-2 h-4 w-4" />
              Reproducir de nuevo
            </Button>
            
            <Button
              onClick={handleShare}
              variant="secondary"
              size="md"
              className="rounded-[var(--btn-radius)] bg-white/70 border border-[color:var(--gold-100)] hover:bg-white transition-colors duration-200"
              data-testid="share-button"
            >
              <Share2 className="mr-2 h-4 w-4" />
              Compartir
            </Button>
          </div>

          {/* Additional Info */}
          <div className="text-center mt-8 text-xs sm:text-sm text-[color:var(--ink-soft)] space-y-1">
            <p>Boda Civil</p>
            <p className="font-medium">Municipal Trial Court, Tanauan, Leyte</p>
            <p>Jueves, 26 de febrero de 2026 a las 11:00 AM</p>
          </div>
        </div>
      </main>

      {/* Audio Controls */}
      <AudioTray />

      {/* Toast Notifications */}
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--paper-contrast)',
            color: 'var(--ink)',
            border: '1px solid var(--gold-200)',
            borderRadius: 'var(--btn-radius)',
          },
        }}
      />
    </div>
  );
}

export default App;