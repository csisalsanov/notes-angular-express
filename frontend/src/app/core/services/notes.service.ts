import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import {ApiResponse, CreateNoteDto, LoginDto, Note} from '../models/note.model';

@Injectable({ providedIn: 'root' })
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

  delete(id: number): Observable<Note> {
    return this.http
      .delete<ApiResponse<Note>>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => res.data!));
  }

  login(dto: LoginDto) {
    return this.http.post<ApiResponse<LoginDto>>(this.baseUrl, dto).pipe(map((res) => res.data ?? null))
  }
}
