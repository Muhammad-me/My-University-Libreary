import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Book } from "@/types/book";
import { BookOpen, Calendar, User } from "lucide-react";

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-lg leading-tight">{book.title}</CardTitle>
          <Badge variant={book.isAvailable ? "default" : "secondary"}>
            {book.isAvailable ? "Available" : "Borrowed"}
          </Badge>
        </div>
        <CardDescription className="flex items-center gap-1">
          <User className="h-3 w-3" />
          {book.author}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {book.description}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {book.publishYear}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            {book.isbn}
          </div>
        </div>
        <Button
          className="w-full"
          disabled={!book.isAvailable}
          variant={book.isAvailable ? "default" : "outline"}
        >
          {book.isAvailable ? "Borrow Book" : "Currently Borrowed"}
        </Button>
      </CardContent>
    </Card>
  );
};
