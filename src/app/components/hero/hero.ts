import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Lang, LanguageService } from '../../services/language';

interface HeroCopy {
  greeting: string;
  headingLead: string;
  headingHighlight: string;
  headingTail: string;
  paragraph: string;
  resume: string;
  techTagline: string;
  cvUrl: string;
  cvFileName: string;
}

const COPY: Record<Lang, HeroCopy> = {
  en: {
    greeting: 'Hi! I’m Joana',
    headingLead: 'Full-stack developer who ',
    headingHighlight: 'automates operational chaos',
    headingTail: ' to give people their time back.',
    paragraph:
      'I firmly believe technology should adapt to people, not the other way around. As a software engineer, I focus on solving complex backend puzzles and turning them into clean, intuitive interfaces. In recent years I’ve led the development of modules that eliminate human error and automate large-scale customs workflows.',
    resume: 'Resume',
    techTagline:
      'Nullam tincidunt risus ut augue hendrerit, suscipit vestibulum justo venenatis. Nam sit amet orci ante. Etiam varius sollicitudin ligula et pulvinar. Sed facilisis elementum ipsum sed malesuada.',
    cvUrl: '/cv/joana-gomez-cv-en.pdf',
    cvFileName: 'joana-gomez-cv-en.pdf',
  },
  es: {
    greeting: '¡Hola! Soy Joana',
    headingLead: 'Programadora fullstack que ',
    headingHighlight: 'automatiza el caos operativo',
    headingTail: ' para devolverle horas de vida a las personas.',
    paragraph:
      'Creo firmemente que la tecnología debe adaptarse a las personas, y no al revés. Como ingeniera de software, me dedico a resolver rompecabezas complejos en el backend y traducirlos en interfaces limpias e intuitivas. En los últimos años, he liderado la creación de módulos que eliminan el error humano y automatizan flujos aduaneros masivos.',
    resume: 'Currículum',
    techTagline:
      'Nullam tincidunt risus ut augue hendrerit, suscipit vestibulum justo venenatis. Nam sit amet orci ante. Etiam varius sollicitudin ligula et pulvinar. Sed facilisis elementum ipsum sed malesuada.',
    cvUrl: '/cv/joana-gomez-cv-es.pdf',
    cvFileName: 'joana-gomez-cv-es.pdf',
  },
};

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  private readonly language = inject(LanguageService);

  protected readonly copy = computed(() => COPY[this.language.lang()]);
  protected readonly techStack = Array.from({ length: 7 });
}
