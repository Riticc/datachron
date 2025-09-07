import React from 'react';

export default function BookCard({ book, onBorrow, onReturn, busy }) {
  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">{book.title}</h3>
        <p className="card-sub">{book.author}</p>
        <div className="card-footer">
          <span className={`status ${book.available ? 'avail' : 'taken'}`}>
            {book.available ? 'Available' : 'Borrowed'}
          </span>
          {book.available ? (
            <button disabled={busy} onClick={() => onBorrow(book.id)}>Borrow</button>
          ) : (
            <button disabled={busy} onClick={() => onReturn(book.id)}>Return</button>
          )}
        </div>
      </div>
    </div>
  );
}