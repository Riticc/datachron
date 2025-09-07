import React, { useState } from 'react';
import { useBooks } from '../context/BooksContext';
import BookCard from './BookCard';

export default function BookList({ query }) {
  const { books, loading, error, borrow, returnBook } = useBooks();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const filtered = books.filter(b => {
    if (!query) return true;
    const low = query.toLowerCase();
    return b.title.toLowerCase().includes(low) || b.author.toLowerCase().includes(low);
  });

  const handleBorrow = async (id) => {
    setBusy(true);
    setMsg(null);
    try {
      await borrow(id);
      setMsg('Book borrowed successfully');
    } catch (err) {
      setMsg(err.message || 'Unable to borrow');
    } finally {
      setBusy(false);
    }
  };

  const handleReturn = async (id) => {
    setBusy(true);
    setMsg(null);
    try {
      await returnBook(id);
      setMsg('Book returned successfully');
    } catch (err) {
      setMsg(err.message || 'Unable to return');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="center">Loading books...</div>;
  if (error) return <div className="center error">{error}</div>;

  return (
    <div className="booklist">
      {msg && <div className="message">{msg}</div>}
      {filtered.length === 0 ? (
        <div className="center">No books found.</div>
      ) : (
        <div className="grid">
          {filtered.map(b => (
            <BookCard key={b.id} book={b} onBorrow={handleBorrow} onReturn={handleReturn} busy={busy} />
          ))}
        </div>
      )}
    </div>
  );
}