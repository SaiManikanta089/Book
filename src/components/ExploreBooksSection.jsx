import { useMemo, useState } from 'react';
import { BookMarked, Search } from 'lucide-react';
import { BOOK_CATEGORIES } from '../data/books';
import BookCard from './BookCard';

export default function ExploreBooksSection({ books, onToggleBorrow }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filteredBooks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;
      const matchesStatus =
        availabilityFilter === 'All' || book.status === availabilityFilter;
      const matchesQuery =
        !normalized ||
        book.title.toLowerCase().includes(normalized) ||
        book.author.toLowerCase().includes(normalized) ||
        book.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [books, selectedCategory, availabilityFilter, query]);

  return (
    <section id="explore" className="section explore-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <BookMarked size={14} />
            Community Shelf
          </span>
          <h2 className="section-title">Explore Books Shared by Readers</h2>
          <p className="section-subtitle">
            Browse genres, check real-time availability, and request a local handoff from a
            fellow reader near you.
          </p>
        </div>

        <div className="explore-controls">
          <div className="category-pills" role="tablist" aria-label="Filter by book category">
            {BOOK_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="explore-search-group">
            <div className="search-box">
              <Search size={16} className="search-box__icon" />
              <input
                type="search"
                className="search-box__input"
                placeholder="Search title or author..."
                aria-label="Search books by title or author"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <select
              className="status-select"
              aria-label="Filter by availability"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available Only</option>
              <option value="Borrowed">Borrowed</option>
            </select>
          </div>
        </div>

        {filteredBooks.length > 0 ? (
          <div className="books-grid">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} onToggleBorrow={onToggleBorrow} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="book-card__title">No matching books found</h3>
            <p className="section-subtitle" style={{ marginBottom: 16 }}>
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                setSelectedCategory('All');
                setAvailabilityFilter('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
