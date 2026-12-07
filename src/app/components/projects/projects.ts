import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, LanguageService } from '../../services/language';
import { PROJECTS } from '../../data/projects';
import { Reveal } from '../../directives/reveal';
import { ProjectFlow } from '../project-flow/project-flow';

const HEADING: Record<Lang, string> = {
  en: 'Featured Projects',
  es: 'Proyectos Destacados',
};

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ProjectFlow, Reveal],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly language = inject(LanguageService);

  protected readonly lang = this.language.lang;
  protected readonly heading = computed(() => HEADING[this.lang()]);
  protected readonly projects = PROJECTS;
}
