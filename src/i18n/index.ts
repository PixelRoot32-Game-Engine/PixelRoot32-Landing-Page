/**
 * Internationalization (i18n) System
 * Manages language selection and translation functions
 */

// Define supported languages
export type Language = 'en' | 'es';

// Translation interface
export interface Translations {
  [key: string]: string;
}

// i18n store class
export class I18nStore {
  private currentLanguage: Language = 'en';
  private translations: Record<Language, Translations> = {
    en: {},
    es: {}
  };
  private listeners: Array<() => void> = [];

  // Initialize with translations
  constructor(translations: Record<Language, Translations>) {
    this.translations = translations;
    this.loadSavedLanguage();
  }

  // Load saved language from localStorage
  private loadSavedLanguage(): void {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && ['en', 'es'].includes(savedLanguage)) {
      this.currentLanguage = savedLanguage;
    } else {
      // Detect browser language if no saved preference
      const browserLanguage = navigator.language.split('-')[0] as Language;
      if (['en', 'es'].includes(browserLanguage)) {
        this.currentLanguage = browserLanguage;
      }
    }
  }

  // Save language to localStorage
  private saveLanguage(language: Language): void {
    localStorage.setItem('language', language);
  }

  // Set current language
  setLanguage(language: Language): void {
    if (language !== this.currentLanguage) {
      this.currentLanguage = language;
      this.saveLanguage(language);
      this.notifyListeners();
    }
  }

  // Get current language
  getLanguage(): Language {
    return this.currentLanguage;
  }

  // Translate a key
  t(key: string, defaultValue?: string): string {
    return this.translations[this.currentLanguage][key] || defaultValue || key;
  }

  // Subscribe to language changes
  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners of language changes
  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }
}

// Create and export a single instance
export const i18n = new I18nStore({
  en: {
    // Navigation
    'nav.features': 'Features',
    'nav.benchmark': 'Benchmark',
    'nav.code': 'Code',
    'nav.showcase': 'Showcase',
    'nav.group.engine': 'Engine',
    'nav.group.platforms': 'Platforms',
    'nav.platforms': 'Platforms',
    'nav.modular': 'Modular',
    'nav.samples': 'Samples',
    'nav.tools': 'Tools',
    'nav.documentation': 'Docs',
    'nav.github': 'GitHub',
    'nav.language': 'Language',
    
    // Hero
    'hero.version': 'v1.17.0 available',  // This will be replaced dynamically
    'hero.version.available': 'available',
    'hero.title': '60 FPS on ESP32. ~100KB static RAM. Zero compromises.',
    'hero.subtitle': 'A modular C++17 engine with Godot-style scenes, camera effects and scene transitions. Isometric and oblique worlds use the same render path as orthogonal ones. Build for ESP32, test the same code on PC.',
    'hero.cta.start': 'START BUILDING',
    'hero.cta.view': 'VIEW SOURCE',
    'hero.feature1.title': '01. ~100KB Static RAM',
    'hero.feature1.description': 'Measured ~100KB of static RAM, all subsystems linked. The 128×128 preset saves up to 72% of the framebuffer.',
    'hero.feature2.title': '02. 60 FPS on Hardware',
    'hero.feature2.description': 'Dual-core ESP32: audio on Core 0, game loop on Core 1, and a lock-free SPSC queue for sample-accurate audio.',
    'hero.feature3.title': '03. Modular Compilation',
    'hero.feature3.description': 'Compile only what you need. Audio, physics, UI and particles are separate build flags. The table lists each cost.',
    
    // CodeBlock
    'code.title': 'Godot-inspired. Built on C++17.',
    'code.subtitle': 'PixelRoot32 keeps the scene, entity and actor model you already know, then fits it into a fixed 1/60 s step that runs on a microcontroller.',
    'code.feature1': 'Fixed 1/60s timestep for deterministic physics',
    'code.feature2': 'Dual-core audio scheduler (Core 0) + game loop (Core 1) when available',
    'code.feature3': 'Platform-agnostic drivers with automatic FPU/Fixed16 selection',
    
    // Features
    // Headline and subtitle carry the two claims that disqualify other engines
    // first: the memory floor and the opt-in default. The cards then only need
    // to defend those claims with specifics.
    'features.title': 'A complete 2D engine in ~100 KB of RAM.',
    'features.more': 'Full feature reference →',
    'features.subtitle': 'PixelRoot32 runs on the ESP32 you already own: no PSRAM, no external RAM, no emulator in the way. Persistence, ESP-NOW networking, dialogs, the gameplay framework and the render pipeline options sit behind PIXELROOT32_ENABLE_* flags. Each one defaults to 0 and adds no symbols when off.',
    'features.memory.title': 'No PSRAM Required',
    'features.memory.description': 'A measured 128×128 build with every subsystem linked takes about 100 KB of RAM. Compile audio, physics, UI and particles out and it falls to about 80 KB; the 128×128 preset alone takes about 72% off the framebuffer. On parts without an FPU (C3, C2, S2 and C6) Scalar becomes Fixed16, so the same game builds for the cheapest chips. Dirty regions, the partial present by row bands and the static tilemap caches are opt-in, and no external PSRAM is needed.',
    'features.native.title': 'Prototype Without Flashing',
    'features.native.description': 'The same game code builds as a native SDL2 application with pio run -e native; only the display and input drivers are platform-specific. You iterate with a real debugger and threads, test saves against host files, then flash the same scenes to the board. Audio switches to the SDL2 backend automatically, and the APU runs the same sequencing math on both targets.',
    'features.audio.title': 'Audio That Keeps Time',
    'features.audio.description': 'Eight pooled voices (Pulse, Triangle, Sine, Saw and Noise) split into a fixed 4+4 partition: four for music, four for percussion and SFX. The sequencer runs on sample time inside the APU, commands cross a lock-free 64-slot SPSC queue, and the render block is 512 samples on FPU targets or 1024 without one, which is 23.2 ms or 46.4 ms of latency at 22 050 Hz. The Legacy, Nes and Famicom profiles change the character of the same material.',
    'features.physics.title': 'Physics Built for Platformers',
    'features.physics.description': 'The Flat Solver steps at a fixed 1/60 s with Godot-style Kinematic and Rigid actors, one-way platforms, moving platforms whose velocity the character inherits, custom hitboxes and arbitrary-angle segment colliders for ramps and cushions. A uniform-grid broadphase, CCD for fast circles and Baumgarte correction keep stacks and slopes stable.',
    'features.persistence.title': 'Saves That Survive a Reboot',
    'features.persistence.description': 'An optional module behind PIXELROOT32_ENABLE_* (off by default) keeps storage models apart from the medium: named key-value settings and numbered save slots behind one contract. Every call returns a typed StoreResult, every read takes a capacity and never writes past it, and each record carries a 16-byte CRC-32 envelope with a schema version. Adapters cover ESP32 NVS, host files, memory, and save slots on a microSD card. The service costs 16 bytes of static RAM.',
    'features.networking.title': 'Multiplayer Without a Router',
    'features.networking.description': 'ESP-NOW links two or more boards peer to peer, with no router: broadcast discovery, a fixed peer table, and per-message ACK, bounded retry and a 64-bit duplicate window. A Scene event hook drains in the update loop, NetCounter resyncs shared state by snapshot after a reboot, and a native loopback transport injects loss, duplication and reordering so the module is testable without hardware. Opt-in behind PIXELROOT32_ENABLE_*, default 0.',

    // Render benchmark
    // Final numbers only, each with its scene and its board. No before/after
    // and no version note: the probe README carries those.
    'bench.title': 'Measured frames, not guesses.',
    'bench.subtitle': 'Frames per second measured on hardware. Three scenes on the classic ESP32 and the ESP32-S3.',
    'bench.still.title': 'Still screen',
    'bench.still.description': 'Sprites move over a still background. 64.2 FPS on the classic ESP32, 565.5 FPS on the ESP32-S3.',
    'bench.scroll.title': 'Scrolling screen',
    'bench.scroll.description': 'The camera pans, so every pixel changes. 31.2 FPS on the classic ESP32, 110.7 FPS on the ESP32-S3.',
    'bench.iso.title': 'Isometric room',
    'bench.iso.description': '225 tiles redrawn on every frame with a locked camera. 42.1 FPS on the classic ESP32, 178.0 FPS on the ESP32-S3.',
    'bench.panels': 'Panels: ILI9341 320×240 at 55 MHz SPI on the classic ESP32. ST7735 128×128 at 40 MHz SPI on the ESP32-S3. Measured with the partial present on.',
    'bench.link': 'How these numbers were measured',
    
    // Showcase
    'showcase.title': 'One Codebase. Two Worlds.',
    'showcase.pc.title': 'PC Simulation (SDL2)',
    'showcase.pc.subtitle': 'Rapid Prototyping',
    'showcase.pc.description': 'Test game logic with sample-accurate audio timing and deterministic physics. Same game code as ESP32 hardware—only platform display/input config changes.',
    'showcase.esp32.title': 'ESP32 Hardware (SPI)',
    'showcase.esp32.subtitle': 'Hardware Deployment',
    'showcase.esp32.description': 'On dual-core chips, audio runs on Core 0 and the game loop on Core 1, with DMA pipelining and IRAM-cached rendering for sustained 60 FPS on resource-constrained hardware.',
    
    // CTA
    'cta.cta1': 'GET STARTED NOW',
    'cta.cta2': 'EXPLORE SAMPLES',
    'cta.title': 'Your next retro game can run on a microcontroller.',
    
    // BuiltWith
    'builtwith.title': 'Sample Projects',
    'builtwith.subtitle': 'Six finished projects from a catalogue of 39: isometric rooms, an open-world city, a four-track sequencer and more. Each one is a standalone project you can copy and build.',
    'builtwith.submit_question': 'Want to contribute a sample?',
    'builtwith.submit': 'Submit Your Project →',
    'builtwith.iso_dungeon': 'Iso Dungeon',
    'builtwith.iso_dungeon.description': 'A 2:1 isometric dungeon with no isometric mode in the engine. The view is one ProjectionSpec, six integers, and every other system runs the same projection-blind code as an axis-aligned game.',
    'builtwith.top_down_city': 'Top-Down City',
    'builtwith.top_down_city.description': 'An open world on a microcontroller (all CC0 art): one 128×128-tile island across five districts, drivable traffic, a streamed crowd with police, interiors and a day-night cycle — in 8.8% of the ESP32 RAM.',
    'builtwith.music_sequencer': 'Music Sequencer',
    'builtwith.music_sequencer.description': 'A four-track sequencer (lead, second voice, bass and percussion) retimed mid-loop from six buttons. Durations are beats, not seconds, so four independent streams stay in step. Track N keeps voice N, which is why a dense arrangement never steals the bass.',
    'builtwith.legend_of_clone': 'Legend of Clone',
    'builtwith.legend_of_clone.description': '8-bit-style screen-by-screen overworld and dungeon: two scenes over a shared room-graph, scrolling room transitions, flash-resident 4bpp tilemaps with static caching and dual palette.',
    'builtwith.chess': 'Chess',
    'builtwith.chess.description': 'Touch-driven chess with every rule implemented, from castling to threefold repetition. Rules are pure functions with no engine dependency, verified on the host with perft against published positions.',
    'builtwith.space_invaders': 'Space Invaders',
    'builtwith.space_invaders.description': 'Fixed-shooter clone: marching formation, degradable bunkers and a bass line that speeds up. Arena, projectile pool and explosion slots are sized at compile time — zero runtime allocation.',
    'builtwith.by': 'by PixelRoot32 Team',
    'builtwith.view': 'View Project →',
    'builtwith.more_samples': 'View More Samples →',
    
    // Footer
    'footer.text': 'Built with precision for the ESP32 ecosystem.',
    'footer.copyright': '© 2026 PixelRoot32. All rights reserved.',
    'footer.license': 'Licensed under MIT',
    'footer.social.github': 'GitHub',
    'footer.social.discord': 'Discord',
    'footer.social.twitter': 'Twitter',
    
    // Platforms
    'platforms.title': 'Supported Platforms',
    'platforms.subtitle': 'Target multiple ESP32 variants and native PC with a single codebase. Automatic scalar type selection based on hardware capabilities.',
    'platforms.table.platform': 'Platform',
    'platforms.table.fpu': 'FPU',
    'platforms.table.cores': 'Cores',
    'platforms.table.scalar': 'Scalar',
    'platforms.table.audio': 'Audio',
    'platforms.table.yes': 'yes',
    'platforms.table.no': 'no',
    'platforms.note': 'FPU = floating point unit. Fixed16 = 16.16 fixed-point math on parts without an FPU. Every ESP32 variant supports I2S audio, and the classic ESP32 also drives the internal DAC. Monochrome OLED panels (SSD1306, SH1106) work through u8g2. The engine builds on Arduino-ESP32 2.x, 3.x and 4.x (IDF 6.1).',
    
    // Modular
    'modular.title': 'Modular Compilation',
    'modular.subtitle': 'Compile only what you need. Disable unused subsystems via build flags to maximize available memory.',
    'modular.table.subsystem': 'Subsystem',
    'modular.table.ram': 'RAM',
    'modular.table.flash': 'Flash',
    'modular.table.flag': 'Build Flag',
    'modular.audio': 'Audio',
    'modular.physics': 'Physics',
    'modular.ui': 'UI System',
    'modular.particles': 'Particles',
    'modular.networking': 'Networking',
    'modular.persistence': 'Persistence',
    'modular.all': 'TOTAL',
    'modular.all_flags': '4 defaults off',
    'modular.method': 'Each row is what the module costs when it is compiled in, measured against the same build without it. Audio, physics, UI and particles are turned off one at a time from the full build; networking and persistence default to off, so their figure is the enabled build minus the full one. The ESP-NOW/Wi-Fi stack and the NVS adapter are excluded, because they would measure the driver instead of the flag. Engine 1.14.0, esp32dev at 128×128, PlatformIO size, 2026-11-04.',
    'modular.benefit1.title': '~100KB Static Footprint',
    'modular.benefit1.description': 'On a measured ESP32 128×128 build with all subsystems linked, static RAM is about 100KB—leaving headroom for assets and heap (audio scheduler adds ~10KB when enabled).',
    'modular.benefit2.title': 'Zero-Overhead When Disabled',
    'modular.benefit2.description': 'Disabled subsystems are completely compiled out. No runtime checks, no conditional branches—just pure code for what you use.',
    'modular.benefit3.title': 'Flexible Trade-offs',
    'modular.benefit3.description': 'Need more physics? Disable particles. Need UI but not audio? Disable audio. Customize your build for each project.',
    
    // Language switcher
    'language.english': 'English',
    'language.spanish': 'Español',
    
    // Tools
    'tools.title': 'Developer Tools',
    'tools.subtitle': 'Powerful utilities to streamline your PixelRoot32 development workflow.',
    'tools.available': 'Available',
    'tools.coming_soon': 'Coming Soon',
    'tools.by': 'by PixelRoot32 Team',
    'tools.view': 'View on GitHub →',
    'tools.learn_more': 'pixelroot32.com →',
    'tools.sprite_compiler.title': 'Sprite Compiler',
    'tools.sprite_compiler.description': 'Convert PNG sprite sheets into optimized C header files (.h) compatible with PixelRoot32. Supports layered sprites, multiple color depths (1bpp/2bpp/4bpp), and automatic palette detection.',
    'tools.tilemap_editor.title': 'Tilemap Editor',
    'tools.tilemap_editor.description': 'Build multi-layer tile maps for PixelRoot32: up to 4 render layers (the engine MAX_LAYERS), tile attributes, animation, room-graph export and one map per room for isometric worlds. Export goes straight to optimized C++ for ESP32.'
  },
  es: {
    // Navigation
    'nav.features': 'Características',
    'nav.benchmark': 'Benchmark',
    'nav.code': 'Código',
    'nav.showcase': 'Showcase',
    'nav.group.engine': 'Motor',
    'nav.group.platforms': 'Plataformas',
    'nav.platforms': 'Plataformas',
    'nav.modular': 'Modular',
    'nav.samples': 'Ejemplos',
    'nav.tools': 'Herramientas',
    'nav.documentation': 'Docs',
    'nav.github': 'GitHub',
    'nav.language': 'Idioma',
    
    // Hero
    'hero.version': 'v1.17.0 disponible', // This will be replaced dynamically
    'hero.version.available': 'disponible',
    'hero.title': '60 FPS en ESP32. ~100KB RAM estática. Sin compromisos.',
    'hero.subtitle': 'Un motor modular en C++17 con escenas al estilo de Godot, efectos de cámara y transiciones. Los mundos isométricos y oblicuos usan la misma ruta de render que los ortogonales. Compila para ESP32 y prueba el mismo código en PC.',
    'hero.cta.start': 'EMPEZAR A CONSTRUIR',
    'hero.cta.view': 'VER CÓDIGO FUENTE',
    'hero.feature1.title': '01. ~100KB RAM Estática',
    'hero.feature1.description': 'Medidos ~100KB de RAM estática, con todo enlazado. El preset de 128×128 ahorra hasta el 72% del framebuffer.',
    'hero.feature2.title': '02. 60 FPS en Hardware',
    'hero.feature2.description': 'ESP32 dual-core: audio en el núcleo 0, juego en el núcleo 1 y una cola SPSC sin bloqueos con timing por muestra.',
    'hero.feature3.title': '03. Compilación Modular',
    'hero.feature3.description': 'Compila solo lo que necesitas: audio, físicas, UI y partículas son flags independientes. La tabla muestra su coste.',
    
    // CodeBlock
    'code.title': 'Inspirado en Godot. Hecho en C++17.',
    'code.subtitle': 'PixelRoot32 conserva el modelo de escena, entidad y actor que ya conoces, y lo ajusta a un paso fijo de 1/60 s que corre en un microcontrolador.',
    'code.feature1': 'Timestep fijo de 1/60s para físicas determinísticas',
    'code.feature2': 'Planificador de audio dual-core (Núcleo 0) + bucle de juego (Núcleo 1) cuando está disponible',
    'code.feature3': 'Drivers agnósticos de plataforma con selección automática FPU/Fixed16',
    
    // Features
    // El titular y el subtítulo llevan primero las dos afirmaciones que
    // descartan a otros motores: el suelo de memoria y el opt-in por defecto.
    // Las tarjetas solo tienen que defenderlas con datos concretos.
    'features.title': 'Un motor 2D completo en ~100 KB de RAM.',
    'features.more': 'Referencia completa de capacidades →',
    'features.subtitle': 'PixelRoot32 corre en el ESP32 que ya tienes: sin PSRAM, sin RAM externa y sin emulador de por medio. Persistencia, red ESP-NOW, diálogos, el framework de gameplay y las opciones del pipeline de render viven tras flags PIXELROOT32_ENABLE_*. Todos vienen en 0 y no aportan símbolos cuando están apagados.',
    'features.memory.title': 'Sin necesidad de PSRAM',
    'features.memory.description': 'Una compilación medida de 128×128 con todos los subsistemas enlazados ocupa unos 100 KB de RAM. Al dejar fuera audio, físicas, UI y partículas baja a unos 80 KB; el preset de 128×128 por sí solo recorta cerca del 72% del framebuffer. En chips sin FPU (C3, C2, S2 y C6) Scalar pasa a Fixed16, así que el mismo juego compila para las placas más baratas. Las dirty regions, el present parcial por bandas de filas y las cachés estáticas de tilemap son opcionales, y no hace falta PSRAM externa.',
    'features.native.title': 'Prototipa sin flashear',
    'features.native.description': 'El mismo código de juego compila como aplicación nativa SDL2 con pio run -e native; solo los drivers de pantalla y entrada son específicos de cada plataforma. Iteras con depurador e hilos reales, pruebas las partidas contra archivos del host y después flasheas las mismas escenas a la placa. El audio pasa solo al backend SDL2, y el APU ejecuta la misma lógica de secuenciación en ambos destinos.',
    'features.audio.title': 'Audio que no pierde el tempo',
    'features.audio.description': 'Ocho voces con asignación dinámica (Pulse, Triangle, Sine, Saw y Noise) repartidas en una partición fija 4+4: cuatro para música, cuatro para percusión y efectos. El secuenciador corre en tiempo de muestra dentro del APU, los comandos cruzan una cola SPSC de 64 ranuras sin bloqueos, y el bloque de render es de 512 muestras con FPU o de 1024 sin ella, es decir 23,2 ms o 46,4 ms de latencia a 22 050 Hz. Los perfiles Legacy, Nes y Famicom cambian el carácter del mismo material.',
    'features.physics.title': 'Físicas hechas para plataformas',
    'features.physics.description': 'El Flat Solver avanza en pasos fijos de 1/60 s con actores Kinematic y Rigid al estilo Godot, plataformas unidireccionales, plataformas móviles cuya velocidad hereda el personaje, hitboxes personalizados y colisionadores de segmento en cualquier ángulo para rampas y bandas. Una broadphase de cuadrícula uniforme, CCD para círculos rápidos y corrección de Baumgarte mantienen estables las pilas y las cuestas.',
    'features.persistence.title': 'Partidas que sobreviven al reinicio',
    'features.persistence.description': 'Un módulo opcional tras PIXELROOT32_ENABLE_* (apagado por defecto) separa los modelos de almacenamiento del soporte físico: ajustes clave-valor con nombre y ranuras de guardado numeradas bajo un mismo contrato. Cada llamada devuelve un StoreResult tipado, cada lectura recibe una capacidad y nunca escribe más allá, y cada registro lleva una envoltura de 16 bytes con CRC-32 y versión de esquema. Hay adaptadores para NVS del ESP32, archivos en el host, memoria y ranuras en tarjeta microSD. El servicio ocupa 16 bytes de RAM estática.',
    'features.networking.title': 'Multijugador sin router',
    'features.networking.description': 'ESP-NOW conecta dos o más placas entre iguales, sin router: descubrimiento por broadcast, tabla de pares fija y, por mensaje, ACK, reintento acotado y una ventana de duplicados de 64 bits. Un hook de eventos de escena se drena en el update, NetCounter resincroniza por snapshot el estado compartido tras un reinicio, y un transporte loopback nativo inyecta pérdidas, duplicados y reordenamientos para probar el módulo sin hardware. Opcional tras PIXELROOT32_ENABLE_*, 0 por defecto.',

    // Render benchmark
    // Solo las cifras finales, cada una con su escena y su placa. Sin antes y
    // después ni nota de versión: eso vive en el README de la sonda.
    'bench.title': 'Fotogramas medidos, no estimaciones.',
    'bench.subtitle': 'Fotogramas por segundo medidos en hardware. Tres escenas en el ESP32 clásico y el ESP32-S3.',
    'bench.still.title': 'Pantalla quieta',
    'bench.still.description': 'Sprites en movimiento sobre un fondo quieto. 64,2 FPS en el ESP32 clásico y 565,5 FPS en el ESP32-S3.',
    'bench.scroll.title': 'Pantalla en scroll',
    'bench.scroll.description': 'La cámara hace scroll, así que cambia cada píxel. 31,2 FPS en el ESP32 clásico y 110,7 FPS en el ESP32-S3.',
    'bench.iso.title': 'Sala isométrica',
    'bench.iso.description': '225 tiles redibujados en cada fotograma con la cámara fija. 42,1 FPS en el ESP32 clásico y 178,0 FPS en el ESP32-S3.',
    'bench.panels': 'Paneles: ILI9341 de 320×240 a 55 MHz de SPI en el ESP32 clásico. ST7735 de 128×128 a 40 MHz de SPI en el ESP32-S3. Medido con el present parcial activado.',
    'bench.link': 'Cómo se midieron estos números',
    
    // Showcase
    'showcase.title': 'Un Código. <span class="text-secondary">Dos Mundos.</span>',
    'showcase.pc.title': 'Simulación PC (SDL2)',
    'showcase.pc.subtitle': 'Prototipado Rápido',
    'showcase.pc.description': 'Prueba la lógica del juego con timing de audio preciso por muestra y físicas determinísticas. El mismo código de juego que en ESP32—solo cambia la config de display/input de plataforma.',
    'showcase.esp32.title': 'Hardware ESP32 (SPI)',
    'showcase.esp32.subtitle': 'Despliegue en Hardware',
    'showcase.esp32.description': 'En chips dual-core, el audio corre en el Núcleo 0 y el bucle de juego en el Núcleo 1, con pipelining DMA y renderizado en caché IRAM para 60 FPS sostenidos en hardware con recursos limitados.',
    
    // CTA
    'cta.cta1': 'EMPEZAR AHORA',
    'cta.cta2': 'EXPLORAR EJEMPLOS',
    'cta.title': 'Tu próximo juego retro puede correr en un microcontrolador.',
    
    // BuiltWith
    'builtwith.title': 'Proyectos de Ejemplo',
    'builtwith.subtitle': 'Seis proyectos terminados de un catálogo de 39: salas isométricas, una ciudad de mundo abierto, un secuenciador de cuatro pistas y más. Cada uno es un proyecto independiente que puedes copiar y compilar.',
    'builtwith.submit_question': '¿Quieres contribuir con un ejemplo?',
    'builtwith.submit': 'Enviar Tu Proyecto →',
    'builtwith.iso_dungeon': 'Iso Dungeon',
    'builtwith.iso_dungeon.description': 'Una mazmorra isométrica 2:1 sin modo isométrico en el motor. La vista es un único ProjectionSpec, seis enteros, y el resto de los sistemas corre el mismo código ciego a la proyección que un juego ortogonal.',
    'builtwith.top_down_city': 'Top-Down City',
    'builtwith.top_down_city.description': 'Un mundo abierto en un microcontrolador (todo el arte CC0): una isla de 128×128 tiles con cinco distritos, tráfico conducible, multitud con policía, interiores y ciclo día-noche — en el 8.8% de la RAM del ESP32.',
    'builtwith.music_sequencer': 'Secuenciador Musical',
    'builtwith.music_sequencer.description': 'Un secuenciador de cuatro pistas (melodía, segunda voz, bajo y percusión) cuyo tempo se reajusta a mitad de bucle desde seis botones. Las duraciones se miden en tiempos, no en segundos, así que cuatro flujos independientes se mantienen sincronizados. La pista N conserva la voz N, y por eso un arreglo denso nunca le roba el bajo.',
    'builtwith.legend_of_clone': 'Legend of Clone',
    'builtwith.legend_of_clone.description': 'Overworld y mazmorra pantalla a pantalla estilo 8-bit: dos escenas sobre un room-graph compartido, transiciones con scroll, tilemaps 4bpp en flash con caché estática y paleta dual.',
    'builtwith.chess': 'Ajedrez',
    'builtwith.chess.description': 'Ajedrez táctil con todas las reglas implementadas, del enroque a la repetición triple. Las reglas son funciones puras sin dependencia del motor, verificadas en el host con perft contra posiciones de referencia.',
    'builtwith.space_invaders': 'Space Invaders',
    'builtwith.space_invaders.description': 'Clon del shooter fijo: formación que avanza, búnkeres degradables y una línea de bajo que acelera. Arena, pool de proyectiles y slots de explosión dimensionados en compilación — cero asignación en runtime.',
    'builtwith.by': 'por Equipo PixelRoot32',
    'builtwith.view': 'Ver Proyecto →',
    'builtwith.more_samples': 'Ver Más Ejemplos →',

    
    // Footer
    'footer.text': 'Construido con precisión para el ecosistema ESP32.',
    'footer.copyright': '© 2026 PixelRoot32. Todos los derechos reservados.',
    'footer.license': 'Licenciado bajo MIT',
    'footer.social.github': 'GitHub',
    'footer.social.discord': 'Discord',
    'footer.social.twitter': 'Twitter',
    
    // Platforms
    'platforms.title': 'Plataformas Soportadas',
    'platforms.subtitle': 'Dirígete a múltiples variantes ESP32 y PC nativo con un único código base. Selección automática de tipo scalar según capacidades del hardware.',
    'platforms.table.platform': 'Plataforma',
    'platforms.table.fpu': 'FPU',
    'platforms.table.cores': 'Núcleos',
    'platforms.table.scalar': 'Scalar',
    'platforms.table.audio': 'Audio',
    'platforms.table.yes': 'sí',
    'platforms.table.no': 'no',
    'platforms.note': 'FPU = unidad de punto flotante. Fixed16 = aritmética de punto fijo 16.16 en chips sin FPU. Todas las variantes ESP32 soportan audio I2S, y el ESP32 clásico además usa el DAC interno. Las pantallas OLED monocromas (SSD1306, SH1106) funcionan con u8g2. El motor compila con Arduino-ESP32 2.x, 3.x y 4.x (IDF 6.1).',
    
    // Modular
    'modular.title': 'Compilación Modular',
    'modular.subtitle': 'Compila solo lo que necesitas. Desactiva subsistemas no utilizados mediante flags de compilación para maximizar la memoria disponible.',
    'modular.table.subsystem': 'Subsistema',
    'modular.table.ram': 'RAM',
    'modular.table.flash': 'Flash',
    'modular.table.flag': 'Flag de Compilación',
    'modular.audio': 'Audio',
    'modular.physics': 'Física',
    'modular.ui': 'Sistema UI',
    'modular.particles': 'Partículas',
    'modular.networking': 'Networking',
    'modular.persistence': 'Persistencia',
    'modular.all': 'TOTAL',
    'modular.all_flags': '4 por defecto apagados',
    'modular.method': 'Cada fila es lo que cuesta el módulo al compilarlo, medido contra el mismo build sin él. Audio, físicas, UI y partículas se apagan de uno en uno desde el build completo; networking y persistencia vienen apagados, así que su cifra es el build que los enciende menos el completo. Quedan fuera la pila ESP-NOW/Wi-Fi y el adaptador NVS, porque medirían al driver en lugar del flag. Motor 1.14.0, esp32dev a 128×128, PlatformIO size, 2026-11-04.',
    'modular.benefit1.title': '~100KB de Huella Estática',
    'modular.benefit1.description': 'En un build ESP32 128×128 medido con todos los subsistemas enlazados, la RAM estática es ~100KB—queda margen para assets y heap (el scheduler de audio suma ~10KB cuando está activo).',
    'modular.benefit2.title': 'Sin Sobrecarga Cuando Está Desactivado',
    'modular.benefit2.description': 'Los subsistemas desactivados se excluyen por completo de la compilación. Sin verificaciones en tiempo de ejecución, sin ramas condicionales—código puro para lo que usas.',
    'modular.benefit3.title': 'Compensaciones Flexibles',
    'modular.benefit3.description': '¿Necesitas más física? Desactiva partículas. ¿Necesitas UI pero no audio? Desactiva audio. Personaliza tu compilación para cada proyecto.',
    
    // Language switcher
    'language.english': 'English',
    'language.spanish': 'Español',
    
    // Tools
    'tools.title': 'Herramientas de Desarrollo',
    'tools.subtitle': 'Utilidades potentes para optimizar tu flujo de trabajo con PixelRoot32.',
    'tools.available': 'Disponible',
    'tools.coming_soon': 'Próximamente',
    'tools.by': 'por Equipo PixelRoot32',
    'tools.view': 'Ver en GitHub →',
    'tools.learn_more': 'pixelroot32.com →',
    'tools.sprite_compiler.title': 'Compilador de Sprites',
    'tools.sprite_compiler.description': 'Convierte hojas de sprites PNG en archivos de cabecera C optimizados (.h) compatibles con PixelRoot32. Soporta sprites en capas, múltiples profundidades de color (1bpp/2bpp/4bpp) y detección automática de paletas.',
    'tools.tilemap_editor.title': 'Editor de Tilemaps',
    'tools.tilemap_editor.description': 'Crea mapas de tiles multicapa para PixelRoot32: hasta 4 capas de render (MAX_LAYERS del motor), atributos de tiles, animación, exportación de room-graph y un mapa por sala para mundos isométricos. La exportación va directa a C++ optimizado para ESP32.'
  }
});
