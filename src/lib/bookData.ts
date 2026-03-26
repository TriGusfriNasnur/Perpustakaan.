import laskarPelangi from '@/assets/books/laskar-pelangi.jpg';
import bumi from '@/assets/books/bumi.jpg';
import filosofiTeras from '@/assets/books/filosofi-teras.jpg';
import atomicHabits from '@/assets/books/atomic-habits.jpg';
import sangPemimpi from '@/assets/books/sang-pemimpi.jpg';
import negeri5Menara from '@/assets/books/negeri-5-menara.jpg';
import pulang from '@/assets/books/pulang.jpg';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  url: string;
  readers: number;
}

const defaultBooks: Book[] = [
  {
    id: '1',
    title: 'Laskar Pelangi',
    author: 'Andrea Hirata',
    category: 'novel',
    cover: laskarPelangi,
    url: 'https://heyzine.com',
    readers: 15420,
  },
  {
    id: '2',
    title: 'Bumi',
    author: 'Tere Liye',
    category: 'novel',
    cover: bumi,
    url: 'https://heyzine.com',
    readers: 12300,
  },
  {
    id: '3',
    title: 'Filosofi Teras',
    author: 'Henry Manampiring',
    category: 'selfHelp',
    cover: filosofiTeras,
    url: 'https://heyzine.com',
    readers: 9870,
  },
  {
    id: '4',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'selfHelp',
    cover: atomicHabits,
    url: 'https://heyzine.com',
    readers: 18540,
  },
  {
    id: '5',
    title: 'Sang Pemimpi',
    author: 'Andrea Hirata',
    category: 'novel',
    cover: sangPemimpi,
    url: 'https://heyzine.com',
    readers: 11200,
  },
  {
    id: '6',
    title: 'Negeri 5 Menara',
    author: 'Ahmad Fuadi',
    category: 'novel',
    cover: negeri5Menara,
    url: 'https://heyzine.com',
    readers: 13600,
  },
  {
    id: '7',
    title: 'Pulang',
    author: 'Tere Liye',
    category: 'novel',
    cover: pulang,
    url: 'https://heyzine.com',
    readers: 8900,
  },
];

export function getBooks(): Book[] {
  const stored = localStorage.getItem('pustakaku_books');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('pustakaku_books', JSON.stringify(defaultBooks));
  return defaultBooks;
}

export function saveBooks(books: Book[]) {
  localStorage.setItem('pustakaku_books', JSON.stringify(books));
}

export function addBook(book: Omit<Book, 'id' | 'readers'>) {
  const books = getBooks();
  const newBook: Book = {
    ...book,
    id: Date.now().toString(),
    readers: 0,
  };
  books.push(newBook);
  saveBooks(books);
  return books;
}

export function updateBook(id: string, updates: Partial<Book>) {
  const books = getBooks();
  const idx = books.findIndex((b) => b.id === id);
  if (idx !== -1) {
    books[idx] = { ...books[idx], ...updates };
    saveBooks(books);
  }
  return books;
}

export function deleteBook(id: string) {
  const books = getBooks().filter((b) => b.id !== id);
  saveBooks(books);
  return books;
}

export function incrementReaders(id: string) {
  const books = getBooks();
  const idx = books.findIndex((b) => b.id === id);
  if (idx !== -1) {
    books[idx].readers += 1;
    saveBooks(books);
  }
  return books;
}

export const categories = ['novel', 'selfHelp', 'science', 'history', 'religion', 'technology'] as const;
