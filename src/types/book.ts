export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  publishYear: number;
  description: string;
  coverUrl?: string;
  isAvailable: boolean;
}

export type BookCategory =
  | "Computer Science"
  | "Mathematics"
  | "Physics"
  | "Literature"
  | "History"
  | "Biology"
  | "Engineering"
  | "Business";
