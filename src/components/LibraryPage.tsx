import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Book, categories } from '@/lib/bookData';
import BookCard from './BookCard';
import { Filter } from 'lucide-react';

interface LibraryPageProps {
  books: Book[];
  onUpdate: () => void;
}

export default function LibraryPage({ books, onUpdate }: LibraryPageProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? books : books.filter((b) => b.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold gradient-text mb-2">{t('library')}</h1>
        <p className="text-muted-foreground text-sm">{t('discoverBooks')}</p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            filter === 'all' ? 'gradient-button text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          {t('allCategories')}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filter === cat ? 'gradient-button text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {t(cat)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">{t('noResults')}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} onUpdate={onUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}
