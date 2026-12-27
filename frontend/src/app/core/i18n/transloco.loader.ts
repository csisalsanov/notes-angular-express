import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Translation, TranslocoLoader } from '@jsverse/transloco';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);

  getTranslation(lang: string): Observable<Translation> {
    const [scope, locale] = lang.includes('/') ? lang.split('/') : [null, lang];
    const path = scope ? `${scope.toLowerCase()}/${locale}` : locale;
    return this.http.get<Translation>(`/i18n/${path}.json`);
  }
}
