import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Lang, LanguageService } from '../../services/language';

interface NavCopy {
  links: { label: string; href: string }[];
}

const COPY: Record<Lang, NavCopy> = {
  en: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  es: {
    links: [
      { label: 'Sobre mí', href: '#about' },
      { label: 'Proyectos', href: '#projects' },
      { label: 'Contacto', href: '#contact' },
    ],
  },
};

@Component({
  selector: 'app-nav',
  imports: [],
  templateUrl: './nav.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nav {
  private readonly language = inject(LanguageService);

  protected readonly lang = this.language.lang;
  protected readonly copy = computed(() => COPY[this.lang()]);

  protected setLang(lang: Lang): void {
    this.language.setLang(lang);
  }
}
