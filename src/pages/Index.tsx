import { useState, useCallback } from 'react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { getBooks } from '@/lib/bookData';
import Navbar from '@/components/Navbar';
import HomePage from '@/components/HomePage';
import LibraryPage from '@/components/LibraryPage';
import AdminPage from '@/components/AdminPage';
import SearchResults from '@/components/SearchResults';

export default function Index() {
  const [page, setPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState(getBooks());

  const refresh = useCallback(() => setBooks(getBooks()), []);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage books={books} onUpdate={refresh} onNavigate={setPage} />;
      case 'library':
        return <LibraryPage books={books} onUpdate={refresh} />;
      case 'admin':
        return <AdminPage books={books} onUpdate={refresh} />;
      case 'search':
        return <SearchResults books={books} query={searchQuery} onUpdate={refresh} />;
      default:
        return <HomePage books={books} onUpdate={refresh} onNavigate={setPage} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Navbar
          currentPage={page}
          onNavigate={setPage}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />
        {renderPage()}
        {/* Footer */}
        <footer className="gradient-nav py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-primary-foreground/60 text-sm">© 2026 PustakaKu. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}
