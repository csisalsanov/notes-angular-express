export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  favourite: boolean;
}

export interface CreateNoteDto {
  title: string;
  content: string;
}
