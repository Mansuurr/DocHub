import { create } from "zustand";
import type { Document } from "../types/document";

interface DocumentStore {
  documents: Document[];

  addDocument: (document: Document) => void;
}

export const useDocumentStore = create<DocumentStore>((set) => ({
  documents: [],

  addDocument: (document) =>
    set((state) => ({
      documents: [...state.documents, document],
    })),
}));