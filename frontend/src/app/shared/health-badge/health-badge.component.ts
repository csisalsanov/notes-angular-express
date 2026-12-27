import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/http/api-response.model';

@Component({
  selector: 'app-health-badge',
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
  readonly status = computed(() =>
    this.health.error() ? 'offline' : (this.health.value() ?? 'checking...')
  );
}
