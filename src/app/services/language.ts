import { Injectable, signal } from '@angular/core';

export type Lang = 'en' | 'es';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>('en');

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }
}
