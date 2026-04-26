import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LangService {
  current = signal<'en' | 'de'>('en');
  private translate = inject(TranslateService);

  toggle(): void {
    const next = this.current() === 'en' ? 'de' : 'en';
    this.current.set(next);
    this.translate.use(next);
  }

  use(lang: 'en' | 'de'): void {
    this.current.set(lang);
    this.translate.use(lang);
  }
}
