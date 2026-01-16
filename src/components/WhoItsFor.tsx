import { useInView } from '@/hooks/useInView';

const WhoItsFor = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const audiences = [
    { emoji: '👥', label: 'Friends & Hangouts' },
    { emoji: '💼', label: 'Remote Work & Meetings' },
    { emoji: '👨‍👩‍👧‍👦', label: 'Families' },
    { emoji: '💕', label: 'Date Nights' },
    { emoji: '💨', label: 'Shisha Enthusiasts' },
    { emoji: '🍪', label: 'Dessert Lovers' },
  ];

  return (
    <section
      ref={ref}
      className="section-luxury bg-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center lg:mb-24">
          <span
            className={`mb-4 block font-body text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            For Everyone
          </span>
          <h2
            className={`font-heading text-4xl font-semibold text-foreground transition-all duration-700 md:text-5xl lg:text-6xl ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Where <span className="italic">Cairo</span> Comes
            <br />
            to Unwind
          </h2>
        </div>

        {/* Audience Grid */}
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-3 md:gap-8">
          {audiences.map((audience, index) => (
            <div
              key={audience.label}
              className={`group flex flex-col items-center gap-4 border border-foreground/10 p-8 text-center transition-all duration-500 hover:border-foreground/30 hover:bg-secondary ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
            >
              <span className="text-3xl transition-transform duration-300 group-hover:scale-110">
                {audience.emoji}
              </span>
              <span className="font-body text-sm uppercase tracking-[0.1em] text-muted-foreground transition-colors group-hover:text-foreground">
                {audience.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoItsFor;
