import React, { useState } from 'react';
import { BooksProvider } from './context/BooksContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';

export default function App() {
  const [query, setQuery] = useState('');
  return (
    <BooksProvider>
      <div className="app">
        <Header />
        <main className="container main">
          <section className="intro">
            <div>
              <h2>Explore books</h2>
              <p>Search and borrow books from the library catalog.</p>
            </div>
            <SearchBar query={query} setQuery={setQuery} />
          </section>

          <section className="list-section">
            <BookList query={query} />
          </section>
        </main>

        <footer className="footer">Made with ❤️ • Frontend (Fresher) Assignment</footer>
      </div>
    </BooksProvider>
  );
}