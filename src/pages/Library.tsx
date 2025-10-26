import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Bookshelf } from "@/components/library/Bookshelf";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sampleBooks } from "@/data/books";
import { LogOut, User, GraduationCap, BookOpen } from "lucide-react";

export default function LibraryPage() {
  const { user, logout } = useAuth();

  if (!user) {
    return null; // This should not happen due to routing protection
  }

  const availableBooks = sampleBooks.filter((book) => book.isAvailable).length;
  const totalBooks = sampleBooks.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="block md:flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <img
                className="w-10"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLKle77cFNGWXOEgEkU1BsiHbn219e2yHfYg&s"
                alt="UBS"
              />
              <h1 className="text-2xl font-bold text-gray-900">
                University of Business <br /> and Science
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {user.name}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                Welcome back, {user.name}!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {totalBooks}
                  </div>
                  <div className="text-sm text-gray-600">Total Books</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {availableBooks}
                  </div>
                  <div className="text-sm text-gray-600">Available Now</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {new Set(sampleBooks.map((book) => book.category)).size}
                  </div>
                  <div className="text-sm text-gray-600">Categories</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bookshelf */}
        <Bookshelf books={sampleBooks} />
      </main>
    </div>
  );
}
