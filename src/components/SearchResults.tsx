import { useLanguage } from '@/contexts/LanguageContext';
import { Book } from '@/lib/bookData';
import BookCard from './BookCard';
import { SearchIcon } from 'lucide-react';

interface SearchResultsProps {
  books: Book[];
  query: string;
  onUpdate: () => void;
}

export default function SearchResults({ books, query, onUpdate }: SearchResultsProps) {
  const { t } = useLanguage();
  const results = books.filter((b) =>
    b.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <SearchIcon className="w-6 h-6 text-primary" />
        <h1 className="text-2xl font-bold gradient-text">
          {t('searchTitle')}: "{query}"
        </h1>
      </div>
      {results.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">{t('noResults')}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {results.map((book) => (
            <BookCard key={book.id} book={book} onUpdate={onUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}
