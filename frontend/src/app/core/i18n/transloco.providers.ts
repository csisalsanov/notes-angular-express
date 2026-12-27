import { EnvironmentProviders, inject, isDevMode, provideAppInitializer } from '@angular/core';
import {
  provideTransloco,
  TranslocoService,
} from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { getInitialLanguage } from './language';
import { TranslocoHttpLoader } from './transloco.loader';

export function provideAppI18n(): EnvironmentProviders[] {
  return [
    ...provideTransloco({
      config: {
        availableLangs: ['en', 'ru'],
        defaultLang: 'en',
        fallbackLang: 'en',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
        scopes: { keepCasing: true },
      },
      loader: TranslocoHttpLoader,
    }),
    provideAppInitializer(() => {
      const transloco = inject(TranslocoService);
      const lang = getInitialLanguage();
      transloco.setActiveLang(lang);
      return firstValueFrom(transloco.load(lang));
    }),
  ];
}
