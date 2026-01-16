import { useInView } from '@/hooks/useInView';

const Hospitality = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const pillars = [
    {
      icon: '♡',
      title: 'Personal Connection',
      description: 'Our staff remember your name, your order, and what makes your visit special.',
    },
    {
      icon: '✦',
      title: 'Attentive Care',
      description: 'Managers who check in, staff who anticipate needs before you ask.',
    },
    {
      icon: '◈',
      title: 'Genuine Warmth',
      description: 'Service that feels like visiting family, not dining at a restaurant.',
    },
  ];

  return (
    <section
      ref={ref}
      className="section-luxury bg-secondary"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-20 text-center lg:mb-32">
          <span
            className={`mb-4 block font-body text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Promise
          </span>
          <h2
            className={`mx-auto max-w-4xl font-heading text-4xl font-semibold text-foreground transition-all duration-700 md:text-5xl lg:text-6xl ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Hospitality That
            <br />
            <span className="italic">Hits Different</span>
          </h2>
        </div>

        {/* Pillars */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className={`group text-center transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${0.2 + index * 0.15}s` }}
            >
              <div className="mb-6 flex justify-center">
                <span className="font-heading text-4xl text-foreground/30 transition-colors group-hover:text-foreground">
                  {pillar.icon}
                </span>
              </div>
              <h3 className="mb-4 font-heading text-xl font-medium text-foreground md:text-2xl">
                {pillar.title}
              </h3>
              <p className="font-body text-base leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Staff Names Highlight */}
        <div
          className={`mt-24 text-center transition-all duration-700 lg:mt-32 ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ transitionDelay: '0.5s' }}
        >
          <p className="mb-6 font-body text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Guests regularly mention
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {['Ahmed', 'Mohamed', 'Sara', 'Omar', 'Yasmine'].map((name, index) => (
              <span
                key={name}
                className="font-heading text-2xl font-light text-foreground/40 transition-colors hover:text-foreground md:text-3xl"
                style={{ transitionDelay: `${0.6 + index * 0.1}s` }}
              >
                {name}
              </span>
            ))}
          </div>
          <p className="mt-6 font-heading text-lg italic text-muted-foreground">
            by name in their reviews.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hospitality;
