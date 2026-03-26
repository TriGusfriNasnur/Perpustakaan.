import { useState, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Book, addBook, updateBook, deleteBook, categories } from '@/lib/bookData';
import { Lock, Plus, Pencil, Trash2, Upload, LogOut, X, ImageIcon } from 'lucide-react';

interface AdminPageProps {
  books: Book[];
  onUpdate: () => void;
}

const ADMIN_PASSWORD = 'admin123';

export default function AdminPage({ books, onUpdate }: AdminPageProps) {
  const { t } = useLanguage();
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formCategory, setFormCategory] = useState<string>(categories[0]);
  const [formUrl, setFormUrl] = useState('');
  const [formCover, setFormCover] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError(t('wrongPassword'));
    }
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setFormCover(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setFormTitle('');
    setFormAuthor('');
    setFormCategory(categories[0]);
    setFormUrl('');
    setFormCover('');
    setEditingBook(null);
  };

  const handleAdd = () => {
    if (!formTitle || !formAuthor || !formUrl) return;
    addBook({
      title: formTitle,
      author: formAuthor,
      category: formCategory,
      url: formUrl,
      cover: formCover || '/placeholder.svg',
    });
    onUpdate();
    resetForm();
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormTitle(book.title);
    setFormAuthor(book.author);
    setFormCategory(book.category);
    setFormUrl(book.url);
    setFormCover(book.cover);
  };

  const handleSave = () => {
    if (!editingBook) return;
    updateBook(editingBook.id, {
      title: formTitle,
      author: formAuthor,
      category: formCategory,
      url: formUrl,
      cover: formCover,
    });
    onUpdate();
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm(t('confirmDelete'))) {
      deleteBook(id);
      onUpdate();
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 animate-fade-in">
        <div className="w-full max-w-sm glass-card rounded-2xl p-8 text-center" style={{ boxShadow: 'var(--shadow-card)' }}>
          <div className="w-16 h-16 rounded-2xl gradient-button flex items-center justify-center mx-auto mb-6">
            <Lock className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">{t('adminPanel')}</h2>
          <p className="text-sm text-muted-foreground mb-6">{t('password')}</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder={t('enterPassword')}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 mb-3 text-sm"
          />
          {error && <p className="text-destructive text-sm mb-3">{error}</p>}
          <button
            onClick={handleLogin}
            className="w-full gradient-button text-primary-foreground py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-all"
          >
            {t('login')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">{t('adminPanel')}</h1>
        <button
          onClick={() => { setAuthenticated(false); setPassword(''); }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted text-muted-foreground text-sm font-medium hover:bg-destructive hover:text-destructive-foreground transition-all"
        >
          <LogOut className="w-4 h-4" />
          {t('logout')}
        </button>
      </div>

      {/* Add / Edit Book Form */}
      <div className="glass-card rounded-2xl p-6 mb-10" style={{ boxShadow: 'var(--shadow-card)' }}>
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          {editingBook ? <Pencil className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {editingBook ? t('edit') : t('addBook')}
          {editingBook && (
            <button onClick={resetForm} className="ml-auto text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
          )}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Cover Upload */}
          <div className="md:row-span-3 flex flex-col items-center gap-3">
            <div
              onClick={() => fileRef.current?.click()}
              className="w-full aspect-[2/3] max-w-[200px] rounded-xl border-2 border-dashed border-border hover:border-primary/50 cursor-pointer flex items-center justify-center overflow-hidden bg-muted transition-colors"
            >
              {formCover ? (
                <img src={formCover} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                  <span className="text-xs">{t('uploadCover')}</span>
                </div>
              )}
            </div>
            <input type="file" ref={fileRef} accept="image/*" onChange={handleCoverUpload} className="hidden" />
            <button
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-muted text-muted-foreground text-xs font-medium hover:bg-muted/80 transition-colors"
            >
              <Upload className="w-3 h-3" /> {t('uploadCover')}
            </button>
          </div>

          <input
            type="text"
            placeholder={t('bookTitle')}
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
            className="px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          />
          <input
            type="text"
            placeholder={t('bookAuthor')}
            value={formAuthor}
            onChange={(e) => setFormAuthor(e.target.value)}
            className="px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          />
          <select
            value={formCategory}
            onChange={(e) => setFormCategory(e.target.value)}
            className="px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{t(c)}</option>
            ))}
          </select>
          <input
            type="url"
            placeholder={t('bookUrl')}
            value={formUrl}
            onChange={(e) => setFormUrl(e.target.value)}
            className="px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          />
          <div className="md:col-span-1">
            <button
              onClick={editingBook ? handleSave : handleAdd}
              className="w-full gradient-button text-primary-foreground py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              {editingBook ? t('save') : t('add')}
            </button>
          </div>
        </div>
      </div>

      {/* Book Management Table */}
      <div className="glass-card rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-card)' }}>
        <div className="px-6 py-4 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">{t('manageBooks')}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">{t('bookCover')}</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">{t('bookTitle')}</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium hidden sm:table-cell">{t('bookAuthor')}</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium hidden md:table-cell">{t('category')}</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium hidden lg:table-cell">{t('readers')}</th>
                <th className="px-4 py-3 text-right text-muted-foreground font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <img src={book.cover} alt={book.title} className="w-10 h-14 rounded-md object-cover" />
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">{book.title}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{book.author}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">{t(book.category)}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{book.readers.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(book)}
                        className="p-2 rounded-lg bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(book.id)}
                        className="p-2 rounded-lg bg-muted text-muted-foreground hover:bg-destructive hover:text-destructive-foreground transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
