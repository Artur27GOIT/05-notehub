import axios from "axios";
import type { Note } from "../types/note";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
  notes: Note[];
}

export interface CreateNotePayload {
  title: string;
  content: string;
  tag: Note["tag"];
}

export interface DeleteNoteResponse {
  id: string;
}

const API_URL = "https://notehub-public.goit.study/api/notes";

export const fetchNotes = async (
  params: FetchNotesParams = {},
): Promise<FetchNotesResponse> => {
  const token = import.meta.env.VITE_NOTEHUB_TOKEN;

  const response = await axios.get<FetchNotesResponse>(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page: params.page ?? 1,
      perPage: params.perPage ?? 12,
      search: params.search || undefined,
    },
  });

  return response.data;
};

export const createNote = async (payload: CreateNotePayload): Promise<Note> => {
  const token = import.meta.env.VITE_NOTEHUB_TOKEN;

  const response = await axios.post<Note>(API_URL, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const deleteNote = async (id: string): Promise<DeleteNoteResponse> => {
  const token = import.meta.env.VITE_NOTEHUB_TOKEN;

  const response = await axios.delete<DeleteNoteResponse>(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
