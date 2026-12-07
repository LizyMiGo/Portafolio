import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { FlowStep, ICONS } from '../../data/projects';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../services/language';

/** Illustrative step-by-step flow (icon circles joined by a line). Reused by the project cards and detail pages. */
@Component({
  selector: 'app-project-flow',
  imports: [Reveal],
  templateUrl: './project-flow.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectFlow {
  private readonly language = inject(LanguageService);

  readonly steps = input.required<readonly FlowStep[]>();
  readonly large = input(false);

  protected readonly lang = this.language.lang;
  protected readonly icons = ICONS;
}
