import React from "react";
import { Book } from "@/types/book";
import { BookCard } from "./BookCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CategorySectionProps {
  category: string;
  books: Book[];
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  books,
}) => {
  const availableCount = books.filter((book) => book.isAvailable).length;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">{category}</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline">
                {books.length} {books.length === 1 ? "book" : "books"}
              </Badge>
              <Badge variant="default">{availableCount} available</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
