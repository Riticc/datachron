import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <h1 className="logo">Library Management</h1>
        <nav className="nav">
          <span>All books</span>
          <span>Borrowed</span>
          <span>Help</span>
        </nav>
      </div>
    </header>
  );
}