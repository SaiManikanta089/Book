import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { INITIAL_BOOKS } from './data/books';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExploreBooksSection from './components/ExploreBooksSection';
import HowItWorksSection from './components/HowItWorksSection';
import BenefitsSection from './components/BenefitsSection';
import ShareCtaBanner from './components/ShareCtaBanner';
import Footer from './components/Footer';
import ShareBookModal from './components/ShareBookModal';
import AuthModal from './components/AuthModal';

export default function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [authMode, setAuthMode] = useState(null);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const availableCount = books.filter((book) => book.status === 'Available').length;

  const handleToggleBorrow = (bookId) => {
    let feedback = '';
    setBooks((prevBooks) =>
      prevBooks.map((book) => {
        if (book.id !== bookId) return book;
        const nextStatus = book.status === 'Available' ? 'Borrowed' : 'Available';
        feedback =
          nextStatus === 'Borrowed'
            ? `Requested "${book.title}" — marked as Borrowed in preview.`
            : `"${book.title}" is now marked Available again.`;
        return { ...book, status: nextStatus };
      })
    );
    if (feedback) setToastMessage(feedback);
  };

  const handleAddBook = (newBook) => {
    setBooks((prevBooks) => [newBook, ...prevBooks]);
    setToastMessage(`"${newBook.title}" was added to Explore Books!`);
    const exploreEl = document.getElementById('explore');
    if (exploreEl) {
      exploreEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onOpenAuth={setAuthMode} onOpenShare={() => setIsShareOpen(true)} />

      <main>
        <HeroSection
          onOpenShare={() => setIsShareOpen(true)}
          totalBooks={books.length}
          availableCount={availableCount}
        />

        <ExploreBooksSection books={books} onToggleBorrow={handleToggleBorrow} />

        <HowItWorksSection />

        <BenefitsSection />

        <ShareCtaBanner onOpenShare={() => setIsShareOpen(true)} />
      </main>

      <Footer onOpenShare={() => setIsShareOpen(true)} onOpenAuth={setAuthMode} />

      <ShareBookModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onAddBook={handleAddBook}
      />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
        onSuccess={setToastMessage}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="#76c893" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
