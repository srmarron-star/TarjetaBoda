import React, { useEffect, useRef, useState } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '../components/ui/sheet';
import { Slider } from '../components/ui/slider';
import { Switch } from '../components/ui/switch';
import { Button } from '../components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/ui/tooltip';
import { toast } from 'sonner';
import { Howl, Howler } from 'howler';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';

const BGM = '/audio/romantic-wedding-music.mp3';

export default function AudioTray() {
  const [open, setOpen] = useState(false);
  const [bgmOn, setBgmOn] = useState(false);
  const [volBgm, setVolBgm] = useState(60);
  const [muted, setMuted] = useState(false);
  const bgmRef = useRef(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    bgmRef.current = new Howl({ 
      src: [BGM], 
      loop: true, 
      volume: volBgm / 100,
      html5: true
    });
    
    return () => {
      if (bgmRef.current) {
        bgmRef.current.unload();
      }
    };
  }, []);

  // Function to start music (called from App.js on first interaction)
  const startMusicOnInteraction = () => {
    if (!hasStartedRef.current && bgmRef.current && !bgmRef.current.playing()) {
      bgmRef.current.play();
      setBgmOn(true);
      hasStartedRef.current = true;
      toast.success('Música iniciada', {
        description: '🎵 Disfruta de la invitación con música',
        duration: 3000
      });
    }
  };

  // Expose the function to window so App.js can call it
  useEffect(() => {
    window.startWeddingMusic = startMusicOnInteraction;
    return () => {
      delete window.startWeddingMusic;
    };
  }, []);

  useEffect(() => {
    if (bgmRef.current) {
      bgmRef.current.volume(volBgm / 100);
    }
  }, [volBgm]);

  useEffect(() => {
    Howler.mute(muted);
  }, [muted]);

  const togglePlay = () => {
    if (!bgmRef.current) return;
    
    if (bgmOn) {
      bgmRef.current.pause();
      setBgmOn(false);
      toast.info('Música pausada', {
        description: 'La música de fondo se ha pausado',
        duration: 2000
      });
    } else {
      bgmRef.current.play();
      setBgmOn(true);
      toast.success('Música iniciada', {
        description: '🎵 Disfruta de la invitación con música',
        duration: 3000
      });
    }
  };

  return (
    <TooltipProvider>
      <Sheet open={open} onOpenChange={setOpen}>
        <div className="fixed inset-x-0 bottom-4 flex justify-center z-50">
          <div className="glass-surface rounded-full shadow-[var(--elev-2)] px-2 py-2">
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={togglePlay}
                    size="sm"
                    variant={bgmOn ? "default" : "secondary"}
                    className="rounded-full h-10 w-10 p-0"
                    data-testid="bgm-play-pause-button-quick"
                  >
                    {bgmOn ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="text-xs" sideOffset={10}>
                  {bgmOn ? 'Pausar música' : 'Reproducir música'}
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={() => setMuted(!muted)}
                    size="sm"
                    variant="ghost"
                    className="rounded-full h-10 w-10 p-0"
                    data-testid="mute-toggle-button-quick"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="text-xs" sideOffset={10}>
                  {muted ? 'Activar sonido' : 'Silenciar'}
                </TooltipContent>
              </Tooltip>

              <SheetTrigger asChild>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="rounded-full h-10 w-10 p-0"
                      data-testid="audio-open-trigger-button"
                    >
                      <Music className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="text-xs" sideOffset={10}>
                    Controles de audio
                  </TooltipContent>
                </Tooltip>
              </SheetTrigger>
            </div>
          </div>
        </div>

        <SheetContent 
          side="bottom" 
          className="glass-surface rounded-t-2xl backdrop-blur-md border-t border-[color:var(--gold-200)]"
        >
          <SheetHeader>
            <SheetTitle className="font-display text-[color:var(--gold-500)] text-center">
              Controles de Audio
            </SheetTitle>
          </SheetHeader>
          
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between mb-6">
              <Button 
                onClick={togglePlay} 
                className="flex-1 mr-3 bg-[color:var(--gold-500)] hover:bg-[color:var(--gold-300)] text-white shadow-[var(--btn-shadow)] rounded-[var(--btn-radius)]"
                data-testid="bgm-play-pause-button"
              >
                {bgmOn ? (
                  <>
                    <Pause className="mr-2 h-5 w-5" />
                    Pausar Música
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-5 w-5" />
                    Reproducir Música
                  </>
                )}
              </Button>
              
              <div className="flex items-center gap-3 bg-white/40 px-4 py-2 rounded-[var(--btn-radius)]">
                <span className="text-sm font-medium">Silenciar</span>
                <Switch 
                  checked={muted} 
                  onCheckedChange={setMuted} 
                  data-testid="mute-all-switch" 
                />
              </div>
            </div>

            <div className="space-y-4 bg-white/30 p-4 rounded-xl">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Music className="h-4 w-4" />
                    Volumen de Música
                  </label>
                  <span className="text-xs text-[color:var(--ink-soft)] font-mono">{volBgm}%</span>
                </div>
                <Slider 
                  data-testid="bgm-volume-slider" 
                  value={[volBgm]} 
                  onValueChange={(v) => setVolBgm(v[0])}
                  max={100}
                  step={1}
                  className="cursor-pointer"
                />
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  );
}