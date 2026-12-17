import { BookPlus, Compass, Handshake, Repeat } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: BookPlus,
    title: 'List a Book You Loved',
    description:
      'Add titles from your personal shelf in seconds with genre tags, condition notes, and your neighborhood area.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Discover Nearby Reads',
    description:
      'Browse books shared by neighbors, classmates, and local reading circles with live availability badges.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Connect & Exchange',
    description:
      'Send a borrow request, agree on a convenient local meetup spot, and pass along your favorite reads.',
  },
  {
    number: '04',
    icon: Repeat,
    title: 'Keep Stories Circulating',
    description:
      'Finish your read, leave a friendly bookmark note if you wish, and mark it ready for the next reader.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Simple 4-Step Flow</span>
          <h2 className="section-title">How BOOKBridge Works</h2>
          <p className="section-subtitle">
            Sharing a book should feel as natural as lending one to a friend across the street.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="step-card">
                <div className="step-card__top">
                  <div className="step-card__icon">
                    <Icon size={22} />
                  </div>
                  <span className="step-card__num">{step.number}</span>
                </div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
