{
  "brand_attributes": {
    "name": "Invitación Civil Liezl & Jordi",
    "date": "26/02/2026",
    "personality": ["romántica", "elegante", "festiva", "sofisticada", "serena"],
    "style_fusion": "Luxury minimal + Art Deco geometry + sutil glassmorphism (para controles)",
    "primary_use": "Tarjeta de invitación digital compartida por enlace, consumo móvil"
  },
  "app_type": "Tarjeta de felicitación/invitación 3D con animación tipo libro (A5 cerrada → A4 abierta, proporción 1:1.414)",
  "audience_and_success": {
    "audience": "Invitados que reciben el enlace en dispositivos móviles",
    "key_tasks": [
      "Ver la animación de apertura/cierre 3D (rotación Y 180°)",
      "Observar ambas imágenes: frontal (invitación) y trasera (padres/sponsors)",
      "Controlar música de fondo y efectos de pasar página",
      "Compartir/volver a reproducir"
    ],
    "success_signals": [
      "Carga fluida en móvil (≤3s en 4G)",
      "Animación natural, sin saltos",
      "Controles de audio discretos y accesibles",
      "Texturas/colores elegantes y festivos con buena legibilidad"
    ]
  },
  "palette": {
    "description": "Rosa y oro en tonos suaves, con neutros cálidos para fondo y altas luces doradas. Evitamos púrpuras y gradientes saturados.",
    "tokens_hex": {
      "--rose-50": "#FFF5F7",
      "--rose-100": "#FBE8ED",
      "--rose-200": "#F7DDE1",
      "--rose-300": "#EEC6CF",
      "--rose-500": "#E3A4B4",
      "--gold-50": "#FCF7E9",
      "--gold-100": "#F6ECD1",
      "--gold-200": "#ECD9B6",
      "--gold-300": "#D7BFAE",
      "--gold-500": "#C6A36A",
      "--ink": "#2A2A2A",
      "--ink-soft": "#4A4947",
      "--paper": "#FAF6F4",
      "--paper-contrast": "#FFFFFF"
    },
    "tailwind_map": {
      "primary": "[color:var(--gold-500)]",
      "secondary": "[color:var(--rose-500)]",
      "bg": "[background-color:var(--paper)]",
      "fg": "[color:var(--ink)]"
    },
    "semantic": {
      "bg": "var(--paper)",
      "surface": "var(--paper-contrast)",
      "text": "var(--ink)",
      "accent": "var(--gold-500)",
      "muted": "var(--rose-100)",
      "ring": "var(--gold-300)",
      "success": "#3FA47A",
      "warning": "#E2B659",
      "danger": "#C65B5B"
    },
    "gradients": {
      "rules": "Usar gradientes solo en fondos seccionales/decorativos (<20% del viewport). Nada en áreas de lectura ni en elementos pequeños.",
      "bg_subtle": ["#FFF5F7", "#F7DDE1", "#F6ECD1"],
      "accent_light": ["#FBE8ED", "#ECD9B6"],
      "implementation_tailwind": "bg-[radial-gradient(120%_120%_at_0%_0%,_#FFF5F7_0%,_#F7DDE1_60%,_#F6ECD1_100%)]"
    }
  },
  "typography": {
    "pairing": {
      "display": "Playfair Display",
      "ui_body": "Figtree"
    },
    "import": {
      "google_fonts_link": "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Figtree:wght@400;500;600&display=swap",
      "css_snippet": "body{font-family:'Figtree',system-ui,sans-serif;} .font-display{font-family:'Playfair Display',serif;}"
    },
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl font-display tracking-tight",
      "h2": "text-base md:text-lg font-display",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "tokens_css": {
    "root_variables": ":root{--paper:#FAF6F4;--paper-contrast:#FFFFFF;--ink:#2A2A2A;--ink-soft:#4A4947;--rose-50:#FFF5F7;--rose-100:#FBE8ED;--rose-200:#F7DDE1;--rose-300:#EEC6CF;--rose-500:#E3A4B4;--gold-50:#FCF7E9;--gold-100:#F6ECD1;--gold-200:#ECD9B6;--gold-300:#D7BFAE;--gold-500:#C6A36A;--radius:12px;--elev-1:0 1px 2px rgba(42,42,42,.04),0 2px 8px rgba(42,42,42,.06);--elev-2:0 8px 24px rgba(42,42,42,.08);--btn-radius:12px;--btn-shadow:0 8px 28px rgba(198, 163, 106, .20);--focus:0 0 0 3px rgba(198,163,106,.3);}",
    "utility_classes": {
      "gold_stroke": "[stroke:color:var(--gold-500)] [stroke-width:1.25]",
      "elev_card": "shadow-[var(--elev-1)]",
      "elev_float": "shadow-[var(--elev-2)]",
      "glass_surface": "backdrop-blur-md bg-white/55 border border-white/60",
      "ring_gold": "focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold-300)]"
    }
  },
  "layout": {
    "mobile_first": true,
    "canvas_wrapper": {
      "ratio": "1 / 1.414",
      "explanation": "Mantener proporción A-series. Usar shadcn AspectRatio para el contenedor del Canvas.",
      "classes": "relative mx-auto max-w-[520px] sm:max-w-[640px] p-4"
    },
    "structure": [
      "Header minimal (nombres en display y fecha)",
      "Contenedor Canvas 3D con overlay de patrones de geometría sagrada",
      "Controles de audio flotantes (hoja inferior tipo Sheet)",
      "CTA secundarios (reproducir otra vez/compartir)"
    ],
    "grid": {
      "container": "px-4 sm:px-6 lg:px-8",
      "columns": 12,
      "gaps": "gap-4 sm:gap-6"
    }
  },
  "components": {
    "use_shadcn": true,
    "list": [
      {
        "name": "AudioTray",
        "description": "Control de música de fondo y SFX en una hoja inferior con glassmorphism.",
        "shadcn": ["./components/ui/sheet", "./components/ui/slider", "./components/ui/switch", "./components/ui/tooltip", "./components/ui/button"],
        "states": ["play/pause", "mute/unmute", "volúmenes independientes bgm/sfx"],
        "testids": ["audio-open-trigger-button", "bgm-toggle-switch", "bgm-volume-slider", "sfx-volume-slider", "mute-all-switch"]
      },
      {
        "name": "Book3D",
        "description": "Libro 3D con dos texturas (frontal/trasera) y animación de apertura/cierre natural sobre eje Y.",
        "libs": ["three", "@react-three/fiber", "@react-three/drei", "@use-gesture/react"],
        "testids": ["book-canvas", "book-mesh", "flip-next-button", "flip-prev-button", "page-frontal-image", "page-back-image"]
      },
      {
        "name": "Header",
        "description": "Barra superior mínima con nombres y fecha; sin íconos redundantes.",
        "shadcn": ["./components/ui/separator"],
        "testids": ["header-title", "header-date"]
      },
      {
        "name": "ActionBar",
        "description": "Botones discretos para Reproducir de nuevo y Compartir.",
        "shadcn": ["./components/ui/button", "./components/ui/tooltip"],
        "testids": ["replay-button", "share-button"]
      }
    ],
    "button_style": {
      "category": "Luxury / Elegant",
      "tokens": {
        "--btn-radius": "12px",
        "--btn-shadow": "0 8px 28px rgba(198, 163, 106, .20)"
      },
      "variants": {
        "primary": "inline-flex items-center justify-center rounded-[var(--btn-radius)] bg-[color:var(--gold-500)] text-white px-4 py-2 shadow-[var(--btn-shadow)] hover:bg-[color:var(--gold-300)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--gold-300)]",
        "secondary": "inline-flex items-center justify-center rounded-[var(--btn-radius)] bg-white/70 text-[color:var(--ink)] border border-[color:var(--gold-100)] hover:bg-white focus-visible:ring-2 focus-visible:ring-[color:var(--gold-300)]",
        "ghost": "inline-flex items-center justify-center rounded-[var(--btn-radius)] text-[color:var(--ink-soft)] hover:bg-[color:var(--rose-50)]"
      },
      "sizes": {
        "sm": "h-9 px-3 text-sm",
        "md": "h-10 px-4 text-sm",
        "lg": "h-12 px-6 text-base"
      }
    }
  },
  "micro_interactions": {
    "hovers": {
      "buttons": "transition-colors duration-200 ease-out will-change:background-color",
      "icon": "transition-opacity duration-200",
      "scale_rule": "No usar transition: all; sólo propiedades de color/opacidad"
    },
    "parallax": {
      "bg": "Capa de geometría sagrada en absolute con leve translateY en scroll (hasta 12px)",
      "prefers_reduced_motion": "Desactivar y fijar opacidad"
    },
    "entrance": ["Canvas aparece con fade (0→1 en 450ms)", "Hoja de audio emerge desde abajo con spring suave"],
    "page_flip": "Easing cúbico y leve overshoot en cierre + sonido SFX sincronizado"
  },
  "accessibility": {
    "contrast": "Mínimo AA en textos sobre fondos claros",
    "focus": "Focus visible con ring dorado y offset",
    "motion_pref": "Respetar prefers-reduced-motion: sustituir 3D por deslizamiento/opacity",
    "audio": "Controles etiquetados con aria-label y roles; autoplay desactivado en iOS, iniciar tras interacción",
    "testid_requirement": "Todos los elementos interactivos y textos clave llevan data-testid con kebab-case describiendo el rol"
  },
  "image_urls": [
    {
      "category": "background/paper",
      "description": "Textura papel rosa tenue para fondo (usar con superposición blanca al 80%)",
      "url": "https://images.unsplash.com/photo-1737276681566-bd86b399dafe?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "background/paper",
      "description": "Papel tisú rosa (usar en secciones decorativas, no en zonas de lectura)",
      "url": "https://images.unsplash.com/photo-1695131021220-2f3514baaf9e?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "background/gold",
      "description": "Lámina de oro sutil para brillos decorativos (overlay con mix-blend: multiply)",
      "url": "https://images.unsplash.com/photo-1760784213106-5ee511ace879?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "background/gold",
      "description": "Oro envejecido para textura de marcos o bordes",
      "url": "https://images.unsplash.com/photo-1602189740397-0341c1caad91?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "sacred-geometry/svg",
      "description": "Metatron’s Cube SVG (libre)",
      "url": "https://freesvg.org/metatrons-cube-2016121639"
    },
    {
      "category": "sacred-geometry/svg",
      "description": "Metatron’s Cube alternativa (libre)",
      "url": "https://freesvg.org/metatrons-cube-1-2016121639"
    }
  ],
  "component_path": {
    "button": "./components/ui/button",
    "sheet": "./components/ui/sheet",
    "slider": "./components/ui/slider",
    "switch": "./components/ui/switch",
    "tooltip": "./components/ui/tooltip",
    "separator": "./components/ui/separator",
    "aspect_ratio": "./components/ui/aspect-ratio",
    "sonner": "./components/ui/sonner"
  },
  "libraries": {
    "install_steps": [
      "npm i three @react-three/fiber @react-three/drei @use-gesture/react framer-motion howler",
      "(Opcional física realista) npm i @react-three/rapier"
    ],
    "usage_notes": [
      "R3F para Canvas/escena; drei para OrbitControls (deshabilitado en móvil), Html y Environment",
      "Howler para música de fondo y SFX del pase de página",
      "@use-gesture/react para swipe izquierda/derecha",
      "Framer Motion para UI (no para meshes)"
    ]
  },
  "code_scaffolds": {
    "files": [
      {
        "path": "/app/frontend/src/App.js",
        "language": "jsx",
        "content": "import React from 'react'\nimport { Canvas } from '@react-three/fiber'\nimport { Html, Float, Environment } from '@react-three/drei'\nimport { AspectRatio } from './components/ui/aspect-ratio'\nimport { Toaster } from './components/ui/sonner'\nimport AudioTray from './modules/AudioTray'\nimport Book3D from './modules/Book3D'\n\nexport default function App(){\n  return (\n    <div className=\"min-h-dvh bg-[color:var(--paper)] text-[color:var(--ink)]\">\n      <header className=\"px-4 pt-6 pb-2\" data-testid=\"header\">\n        <h1 className=\"font-display text-4xl sm:text-5xl\" data-testid=\"header-title\">Liezl & Jordi</h1>\n        <p className=\"text-sm text-[color:var(--ink-soft)]\" data-testid=\"header-date\">26 de febrero de 2026</p>\n      </header>\n\n      <main className=\"px-4\">\n        <AspectRatio ratio={1/1.414} className=\"relative rounded-xl overflow-hidden shadow-[var(--elev-2)] bg-white\">\n          <Canvas dpr={[1,2]} camera={{ position: [0, 0, 2.6], fov: 45 }} data-testid=\"book-canvas\">\n            <ambientLight intensity={0.9} />\n            <Environment preset=\"city\" />\n            <Float rotationIntensity={0.1} floatIntensity={0.6}>\n              <Book3D />\n            </Float>\n            <Html position={[0,0,0]} transform sprite>\n              {/* overlay decorativo opcional */}\n            </Html>\n          </Canvas>\n        </AspectRatio>\n      </main>\n\n      <AudioTray />\n      <Toaster />\n    </div>\n  )\n}"
      },
      {
        "path": "/app/frontend/src/modules/Book3D.js",
        "language": "jsx",
        "content": "import React, { useRef, useState } from 'react'\nimport { useFrame, useLoader } from '@react-three/fiber'\nimport { TextureLoader } from 'three'\nimport { useDrag } from '@use-gesture/react'\n\n// final image paths\nconst FRONT_IMG = '/images/invitacion-front.jpg'\nconst BACK_IMG = '/images/invitacion-back.jpg'\n\nexport default function Book3D(){\n  const group = useRef()\n  const [front, back] = useLoader(TextureLoader, [FRONT_IMG, BACK_IMG])\n  const [progress, setProgress] = useState(0)\n  const target = useRef(0)\n\n  const bind = useDrag(({ movement: [mx], first }) => {\n    if(first){ target.current = progress }\n    const delta = Math.max(0, Math.min(1, target.current + mx / 260))\n    setProgress(delta)\n  }, { axis: 'x' })\n\n  useFrame((_, dt) => {\n    const cur = group.current.rotation.y\n    const next = -Math.PI * progress\n    group.current.rotation.y = cur + (next - cur) * Math.min(1, dt * 8)\n    const bend = Math.sin(progress * Math.PI) * 0.04\n    group.current.scale.x = 1 - bend\n  })\n\n  return (\n    <group ref={group} {...bind()} data-testid=\"book-mesh\">\n      <mesh position={[0.5,0,0]} rotation={[0,0,0]} onClick={()=>setProgress(progress<0.5?1:0)} data-testid=\"page-frontal-image\">\n        <planeGeometry args={[1, 1.414]} />\n        <meshBasicMaterial map={front} toneMapped={false} />\n      </mesh>\n      <mesh position={[-0.5,0,0]} rotation={[0,Math.PI,0]} data-testid=\"page-back-image\">\n        <planeGeometry args={[1, 1.414]} />\n        <meshBasicMaterial map={back} toneMapped={false} />\n      </mesh>\n    </group>\n  )\n}"
      },
      {
        "path": "/app/frontend/src/modules/AudioTray.js",
        "language": "jsx",
        "content": "import React, { useEffect, useRef, useState } from 'react'\nimport { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet'\nimport { Slider } from '../components/ui/slider'\nimport { Switch } from '../components/ui/switch'\nimport { Button } from '../components/ui/button'\nimport { Tooltip, TooltipTrigger, TooltipContent } from '../components/ui/tooltip'\nimport { toast } from '../components/ui/sonner'\nimport { Howl, Howler } from 'howler'\n\nconst BGM = '/audio/romantic-bgm.mp3'\nconst SFX = '/audio/page-turn.mp3'\n\nexport default function AudioTray(){\n  const [open, setOpen] = useState(false)\n  const [bgmOn, setBgmOn] = useState(false)\n  const [volBgm, setVolBgm] = useState(0.6)\n  const [volSfx, setVolSfx] = useState(0.9)\n  const [muted, setMuted] = useState(false)\n  const bgmRef = useRef(null)\n  const sfxRef = useRef(null)\n\n  useEffect(()=>{\n    bgmRef.current = new Howl({ src:[BGM], loop:true, volume:volBgm })\n    sfxRef.current = new Howl({ src:[SFX], volume:volSfx })\n    return ()=>{ bgmRef.current?.unload(); sfxRef.current?.unload() }\n  },[])\n\n  useEffect(()=>{ if(bgmRef.current) bgmRef.current.volume(volBgm) },[volBgm])\n  useEffect(()=>{ if(sfxRef.current) sfxRef.current.volume(volSfx) },[volSfx])\n  useEffect(()=>{ Howler.mute(muted) },[muted])\n\n  const togglePlay = ()=>{\n    if(!bgmRef.current) return\n    if(bgmOn){ bgmRef.current.pause(); setBgmOn(false) }\n    else { bgmRef.current.play(); setBgmOn(true); toast('Música iniciada',{ description:'Toca para pausar cuando quieras.'}) }\n  }\n\n  return (\n    <Sheet open={open} onOpenChange={setOpen}>\n      <div className=\"fixed inset-x-0 bottom-3 flex justify-center\">\n        <div className=\"glass-surface rounded-full shadow-[var(--elev-2)]\">\n          <Tooltip>\n            <TooltipTrigger asChild>\n              <Button onClick={()=>setOpen(true)} className=\"px-4 py-2\" data-testid=\"audio-open-trigger-button\">Audio</Button>\n            </TooltipTrigger>\n            <TooltipContent className=\"text-xs\">Abrir controles de audio</TooltipContent>\n          </Tooltip>\n        </div>\n      </div>\n      <SheetContent side=\"bottom\" className=\"glass-surface rounded-t-2xl p-4 backdrop-blur-md\">\n        <div className=\"flex items-center justify-between mb-3\">\n          <Button onClick={togglePlay} variant=\"default\" className=\"mr-2\" data-testid=\"bgm-play-pause-button\">{bgmOn?'Pausar':'Reproducir'}</Button>\n          <div className=\"flex items-center gap-3\">\n            <span className=\"text-sm\">Mute</span>\n            <Switch checked={muted} onCheckedChange={setMuted} data-testid=\"mute-all-switch\" />\n          </div>\n        </div>\n        <div className=\"space-y-4\">\n          <div className=\"grid grid-cols-5 items-center gap-3\">\n            <label className=\"col-span-1 text-sm\">Música</label>\n            <Slider data-testid=\"bgm-volume-slider\" className=\"col-span-4\" value={[volBgm*100]} onValueChange={(v)=>setVolBgm(v[0]/100)} />\n          </div>\n          <div className=\"grid grid-cols-5 items-center gap-3\">\n            <label className=\"col-span-1 text-sm\">SFX</label>\n            <Slider data-testid=\"sfx-volume-slider\" className=\"col-span-4\" value={[volSfx*100]} onValueChange={(v)=>setVolSfx(v[0]/100)} />\n          </div>\n        </div>\n      </SheetContent>\n    </Sheet>\n  )\n}"
      }
    ]
  },
  "sacred_geometry_backgrounds": {
    "patterns": [
      "Metatron's Cube trazado en dorado muy tenue (stroke 1px, opacidad 8-12%)",
      "Flower of Life repetido en escala 0.6 con espaciado amplio (no más del 15% de densidad visual)"
    ],
    "implementation": "Colocar SVGs como background-image en el contenedor del Canvas o superpuestos como <img> decorativo con mix-blend multiply. Respetar la Regla de Gradientes."
  },
  "motion": {
    "durations": { "fast": 150, "base": 240, "slow": 420 },
    "easings": { "standard": "cubic-bezier(0.2,0,0,1)", "emph": "cubic-bezier(0.16,1,0.3,1)" },
    "book_flip": "Interpolación lineal en frame + seno para curvatura de tapa",
    "on_scroll": "Parallax máximo 12px",
    "focus": "Ring dorado con transición de box-shadow únicamente"
  },
  "responsive": {
    "breakpoints": {
      "mobile": "0-767px",
      "tablet": "768-1023px",
      "desktop": ">=1024px"
    },
    "rules": [
      "Mobile first: Canvas a pantalla casi completa con márgenes amplios",
      "Hasta 520-640px de ancho máximo para mantener proporción A5/A4",
      "Gestos swipe para abrir/cerrar en móvil; flechas/teclas opcional en desktop"
    ]
  },
  "testid_naming": {
    "rule": "kebab-case, describe rol funcional (no apariencia)",
    "examples": [
      "data-testid=\"book-canvas\"",
      "data-testid=\"bgm-play-pause-button\"",
      "data-testid=\"mute-all-switch\"",
      "data-testid=\"bgm-volume-slider\"",
      "data-testid=\"sfx-volume-slider\"",
      "data-testid=\"flip-next-button\"",
      "data-testid=\"flip-prev-button\""
    ]
  },
  "instructions_to_main_agent": [
    "Añadir las variables CSS de tokens en index.css bajo :root (sin romper las existentes).",
    "Importar Google Fonts en index.html o vía @import en index.css.",
    "Respetar la Regla de Gradientes: solo fondos decorativos y <20% del viewport.",
    "Usar shadcn/ui para todos los controles (no HTML nativo).",
    "Añadir atributos data-testid a cada elemento interactivo/claves de UI.",
    "Cargar las dos imágenes (frontal/trasera) optimizadas a ~1400px alto, JPG calidad 80.",
    "Colocar música (bgm) y sfx en /public/audio; iniciar la música tras primer toque del usuario (autoplay bloqueado en iOS).",
    "Soporte prefers-reduced-motion: si está activo, no renderizar Canvas; mostrar una imagen estática con botón ‘Ver animación’.",
    "Asegurar 2–3x de espacio entre bloques; evitar contenedores centrados de texto global (no usar .App{text-align:center}).",
    "Micro-animaciones específicas: hover/focus en botones; no usar transition: all."
  ],
  "web_references": [
    {"title": "3D book slider R3F tutorial", "url": "https://wawasensei.dev/tuto/3d-book-slider-landing-page-threejs-and-react"},
    {"title": "Three.js forum - animating pages of a book", "url": "https://discourse.threejs.org/t/animating-pages-of-a-book/28883"},
    {"title": "Metatron's Cube SVG (free)", "url": "https://freesvg.org/metatrons-cube-2016121639"}
  ],
  "acceptance_criteria": [
    "La animación abre/cierra con rotación Y 180° y sensación de curvatura media.",
    "El fondo presenta rosa y oro con geometría sagrada muy sutil.",
    "Controles de audio discretos tipo hoja inferior con glassmorphism.",
    "Performance móvil estable (>50fps en dispositivos modernos).",
    "Todos los elementos interactivos con data-testid conforme a la convención."
  ],
  "appendix": {
    "notes": [
      "Evitar púrpura en cualquier variante (regla de AI chat aplica por evitar saturación fría).",
      "No usar gradientes oscuros o saturados ni cubrir más del 20% del viewport con gradiente.",
      "Si el patrón de geometría sagrada compite con la legibilidad, reducir opacidad o retirar en móvil."
    ]
  }
}

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
