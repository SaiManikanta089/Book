import { ArrowRight, BookOpen, PlusCircle, Sparkles } from 'lucide-react';

export default function HeroSection({ onOpenShare, totalBooks, availableCount }) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} />
            Collaborative Book-Sharing Community
          </span>

          <h1 className="hero__headline">
            Pass the story forward.{' '}
            <span className="hero__headline-highlight">Bridge shelves</span> across your community.
          </h1>

          <p className="hero__description">
            BOOKBridge connects curious readers so great books never gather dust. Discover
            handpicked titles nearby, lend the stories you love, and build meaningful connections
            one chapter at a time.
          </p>

          <div className="hero__cta">
            <a href="#explore" className="btn btn--primary">
              <BookOpen size={18} />
              Explore Books
              <ArrowRight size={17} />
            </a>
            <button type="button" className="btn btn--secondary" onClick={onOpenShare}>
              <PlusCircle size={18} />
              Share Your Book
            </button>
          </div>

          <div className="hero__metrics" aria-label="Community highlights">
            <div>
              <div className="metric__value">{totalBooks}+</div>
              <div className="metric__label">Curated Shelf Titles</div>
            </div>
            <div>
              <div className="metric__value">{availableCount}</div>
              <div className="metric__label">Ready to Borrow Now</div>
            </div>
            <div>
              <div className="metric__value">100%</div>
              <div className="metric__label">Reader-Driven Sharing</div>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual__backdrop">
            <div className="floating-pill floating-pill--top">
              <span className="floating-pill__dot" />
              <span>New pick added in Oakwood Commons</span>
            </div>

            <div className="hero-book-stack">
              <div className="hero-book hero-book--back">
                <img src="/covers/circe.svg" alt="" />
              </div>
              <div className="hero-book hero-book--mid">
                <img src="/covers/atomic-habits.svg" alt="" />
              </div>
              <div className="hero-book hero-book--front">
                <img src="/covers/midnight-library.svg" alt="" />
              </div>
            </div>

            <div className="floating-pill floating-pill--bottom">
              <BookOpen size={16} color="#C2593F" />
              <span>Free peer-to-peer book exchanges</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
