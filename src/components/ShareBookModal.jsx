import { useState } from 'react';
import { X } from 'lucide-react';
import { BOOK_CATEGORIES } from '../data/books';

const SHARE_CATEGORIES = BOOK_CATEGORIES.filter((cat) => cat !== 'All');

export default function ShareBookModal({ isOpen, onClose, onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(SHARE_CATEGORIES[0]);
  const [owner, setOwner] = useState('');
  const [location, setLocation] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    onAddBook({
      id: `bk-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      category,
      status: 'Available',
      cover: '/covers/default-book.svg',
      owner: owner.trim() || 'Community Member',
      location: location.trim() || 'Local Neighborhood',
    });

    setTitle('');
    setAuthor('');
    setCategory(SHARE_CATEGORIES[0]);
    setOwner('');
    setLocation('');
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="share-modal-title" className="modal-title">
              Share a Book
            </h2>
            <p className="section-subtitle" style={{ fontSize: '0.92rem', marginTop: 4 }}>
              Add a book from your shelf to the community catalog.
            </p>
          </div>
          <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="form-field">
            <span className="form-label">Book Title *</span>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. The Alchemist"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span className="form-label">Author Name *</span>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Paulo Coelho"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span className="form-label">Category</span>
            <select
              className="form-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {SHARE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <label className="form-field">
              <span className="form-label">Your Name</span>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Alex P."
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span className="form-label">Neighborhood</span>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Midtown"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>
          </div>

          <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 6 }}>
            Publish to Explore Books
          </button>
        </form>
      </div>
    </div>
  );
}
