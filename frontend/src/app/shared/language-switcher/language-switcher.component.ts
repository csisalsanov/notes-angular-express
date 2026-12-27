import { Component, inject, input } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { LANG_STORAGE_KEY, Language, SUPPORTED_LANGS } from '../../core/i18n/language';

@Component({
  selector: 'app-language-switcher',
  imports: [TranslocoPipe],
  templateUrl: './language-switcher.template.html',
  styleUrl: './language-switcher.component.scss',
})
export class LanguageSwitcher {
  readonly transloco = inject(TranslocoService);
  readonly langs = SUPPORTED_LANGS;
  readonly orientation = input<'row' | 'column'>('column');
  readonly theme = input<'dark' | 'light'>('dark');

  setLang(lang: Language): void {
    this.transloco.load(lang).subscribe(() => {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      this.transloco.setActiveLang(lang);
    });
  }
}
