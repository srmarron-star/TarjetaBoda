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
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    // Hide Emergent badge
    const hideBadge = () => {
      const badge = document.getElementById('emergent-badge');
      if (badge) {
        badge.style.display = 'none';
        badge.remove();
      }
    };
    
    hideBadge();
    // Check multiple times to ensure it's hidden
    const interval = setInterval(hideBadge, 500);
    setTimeout(() => clearInterval(interval), 3000);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      clearInterval(interval);
    };
  }, []);

  const handleCardClick = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setIsOpen(!isOpen);
    
    // Play page turn sound
    try {
      const audio = new Audio('/audio/page-turn.mp3');
      audio.volume = 0.5;
      audio.play().catch(e => console.log('Audio play failed:', e));
    } catch (e) {
      console.log('Audio error:', e);
    }
    
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handleReplay = () => {
    setIsOpen(false);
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

  // Aspect ratio: A5 = 1/1.414, A4 = 2/1.414
  const aspectRatio = isOpen ? '2 / 1.414' : '1 / 1.414';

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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-4 animate-pulse">
            <p className="text-xs sm:text-sm text-[color:var(--ink-soft)] font-medium">
              {!isOpen ? '👆 Toca para abrir la tarjeta' : '👆 Toca para cerrar'}
            </p>
          </div>

          {/* Book Container */}
          <div 
            className="relative mx-auto rounded-xl overflow-visible"
            style={{ 
              aspectRatio: aspectRatio,
              maxWidth: isOpen ? '800px' : '400px',
              perspective: '2000px',
              transition: prefersReducedMotion ? 'none' : 'max-width 0.8s ease-in-out'
            }}
            onClick={handleCardClick}
            data-testid="book-card"
          >
            <div 
              className="relative w-full h-full cursor-pointer"
              style={{
                transformStyle: 'preserve-3d'
              }}
            >
              {!isOpen ? (
                // Closed state - A5 showing right half of frontal image
                <div 
                  className="absolute inset-0 rounded-xl shadow-[var(--elev-2)] overflow-hidden bg-white border border-[color:var(--gold-100)]"
                  style={{
                    backfaceVisibility: 'visible'
                  }}
                >
                  <img 
                    src={FRONT_IMG} 
                    alt="Invitación de Boda"
                    className="w-full h-full"
                    style={{
                      objectFit: 'cover',
                      objectPosition: '75% center'  // Show right half
                    }}
                    data-testid="page-frontal-right"
                  />
                </div>
              ) : (
                // Open state - A4 format with two pages
                <div 
                  className="absolute inset-0 flex rounded-xl shadow-[var(--elev-2)] overflow-hidden"
                  style={{
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Left page - left half of frontal */}
                  <div 
                    className="w-1/2 h-full bg-white border-r border-[color:var(--gold-100)]"
                    style={{
                      transformOrigin: 'right center',
                      transform: 'rotateY(0deg)'
                    }}
                  >
                    <img 
                      src={FRONT_IMG} 
                      alt="Invitación - Interior Izquierda"
                      className="w-full h-full"
                      style={{
                        objectFit: 'cover',
                        objectPosition: '25% center'  // Show left half
                      }}
                      data-testid="page-frontal-left"
                    />
                  </div>
                  
                  {/* Right page - full back image */}
                  <div 
                    className="w-1/2 h-full bg-white"
                  >
                    <img 
                      src={BACK_IMG} 
                      alt="Invitación - Interior Derecha"
                      className="w-full h-full object-cover"
                      data-testid="page-back"
                    />
                  </div>
                </div>
              )}
            </div>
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
