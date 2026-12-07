import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { Lang, LanguageService } from '../../services/language';

interface ContactCopy {
  heading: string;
  emailLabel: string;
}

const COPY: Record<Lang, ContactCopy> = {
  en: {
    heading: 'I’d love to connect with you!',
    emailLabel: 'Email',
  },
  es: {
    heading: '¡Me encantaría conectar contigo!',
    emailLabel: 'Correo',
  },
};

interface ContactLink {
  labelKey: 'emailLabel' | 'linkedin' | 'github';
  fixedLabel?: string;
  value: string;
  href: string | null;
}

const LINKS: readonly ContactLink[] = [
  { labelKey: 'emailLabel', value: 'jgomez.mig@gmail.com', href: 'mailto:jgomez.mig@gmail.com' },
  {
    labelKey: 'linkedin',
    fixedLabel: 'LinkedIn',
    value: 'Joana Gomez',
    href: 'https://linkedin.com/in/joanamiguelg',
  },
  { labelKey: 'github', fixedLabel: 'Github', value: 'LizyMiGo', href: 'https://github.com/LizyMiGo' },
];

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly language = inject(LanguageService);

  protected readonly copy = computed(() => COPY[this.language.lang()]);
  protected readonly links = LINKS;

  protected label(link: ContactLink): string {
    return link.fixedLabel ?? this.copy().emailLabel;
  }
}
