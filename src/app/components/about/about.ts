import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { Lang, LanguageService } from '../../services/language';

interface AboutCopy {
  heading: string;
  photoAlt: string;
  paragraphs: string[];
}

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
}
