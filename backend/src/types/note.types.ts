export interface Note {
  id: string;
  title: string;
  content?: string;
  createdAt: string;
  userId: string
  favourite: boolean;
}

export interface CreateNoteDto {
  title: string;
  content: string;
}

export interface UpdateNoteDto {
  title?: string;
  content?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
