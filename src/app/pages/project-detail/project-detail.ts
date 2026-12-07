import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Nav } from '../../components/nav/nav';
import { ProjectFlow } from '../../components/project-flow/project-flow';
import { Reveal } from '../../directives/reveal';
import { PROJECTS } from '../../data/projects';
import { Lang, LanguageService } from '../../services/language';

interface DetailCopy {
  role: string;
  company: string;
  challenge: string;
  solution: string;
  results: string;
  stack: string;
  back: string;
  previous: string;
  next: string;
  notFoundTitle: string;
  notFoundBody: string;
}

const COPY: Record<Lang, DetailCopy> = {
  en: {
    role: 'Role',
    company: 'Company',
    challenge: 'The challenge',
    solution: 'How I solved it',
    results: 'Results',
    stack: 'Stack',
    back: '← Back to projects',
    previous: 'Previous project',
    next: 'Next project',
    notFoundTitle: 'Project not found',
    notFoundBody: 'That project doesn’t exist (yet).',
  },
  es: {
    role: 'Rol',
    company: 'Empresa',
    challenge: 'El reto',
    solution: 'Cómo lo resolví',
    results: 'Resultados',
    stack: 'Stack',
    back: '← Volver a proyectos',
    previous: 'Proyecto anterior',
    next: 'Siguiente proyecto',
    notFoundTitle: 'Proyecto no encontrado',
    notFoundBody: 'Ese proyecto no existe (todavía).',
  },
};

@Component({
  selector: 'app-project-detail',
  imports: [Nav, RouterLink, ProjectFlow, Reveal],
  templateUrl: './project-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private readonly language = inject(LanguageService);
  private readonly route = inject(ActivatedRoute);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug'))));

  protected readonly lang = this.language.lang;
  protected readonly copy = computed(() => COPY[this.lang()]);

  protected readonly index = computed(() => PROJECTS.findIndex((p) => p.slug === this.slug()));
  protected readonly project = computed(() => PROJECTS[this.index()]);
  protected readonly previous = computed(() => PROJECTS[(this.index() - 1 + PROJECTS.length) % PROJECTS.length]);
  protected readonly next = computed(() => PROJECTS[(this.index() + 1) % PROJECTS.length]);

  constructor() {
    // Navigating between projects reuses this component, so reset the scroll position ourselves.
    effect(() => {
      this.slug();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }
}
