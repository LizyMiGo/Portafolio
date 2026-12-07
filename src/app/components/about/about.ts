import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { Lang, LanguageService } from '../../services/language';

interface AboutCopy {
  heading: string;
  photoAlt: string;
  paragraphs: string[];
}

interface Deco {
  /** SVG path in a 24x24 viewBox. */
  path: string;
  /** Filled shapes use `fill`; the rest are drawn as strokes. */
  filled: boolean;
  /** Position (% of the section) and size (px). */
  x: number;
  y: number;
  size: number;
  /** Tailwind text color (with opacity): the shape uses `currentColor`. */
  color: string;
  anim: 'float' | 'twinkle' | 'spin';
  delay: number;
  duration: number;
  /** Hide on small screens so the text stays readable. */
  desktopOnly?: boolean;
}

const SPARKLE = 'M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z';
const STAR = 'M12 2l2.9 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.5 21.7l1.8-7.3L1.6 9.5l7.5-.6z';
const MOON = 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z';
const RING = 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z';
const PLUS = 'M12 4v16M4 12h16';
const SQUIGGLE = 'M1 12q3.5-8 7 0t7 0t7 0';
const SPIRAL = 'M12.90 12.00 L13.05 12.22 L13.15 12.51 L13.16 12.84 L13.08 13.20 L12.90 13.55 L12.61 13.87 L12.22 14.13 L11.76 14.31 L11.23 14.38 L10.66 14.32 L10.09 14.12 L9.54 13.78 L9.06 13.31 L8.68 12.71 L8.43 12.00 L8.33 11.22 L8.41 10.40 L8.68 9.59 L9.13 8.82 L9.77 8.14 L10.57 7.59 L11.50 7.21 L12.52 7.03 L13.60 7.08 L14.68 7.37 L15.70 7.89 L16.62 8.65 L17.38 9.61 L17.93 10.74 L18.24 12.00 L18.28 13.33 L18.03 14.68 L17.48 15.98 L16.65 17.17 L15.57 18.18 L14.26 18.95 L12.78 19.45 L11.20 19.62 L9.58 19.46 L7.99 18.95 L6.51 18.09 L5.22 16.92 L4.18 15.48 L3.46 13.82 L3.09 12.00 L3.11 10.11 L3.53 8.23 L4.36 6.45 L5.56 4.85 L7.10 3.51 L8.92 2.51 L10.94 1.90 L13.08 1.72 L15.25 2.00 L17.35 2.74 L19.27 3.92 L20.94 5.51 L22.25 7.43 L23.15 9.63 L23.58 12.00';

// Decorative background for the About section (purely visual, hidden from screen readers).
const DECOS: readonly Deco[] = [
  { path: SPARKLE, filled: true, x: 10, y: 6, size: 36, color: 'text-rose/70', anim: 'twinkle', delay: 0, duration: 3.2 },
  { path: STAR, filled: true, x: 84, y: 9, size: 28, color: 'text-sage/70', anim: 'float', delay: 0.6, duration: 6 },
  { path: SPIRAL, filled: false, x: -3, y: 30, size: 96, color: 'text-cream/25', anim: 'spin', delay: 0, duration: 40 },
  { path: RING, filled: false, x: 90, y: 32, size: 52, color: 'text-sage/50', anim: 'float', delay: 1.2, duration: 7 },
  { path: SPIRAL, filled: false, x: 68, y: 3, size: 64, color: 'text-rose/40', anim: 'spin', delay: 0, duration: 32, desktopOnly: true },
  { path: SPARKLE, filled: true, x: 30, y: 20, size: 20, color: 'text-cream/60', anim: 'twinkle', delay: 1.4, duration: 2.6, desktopOnly: true },
  { path: SPARKLE, filled: true, x: 80, y: 52, size: 24, color: 'text-cream/30', anim: 'twinkle', delay: 0.8, duration: 3.6 },
  { path: MOON, filled: true, x: 7, y: 62, size: 44, color: 'text-rose/30', anim: 'float', delay: 0.3, duration: 8 },
  { path: SQUIGGLE, filled: false, x: 83, y: 70, size: 64, color: 'text-sage/30', anim: 'float', delay: 2, duration: 6.5 },
  { path: PLUS, filled: false, x: 20, y: 86, size: 22, color: 'text-rose/40', anim: 'twinkle', delay: 0.5, duration: 3 },
  { path: STAR, filled: true, x: 90, y: 90, size: 32, color: 'text-rose/30', anim: 'float', delay: 1.7, duration: 7.5 },
  { path: RING, filled: false, x: 47, y: 96, size: 28, color: 'text-cream/25', anim: 'float', delay: 0.9, duration: 6 },
];

const COPY: Record<Lang, AboutCopy> = {
  en: {
    heading: 'I’m Joana',
    photoAlt: 'Portrait of Joana wearing a Mad Hatter hat',
    paragraphs: [
      'I’m a Software Engineer from the Universidad de Colima, and since 2024 I’ve worked as a fullstack developer building internal tools for the customs and logistics sector. My approach is practical: I take friction-filled operational processes, like manual invoice entry or managing tariffs and customs declarations, and turn them into reliable, automated workflows using PHP 8, Laravel, Angular, SQL Server and cloud services like Amazon Textract.',
      'Before specializing in enterprise systems and APIs (REST/SOAP), I built mobile apps with React Native and an augmented reality training simulator with Unity and C++ for CFE. That mix taught me to learn fast and to understand software from different perspectives. I’m currently improving my English and going deeper into Python and software architecture.',
      'Outside of code, you’ll find me gaming, reading, knitting and making crafts, which is more like programming than it seems. Recently I traveled halfway around the world to China just to watch the Valorant Champions final in person.',
    ],
  },
  es: {
    heading: 'Soy Joana',
    photoAlt: 'Retrato de Joana con un sombrero de Sombrerero Loco',
    paragraphs: [
      'Soy Ingeniera de Software egresada de la Universidad de Colima y, desde 2024, me dedico al desarrollo fullstack creando herramientas internas para el sector aduanal y logístico. Mi enfoque es práctico: tomo procesos operativos llenos de fricción como la captura manual de facturas o la gestión de tarifas y pedimentos y los convierto en flujos automatizados y confiables usando PHP 8, Laravel, Angular, SQL Server y servicios en la nube como Amazon Textract.',
      'Antes de especializarme en sistemas empresariales y APIs (REST/SOAP), desarrollé aplicaciones móviles con React Native y un simulador de entrenamiento en realidad aumentada con Unity y C++ para la CFE. Esa mezcla me enseñó a aprender rápido y a entender el software desde distintas perspectivas. Actualmente sigo perfeccionando mi inglés y profundizando en Python y arquitectura de software.',
      'Fuera del código me encuentran jugando, leyendo o tejiendo y haciendo manualidades, que se parece más a programar de lo que parece. Hace poco crucé el mundo hasta China solo para ver en persona la final de Valorant Champions.',
    ],
  },
};

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private readonly language = inject(LanguageService);

  protected readonly copy = computed(() => COPY[this.language.lang()]);
  protected readonly decos = DECOS;
}
