import React, { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Separator } from './components/ui/separator';
import AudioTray from './modules/AudioTray';
import SacredGeometry from './components/SacredGeometry';
import { RotateCw, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import './App.css';

const FRONT_IMG = '/images/imagen-frontal-a4.png';
const BACK_IMG = '/images/imagen-trasera-a4.png';

function App() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleCardClick = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setIsFlipped(!isFlipped);
    
    // Play page turn sound
    try {
      const audio = new Audio('/audio/page-turn.mp3');
      audio.volume = 0.5;
      audio.play().catch(e => console.log('Audio play failed:', e));
    } catch (e) {
      console.log('Audio error:', e);
    }
    
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handleReplay = () => {
    setIsFlipped(false);
    toast.info('Reiniciando', { description: 'Cerrando la invitación...' });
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href)
        .then(() => {
          toast.success('Enlace copiado', { 
            description: 'El enlace se ha copiado al portapapeles' 
          });
        })
        .catch(() => {
          // Fallback for when clipboard is not available
          const textArea = document.createElement('textarea');
          textArea.value = window.location.href;
          textArea.style.position = 'fixed';
          textArea.style.opacity = '0';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          try {
            document.execCommand('copy');
            toast.success('Enlace copiado', { 
              description: 'El enlace se ha copiado al portapapeles' 
            });
          } catch (err) {
            toast.info('Enlace', {
              description: window.location.href
            });
          }
          document.body.removeChild(textArea);
        });
    } else {
      toast.info('URL de la invitación', {
        description: window.location.href,
        duration: 5000
      });
    }
  };

  return (
    <div className="min-h-screen bg-[color:var(--paper)] text-[color:var(--ink)] relative overflow-hidden">
      <SacredGeometry />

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

      <main className="relative z-10 px-4 sm:px-6 py-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-4 animate-pulse">
            <p className="text-xs sm:text-sm text-[color:var(--ink-soft)] font-medium">
              {!isFlipped ? '👆 Toca para abrir la tarjeta' : '👆 Toca para cerrar'}
            </p>
          </div>

          <div 
            className="relative rounded-xl overflow-hidden shadow-[var(--elev-2)] bg-white/80 backdrop-blur-sm border border-[color:var(--gold-100)] cursor-pointer"
            style={{ 
              aspectRatio: '1 / 1.414',
              perspective: '1000px'
            }}
            onClick={handleCardClick}
            data-testid="book-card"
          >
            <div 
              className={`absolute inset-0 ${prefersReducedMotion ? '' : 'transition-transform duration-700 ease-in-out'}`}
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
            >
              <div 
                className="absolute inset-0"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <img 
                  src={FRONT_IMG} 
                  alt="Invitación de Boda - Frente"
                  className="w-full h-full object-cover"
                  data-testid="page-frontal-image"
                />
              </div>
              
              <div 
                className="absolute inset-0"
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                <img 
                  src={BACK_IMG} 
                  alt="Invitación de Boda - Interior"
                  className="w-full h-full object-cover"
                  data-testid="page-back-image"
                />
              </div>
            </div>

            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 50%, transparent 40%, rgba(250, 246, 244, 0.15) 100%)'
              }}
            />
          </div>

          <div className="flex gap-3 justify-center mt-6">
            <Button
              onClick={(e) => { e.stopPropagation(); handleReplay(); }}
              variant="secondary"
              size="md"
              className="rounded-[var(--btn-radius)] bg-white/70 border border-[color:var(--gold-100)] hover:bg-white transition-colors duration-200"
              data-testid="replay-button"
            >
              <RotateCw className="mr-2 h-4 w-4" />
              Reproducir de nuevo
            </Button>
            
            <Button
              onClick={(e) => { e.stopPropagation(); handleShare(); }}
              variant="secondary"
              size="md"
              className="rounded-[var(--btn-radius)] bg-white/70 border border-[color:var(--gold-100)] hover:bg-white transition-colors duration-200"
              data-testid="share-button"
            >
              <Share2 className="mr-2 h-4 w-4" />
              Compartir
            </Button>
          </div>

          <div className="text-center mt-8 text-xs sm:text-sm text-[color:var(--ink-soft)] space-y-1">
            <p>Boda Civil</p>
            <p className="font-medium">Municipal Trial Court, Tanauan, Leyte</p>
            <p>Jueves, 26 de febrero de 2026 a las 11:00 AM</p>
          </div>
        </div>
      </main>

      <AudioTray />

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
