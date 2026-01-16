import { useInView } from '@/hooks/useInView';

const Experience = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const features = [
    {
      number: '01',
      title: 'Elegant Atmosphere',
      description: 'Sophisticated indoor and outdoor seating designed for every moment.',
    },
    {
      number: '02',
      title: 'Day to Night',
      description: 'Work-friendly by day, vibrant and social as the sun sets.',
    },
    {
      number: '03',
      title: 'Premium Service',
      description: 'Staff that remember your name and your favorite order.',
    },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="section-luxury bg-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-20 lg:mb-32">
          <span
            className={`mb-4 block font-body text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            The Experience
          </span>
          <h2
            className={`font-heading text-4xl font-semibold text-foreground transition-all duration-700 md:text-5xl lg:text-6xl ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            More Than a Restaurant.
            <br />
            <span className="italic">A Second Home.</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-16">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className={`group transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${0.2 + index * 0.15}s` }}
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="font-heading text-5xl font-light text-foreground/10 transition-colors group-hover:text-foreground/30">
                  {feature.number}
                </span>
                <div className="h-px flex-1 bg-foreground/10 transition-colors group-hover:bg-foreground/30" />
              </div>
              <h3 className="mb-4 font-heading text-2xl font-medium text-foreground">
                {feature.title}
              </h3>
              <p className="font-body text-base leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div
          className={`mt-24 border-l border-foreground/20 pl-8 transition-all duration-700 lg:mt-32 lg:pl-12 ${
            isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          <blockquote className="font-heading text-2xl font-light italic text-foreground/80 md:text-3xl lg:text-4xl">
            "It feels like home, but better."
          </blockquote>
          <cite className="mt-4 block font-body text-sm not-italic text-muted-foreground">
            — A regular guest
          </cite>
        </div>
      </div>
    </section>
  );
};

export default Experience;
