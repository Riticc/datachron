import React, { createContext, useState, useEffect, useContext } from 'react';
import * as API from '../api';

const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await API.listBooks();
      setBooks(data);
    } catch (err) {
      setError(err.message || 'Error loading books');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBooks(); }, []);

  const borrow = async (bookId) => {
    const prev = books;
    setBooks(b => b.map(x => x.id === bookId ? { ...x, available: false } : x));
    try {
      const updated = await API.borrowBook(bookId);
      setBooks(b => b.map(x => x.id === updated.id ? updated : x));
      return updated;
    } catch (err) {
      setBooks(prev);
      throw err;
    }
  };

  const returnBook = async (bookId) => {
    const prev = books;
    setBooks(b => b.map(x => x.id === bookId ? { ...x, available: true } : x));
    try {
      const updated = await API.returnBook(bookId);
      setBooks(b => b.map(x => x.id === updated.id ? updated : x));
      return updated;
    } catch (err) {
      setBooks(prev);
      throw err;
    }
  };

  return (
    <BooksContext.Provider value={{ books, loading, error, loadBooks, borrow, returnBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error('useBooks must be used inside BooksProvider');
  return ctx;
}