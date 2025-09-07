const BASE = 'http://localhost:3000/api';

export async function listBooks() {
  const res = await fetch(`${BASE}/books`);
  if (!res.ok) throw new Error('Failed to fetch books');
  return res.json();
}

export async function borrowBook(bookId) {
  const res = await fetch(`${BASE}/borrow`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookId })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to borrow');
  return data;
}

export async function returnBook(bookId) {
  const res = await fetch(`${BASE}/return`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookId })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to return');
  return data;
}