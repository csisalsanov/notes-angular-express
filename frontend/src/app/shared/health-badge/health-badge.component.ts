import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { TranslocoPipe } from '@jsverse/transloco';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/http/api-response.model';

@Component({
  selector: 'app-health-badge',
  imports: [TranslocoPipe],
  templateUrl: './health-badge.template.html',
  styleUrl: './health-badge.component.scss',
})
export class HealthBadge {
  private readonly http = inject(HttpClient);

  private readonly health = rxResource({
    stream: () =>
      this.http
        .get<ApiResponse<{ status: string }>>(`${environment.apiUrl}/health`)
        .pipe(map((res) => res.data?.status ?? 'unknown')),
  });

  readonly isOffline = computed(() => this.health.error() !== undefined);
  readonly statusKey = computed(() =>
    this.health.error()
      ? 'SHARED.HEALTH.OFFLINE'
      : this.health.value()
        ? 'SHARED.HEALTH.ONLINE'
        : 'SHARED.HEALTH.CHECKING'
  );
}
