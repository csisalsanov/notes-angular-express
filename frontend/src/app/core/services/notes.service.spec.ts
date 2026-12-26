import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { NotesService } from './notes.service';
import { Note } from '../models/note.model';

const note: Note = {
  id: 'note-1',
  title: 'First note',
  content: 'Hello',
  createdAt: '2026-01-01T00:00:00.000Z',
  favourite: false,
};

describe('NotesService', () => {
  let service: NotesService;
  let httpMock: HttpTestingController;
  const baseUrl = 'http://localhost:3000/api/notes';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(NotesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('unwraps the data field when listing notes', () => {
    let result: Note[] | undefined;
    service.getAll().subscribe((notes) => (result = notes));

    httpMock.expectOne(baseUrl).flush({ success: true, data: [note] });
    expect(result).toEqual([note]);
  });

  it('sends the favourite flag in a PATCH request', () => {
    let result: Note | undefined;
    service.toggleFavourite(note.id, true).subscribe((updated) => (result = updated));

    const req = httpMock.expectOne(`${baseUrl}/${note.id}`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ favourite: true });
    req.flush({ success: true, data: { ...note, favourite: true } });

    expect(result?.favourite).toBe(true);
  });

  it('sends a DELETE request', () => {
    service.delete(note.id).subscribe();

    const req = httpMock.expectOne(`${baseUrl}/${note.id}`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true });
  });
});
