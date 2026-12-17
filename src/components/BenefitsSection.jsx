import { Leaf, PiggyBank, Sparkles, Users } from 'lucide-react';

const BENEFITS = [
  {
    icon: PiggyBank,
    tone: 'amber',
    title: 'Save Money & Shelf Space',
    description:
      'Read widely without buying every book brand new. Keep your home uncluttered while enjoying an ever-changing library.',
  },
  {
    icon: Leaf,
    tone: 'sage',
    title: 'Sustainable Reading Habits',
    description:
      'Every shared book reduces duplicate printing, packaging, and delivery emissions—turning your reading habit into climate-friendly action.',
  },
  {
    icon: Users,
    tone: 'terracotta',
    title: 'Real Community Connections',
    description:
      'Meet fellow readers in your neighborhood or campus, swap recommendations, and discover unexpected gems through human curation.',
  },
  {
    icon: Sparkles,
    tone: 'ink',
    title: 'Give Stories a Second Life',
    description:
      'Instead of letting beloved paperbacks sit idle after one read, let them inspire dozens of readers across your city.',
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="section benefits-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Why Share Books</span>
          <h2 className="section-title">Built for Readers, Better for the Planet</h2>
          <p className="section-subtitle">
            Collaborative book sharing unlocks more stories for everyone while building warmer,
            more sustainable communities.
          </p>
        </div>

        <div className="benefits-grid">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="benefit-card">
                <div className={`benefit-card__icon benefit-card__icon--${benefit.tone}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="benefit-card__title">{benefit.title}</h3>
                  <p className="benefit-card__desc">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
