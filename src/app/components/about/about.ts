import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Lang, LanguageService } from '../../services/language';

interface AboutCopy {
  heading: string;
  paragraph: string;
}

// Placeholder copy — Joana will replace this with her real bio later.
const COPY: Record<Lang, AboutCopy> = {
  en: {
    heading: 'I’m Joana',
    paragraph:
      'Phasellus quis sapien ac velit ornare vehicula. Mauris egestas nisi erat, vel dictum nibh dictum venenatis. Sed quis commodo sem. Vivamus tincidunt, orci quis porta tempor, orci lorem condimentum augue, eget egestas magna risus at ante. Nunc nec nulla dictum, porta leo vel, placerat quam.',
  },
  es: {
    heading: 'Soy Joana',
    paragraph:
      'Phasellus quis sapien ac velit ornare vehicula. Mauris egestas nisi erat, vel dictum nibh dictum venenatis. Sed quis commodo sem. Vivamus tincidunt, orci quis porta tempor, orci lorem condimentum augue, eget egestas magna risus at ante. Nunc nec nulla dictum, porta leo vel, placerat quam.',
  },
};

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private readonly language = inject(LanguageService);

  protected readonly copy = computed(() => COPY[this.language.lang()]);
}
