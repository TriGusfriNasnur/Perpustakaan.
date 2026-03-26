import { useLanguage } from '@/contexts/LanguageContext';
import { Book, incrementReaders } from '@/lib/bookData';
import { Eye, ExternalLink } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onUpdate: () => void;
}

export default function BookCard({ book, onUpdate }: BookCardProps) {
  const { t } = useLanguage();

  const handleRead = () => {
    incrementReaders(book.id);
    onUpdate();
    window.open(book.url, '_blank');
  };

  const categoryLabel = t(book.category) || book.category;

  return (
    <div className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-300" style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="relative overflow-hidden aspect-[2/3]">
        <img
          src={book.cover}
          alt={book.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold gradient-button text-primary-foreground">
          {categoryLabel}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-foreground text-base line-clamp-1 mb-1">{book.title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{t('by')} {book.author}</p>
        <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3">
          <Eye className="w-3.5 h-3.5" />
          <span>{book.readers.toLocaleString()} {t('readers')}</span>
        </div>
        <button
          onClick={handleRead}
          className="w-full gradient-button text-primary-foreground py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98]"
        >
          {t('readNow')}
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
