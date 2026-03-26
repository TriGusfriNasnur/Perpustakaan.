import { useLanguage } from '@/contexts/LanguageContext';
import { Book } from '@/lib/bookData';
import BookCard from './BookCard';
import heroBanner from '@/assets/hero-banner.jpg';
import { ArrowRight, BookOpen, Users, TrendingUp } from 'lucide-react';

interface HomePageProps {
  books: Book[];
  onUpdate: () => void;
  onNavigate: (page: string) => void;
}

export default function HomePage({ books, onUpdate, onNavigate }: HomePageProps) {
  const { t } = useLanguage();

  const popular = [...books].sort((a, b) => b.readers - a.readers).slice(0, 4);
  const totalReaders = books.reduce((sum, b) => sum + b.readers, 0);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="" className="w-full h-full object-cover" width={1920} height={800} />
          <div className="absolute inset-0 gradient-hero opacity-80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
              {t('welcomeTitle')}
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              {t('welcomeSubtitle')}
            </p>
            <button
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-foreground text-primary font-semibold text-sm hover:opacity-90 transition-all active:scale-[0.98]"
            >
              {t('exploreLibrary')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12 max-w-lg">
            {[
              { icon: BookOpen, value: books.length, label: t('allBooks') },
              { icon: Users, value: totalReaders.toLocaleString(), label: t('readers') },
              { icon: TrendingUp, value: popular.length, label: t('popularBooks') },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-1 bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-3 border border-primary-foreground/20">
                <stat.icon className="w-5 h-5 text-primary-foreground/80" />
                <span className="text-lg font-bold text-primary-foreground">{stat.value}</span>
                <span className="text-xs text-primary-foreground/60">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Books */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold gradient-text">{t('popularBooks')}</h2>
          <button
            onClick={() => onNavigate('library')}
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            {t('allBooks')} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {popular.map((book) => (
            <BookCard key={book.id} book={book} onUpdate={onUpdate} />
          ))}
        </div>
      </section>
    </div>
  );
}
