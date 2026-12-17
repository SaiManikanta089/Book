import { PlusCircle } from 'lucide-react';

export default function ShareCtaBanner({ onOpenShare }) {
  return (
    <section id="share" className="share-cta-section">
      <div className="container">
        <div className="share-cta-box">
          <div>
            <h2 className="share-cta-box__title">Have a great book sitting on your shelf?</h2>
            <p className="share-cta-box__text">
              Add it to the BOOKBridge community shelf in under a minute and help another reader
              discover their next favorite story.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--primary"
            onClick={onOpenShare}
          >
            <PlusCircle size={18} />
            Share a Book Now
          </button>
        </div>
      </div>
    </section>
  );
}
