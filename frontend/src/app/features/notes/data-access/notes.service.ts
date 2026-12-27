import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ApiResponse } from '../../../core/http/api-response.model';
import { CreateNoteDto, Note } from './note.model';

@Service()
export class NotesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/notes`;

  getAll(): Observable<Note[]> {
    return this.http
      .get<ApiResponse<Note[]>>(this.baseUrl)
      .pipe(map((res) => res.data ?? []));
  }

  getById(id: string): Observable<Note> {
    return this.http
      .get<ApiResponse<Note>>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => res.data!));
  }

  create(dto: CreateNoteDto): Observable<Note> {
    return this.http
      .post<ApiResponse<Note>>(this.baseUrl, dto)
      .pipe(map((res) => res.data!));
  }

  delete(id: string): Observable<void> {
    return this.http
      .delete<ApiResponse<void>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => undefined));
  }

  toggleFavourite(id: string, favourite: boolean): Observable<Note> {
    return this.http
      .patch<ApiResponse<Note>>(`${this.baseUrl}/${id}`, { favourite })
      .pipe(map((res) => res.data!));
  }
}
