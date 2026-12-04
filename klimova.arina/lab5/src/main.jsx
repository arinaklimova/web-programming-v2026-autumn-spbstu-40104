import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const books = [
  { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 650 },
  { id: 2, title: '1984', author: 'Джордж Оруэлл', price: 550 },
  { id: 3, title: 'Маленький принц', author: 'Антуан де Сент-Экзюпери', price: 400 },
];

function BookCard({ book }) {
  return (
    <article data-testid="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.price} ₽</p>
      <button data-testid="cart-add">Добавить в корзину</button>
    </article>
  );
}

function App() {
  return (
    <>
      <h1>Книжный магазин</h1>
      <section>
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </section>
      <hr />
      <h2>Корзина</h2>
    </>
  );
}

const rootElement = document.querySelector('[data-testid="app"]');

if (!rootElement) {
  throw new Error('Корневой элемент приложения не найден.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
