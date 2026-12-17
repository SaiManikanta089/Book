import { CheckCircle2, Clock, MapPin, User } from 'lucide-react';

export default function BookCard({ book, onToggleBorrow }) {
  const isAvailable = book.status === 'Available';

  return (
    <article className="book-card">
      <div className="book-card__cover-wrap">
        <img
          src={book.cover}
          alt={`Cover of ${book.title} by ${book.author}`}
          className="book-card__cover"
          loading="lazy"
        />
        <span
          className={`book-card__status ${
            isAvailable ? 'book-card__status--available' : 'book-card__status--borrowed'
          }`}
        >
          {isAvailable ? <CheckCircle2 size={13} /> : <Clock size={13} />}
          {book.status}
        </span>
      </div>

      <div className="book-card__body">
        <span className="book-card__category">{book.category}</span>
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">by {book.author}</p>

        <div className="book-card__meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <User size={13} />
            {book.owner}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={13} />
            {book.location}
          </span>
        </div>

        <button
          type="button"
          className={`btn btn--sm btn--full ${isAvailable ? 'btn--sage' : 'btn--secondary'}`}
          onClick={() => onToggleBorrow(book.id)}
        >
          {isAvailable ? 'Request to Borrow' : 'Join Waitlist / Return'}
        </button>
      </div>
    </article>
  );
}
