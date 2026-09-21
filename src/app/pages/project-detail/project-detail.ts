import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nav } from '../../components/nav/nav';
import { Lang, LanguageService } from '../../services/language';

interface DetailCopy {
  heading: string;
  body: string;
  back: string;
}

const COPY: Record<Lang, DetailCopy> = {
  en: {
    heading: 'Coming soon',
    body: "This project's full case study is still being written. Check back soon for the details.",
    back: '← Back home',
  },
  es: {
    heading: 'Próximamente',
    body: 'El detalle completo de este proyecto todavía se está escribiendo. Vuelve pronto para verlo.',
    back: '← Volver al inicio',
  },
};

@Component({
  selector: 'app-project-detail',
  imports: [Nav, RouterLink],
  templateUrl: './project-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private readonly language = inject(LanguageService);

  protected readonly copy = computed(() => COPY[this.language.lang()]);
}
